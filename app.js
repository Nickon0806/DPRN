import { eras } from './canon.js';
import { views, byId, viewOf, filterOptions, fresh, visible, route, readRoute, hrefFor } from './model.js';
import { $, escape, initUI, icon, rowHTML, detailHTML, showMedia } from './ui.js';
import { applyStaticTranslations, getLang, setLang, statusLabel, t, viewData, entryText } from './i18n.js';

initUI();
applyStaticTranslations();
document.querySelectorAll('[data-language]').forEach(button=>{
  button.onclick=()=>setLang(button.dataset.language);
});
document.addEventListener('dprn:language',()=>{
  initUI();
  applyStaticTranslations();
  lastView='';
  markupId='';
  render();
});
const narrow=matchMedia('(max-width:760px)');
const labelsFor=()=>({
  type:[getLang()==='en'?'Entry type':'Typ wpisu',t('allTypes')], group:[getLang()==='en'?'Topic':'Temat',t('allTopics')], status:['Status',t('allStatuses')],
  source:[getLang()==='en'?'Source':'Źródło',t('allSources')], branch:[getLang()==='en'?'Version':'Wersja',t('currentEntries')],region:[getLang()==='en'?'Region':'Region',t('allRegions')],letter:[getLang()==='en'?'First letter':'Pierwsza litera',t('allLetters')],
});
let state=readRoute(location.hash);
let rows=[],limit=45,active=null,lastView='',markupId='',filterOpen=false;
const plural=(n,one,few,many)=>n+' '+(n===1?one:n%10>=2 && n%10<=4 && !(n%100>=12&&n%100<=14)?few:many);
const rowAnchor=id=>$('records').querySelector('[data-row="'+id+'"]');
const article=$('detail');
const changeURL=(push=false)=> {
  const hash=route(state);
  if(location.hash!==hash)history[push?'pushState':'replaceState'](null,'',hash);
};
function selectHTML(key,options){
  const [label,placeholder]=labelsFor()[key];
  return '<label class="field"><span>'+label+'</span><select id="'+key+'" name="'+key+'"><option value="">'+placeholder+'</option>'+
    Object.entries(options[key]).map(([k,v])=>'<option value="'+k+'">'+escape(v)+'</option>').join('')+'</select></label>';
}
function quickButtons(key,options) {
  return '<div class="segmented '+key+'">'+options.map(([value,name])=>'<button type="button" data-choice="'+key+'" value="'+value+'">'+name+'</button>').join('')+'</div>';
}
const localSearch=(placeholder)=>'<label class="search local">'+icon('search')+'<input type="search" maxlength="160" id="local" autocomplete="off" placeholder="'+placeholder+'" aria-label="'+placeholder+'"></label>';
function buildControls(){
  const view=state.view,options=filterOptions(state);
  let quick='',fields=['status','source'];
  if(view==='timeline'){
    quick=quickButtons('years',[[ '',t('all')],...eras.map(([label,from,to])=>[from+'-'+to,label])]);
    fields.unshift('group');
  } else if (view==='people'){
    quick=quickButtons('seat',[['',t('everyone')],['before',t('before')],['after',t('after')]]);
  } else if (view==='districts'){
    quick='<div class="inline-search">'+localSearch(t('districtSearch'))+'<button type="button" data-media="map" class="button">'+icon('districts')+t('map')+'</button></div>'+selectHTML('region',options);
    fields=[];
  } else if(view==='language'){
    quick='<div class="inline-search">'+localSearch(t('wordSearch'))+'<a class="button" data-open="nickonian" href="#state/nickonian">'+icon('language')+t('languageRules')+'</a></div>'+
      quickButtons('status',[['',t('allWords')],['LOCKED','LOCKED'],['KORPUS',statusLabel('KORPUS')],['DRAFT','DRAFT']]);
    fields=['letter','source'];
  } else if(view==='all')fields=['type','status','source','branch'];
  else if(view==='archive')quick='<a data-view="timeline" class="text-link" href="#timeline">'+t('viewAll')+'</a>';
  $('quick').innerHTML=quick;
  $('quick').hidden=!quick;
  $('filters').innerHTML=fields.map(k=>selectHTML(k,options)).join('')+(view==='timeline'?
    '<div class="dates"><label class="field"><span>'+t('fromYear')+'</span><input type="number" id="from" min="2020" max="2110" placeholder="2020" inputmode="numeric"></label><label class="field"><span>'+t('toYear')+'</span><input type="number" id="to" min="2020" max="2110" placeholder="2110" inputmode="numeric"></label></div>':'');
  $('toggle').hidden=!fields.length;
  if($('local'))$('local').oninput=e=>update({q:e.target.value});
}
function syncControls(){
  const {view,q,seat,selected,...settings}=state;
  const search=view==='all'?q:'';
  if($('branch'))$('branch').options[0].textContent=search?(getLang()==='en'?'All archive entries':'Wszystkie z archiwum'):t('currentEntries');
  if($('query').value!==search)$('query').value=search;
  if($('local')&&$('local').value!==q)$('local').value=q;
  const advanced=Object.entries(settings).filter(([k,v])=>v && k!=='from' && k!=='to' && $('filters').querySelector('#'+k)).length + Number(!!(state.from||state.to));
  $('filter-label').textContent=advanced?t('filters')+' ('+advanced+')':t('filters');
  $('toggle').setAttribute('aria-expanded',filterOpen);
  $('filters').hidden=!filterOpen||$('toggle').hidden;
  for(const field of document.querySelectorAll('.filter-panel select,.dates input')) {
    if(field.value!==state[field.id])field.value=state[field.id]||'';
  }
  for(const button of $('quick').querySelectorAll('[data-choice]')) {
    const key=button.dataset.choice;
    const value=key==='years'?(state.from||state.to?state.from+'-'+state.to:''):state[key];
    button.setAttribute('aria-pressed',String(value===button.value));
  }
  $('reset').hidden=!(q||seat||Object.values(settings).some(Boolean));
}
function update(fields) {
  state={...state,...fields,selected:''};
  limit=45;
  render();
  changeURL();
}
function reset(){
  const view=state.view;
  state=fresh(view);
  limit=45;
  render();changeURL();
  $('view-title').scrollIntoView({block:'nearest'});
}
function listHTML(start,end){
  return rows.slice(start,end).map(r=>rowHTML(r,state,r===active,route({...state,selected:r.id}))).join('');
}
function showMore(){
  const more=$('more');
  more.hidden=limit>=rows.length;
  if(!more.hidden)more.textContent=(getLang()==='en'?'Show next ':'Pokaż kolejne ')+Math.min(rows.length-limit,45)+(getLang()==='en'?' of ':' z ')+(rows.length-limit);
}
function display(focus=false){
  const reader=$('reader');
  const mobile=narrow.matches;
  const open=mobile&&active&&!!state.selected;
  if(reader.open&&!open) reader.close();
  const host=mobile?reader:$('panel');
  if(article.parentNode!==host)host.append(article);
  $('panel').hidden=mobile||!active;
  if(!active)return;
  if(markupId!==active.id){
    article.innerHTML=detailHTML(active);
    article.scrollTop=0;markupId=active.id;
  }
  if(open&&!reader.open)reader.showModal();
  if(focus){
    article.scrollTop=0;
    article.querySelector('h2').focus({preventScroll:true});
  }
}
function render({focus=false,locate=false}={}){
  const view=state.view;
  const translated=viewData(view);
  const [label,title]=translated||views[view];
  const caption=translated?.[2]??views[view][3];
  const changed=lastView!==view;
  if(changed){
    for(const a of $('views').querySelectorAll('a')){
      if(a.dataset.view===view)a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    }
    filterOpen=false;
    buildControls();lastView=view;
    if([...$('filters').querySelectorAll('select,input')].some(f=>state[f.id]))filterOpen=true;
  }
  rows=visible(state);
  const position=state.selected?rows.findIndex(r=>r.id===state.selected):-1;
  if(position===-1&&state.selected){state.selected='';changeURL()}
  const favourite=view==='timeline'&&!state.q&&!state.group&&!state.status&&!state.source&&!state.from&&!state.to?'godzina-n':'';
  active=position!==-1?rows[position]:rows.find(r=>r.id===favourite)||rows[0];
  limit=Math.max(limit,position+1);
  document.title=(state.selected?entryText(active).title+' · ':view!=='timeline'?label+' · ':'')+'DPRN Canon Explorer';
  $('view-title').textContent=view==='all'&&state.q?t('searchResults'):title;
  $('view-caption').textContent=view==='all'&&state.q?(getLang()==='en'?'“':'„')+state.q+'”':caption;
  $('view-caption').classList.toggle('years-caption',view==='timeline');
  syncControls();
  const word=t(view==='language'?'wordsWord':view==='people'?'peopleWord':'entriesWord');
  const count=getLang()==='en'?(rows.length+' '+(rows.length===1?word.one:word.many)):plural(rows.length,word.one,word.few,word.many);
  $('record-count').textContent=count;
  $('records').className='records '+view;
  $('records').innerHTML=listHTML(0,limit);
  $('empty').hidden=!!rows.length;
  $('empty-text').textContent=state.from&&state.to&&+state.from>+state.to?t('invalidRange'):t('noResultsText');
  showMore();display(focus);
  if(locate && !narrow.matches && position!==-1) {
    const item=rowAnchor(active.id);
    const rect=item.getBoundingClientRect();
    if(rect.top<85||rect.bottom>window.innerHeight) item.scrollIntoView({block:'center'});
  }
}
function go(next,locate=true) {
  if($('viewer').open)$('viewer').close();
  if($('source-dialog').open)$('source-dialog').close();
  state=next;
  limit=45;changeURL(true);
  render({focus:!!state.selected,locate});
  if(!state.selected)$('workspace').scrollIntoView({block:'start'});
}
function closeRecord(){
  if(!narrow.matches||!state.selected)return;
  const anchor=rowAnchor(state.selected);
  state.selected='';changeURL();
  if($('reader').open)$('reader').close();
  const closeView=viewData(state.view)||views[state.view];
  document.title=closeView[0]+' · DPRN Canon Explorer';
  if(anchor){anchor.scrollIntoView({block:'nearest'});anchor.focus({preventScroll:true})}
}
$('reader').addEventListener('cancel',e=>{e.preventDefault();closeRecord()});
$('reader').querySelector('[data-close]').onclick=closeRecord;
$('return').onclick=closeRecord;
$('more').onclick=()=>{
  const start=limit;limit+=45;
  $('records').insertAdjacentHTML('beforeend',listHTML(start,limit));showMore();
  $('records').children[start]?.querySelector('a').focus({preventScroll:true});
};
$('reset').onclick=$('reset-empty').onclick=reset;
$('toggle').onclick=()=>{filterOpen=!filterOpen;syncControls()};
document.querySelector('.filter-panel').addEventListener('change',e=>{
  if(e.target.matches('select,.dates input'))update({[e.target.id]:e.target.value});
});

$('quick').onclick=e=>{
  const b=e.target.closest('[data-choice]');
  if(!b)return;
  if(b.dataset.choice==='years'){
    const [from='',to='']=b.value.split('-');update({from,to});
  }else update({[b.dataset.choice]:b.value});
};
$('query').oninput=e=>{
  const q=e.target.value;
  if(state.view!=='all')go({...fresh('all'),q});
  else {
    update({q});
    if($('view-title').getBoundingClientRect().top<40)$('workspace').scrollIntoView({block:'start'});
  }
};
let timer;
async function copyLink(){
  const url=new URL(hrefFor(active),location.href).href;
  try{
    await navigator.clipboard.writeText(url);
    const msg=$('message');
    msg.textContent=t('copied');msg.hidden=false;
    if($('reader').open)$('reader').append(msg);else document.body.append(msg);
    clearTimeout(timer);timer=setTimeout(()=>{msg.hidden=true},2000);
  }catch{
    let input=$('manual-copy');
    if(!input){input=document.createElement('input');input.id='manual-copy';input.readOnly=true;input.setAttribute('aria-label',getLang()==='en'?'Link to copy':'Link do skopiowania');article.querySelector('.detail-tools').after(input)}
    input.value=url;input.select();
  }
}
document.addEventListener('click',e=>{
  const button=e.target.closest('button');
  if(button?.dataset.media){showMedia(button.dataset.media,active);return}
  if(button?.id==='copy'){copyLink();return}
  const link=e.target.closest('a');
  if(!link||e.defaultPrevented||e.button!==0||e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;
  const d=link.dataset;
  if(d.view||d.open||d.row||Object.hasOwn(d,'route')){
    e.preventDefault();
    if(d.view){
      go(fresh(d.view));
      if(link.classList.contains('brand'))window.scrollTo(0,0);
    }else if(d.row){
      const id=d.row;
      state.selected=id;changeURL(true);
      $('records').querySelector('[aria-current]')?.removeAttribute('aria-current');
      link.setAttribute('aria-current','true');active=byId.get(id);
      document.title=entryText(active).title+' · DPRN Canon Explorer';display(true);
    }else if(d.open){
      const r=byId.get(d.open);go(fresh(viewOf(r),r.id));
    }else go(readRoute(link.hash));
  }
});
document.addEventListener('keydown',e=>{
  if(document.querySelector('dialog[open]'))return;
  if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.target.closest('select,textarea,input,[contenteditable]')){
    e.preventDefault();$('query').focus();$('query').select();
  }
  if(e.key==='Enter'&&e.target.matches('input[type="search"]')){
    e.preventDefault();$('records').querySelector('a')?.focus();
  }
});
window.addEventListener('popstate',()=>{
  if($('viewer').open)$('viewer').close();
  if($('source-dialog').open)$('source-dialog').close();
  state=readRoute(location.hash);
  render();
});
narrow.addEventListener('change',()=>display());
render({focus:narrow.matches&&!!state.selected,locate:!!state.selected});
