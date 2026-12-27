import { entries, sources, groups } from './canon.js';
import { dateText, edges, hrefFor, statusNames, types, viewOf, views } from './model.js';
import { entryText, getLang, sourceData, sourceSection, statusLabel, statusName, t, typeName, viewData } from './i18n.js';
export const $=id=>document.getElementById(id);
export const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={
  search:'M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM17 17l5 5',
  timeline:'M4 5v14M9 5h11M9 12h8M9 19h11M3 5h2M3 12h2M3 19h2',
  people:'M13.5 8a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 1 1 7.2 0ZM2.5 20v-1a6 5 0 0 1 6-5h3a6 5 0 0 1 6 5v1M17 5a3.4 3.4 0 0 1 0 6.4M18 14a5 5 0 0 1 3.5 5v1',
  places:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  technology:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
  state:'M2 9l10-6 10 6H2ZM5 12v6M10 12v6M14 12v6M19 12v6M2 21h20',
  districts:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c5.6 5.2 5.6 14.8 0 20C6.4 16.8 6.4 7.2 12 2Z',
  language:'M2 5c4-1.6 7-1.3 10 1.2C15 3.7 18 3.4 22 5v15c-4-1.6-7-1.3-10 1-3-2.3-6-2.6-10-1ZM12 6v15',
  all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  list:'M4 5h.2M4 12h.2M4 19h.2M9 5h12M9 12h12M9 19h12',
  sources:'M5 3h10l4 4v14H5ZM14 3v5h5M8 12h8M8 16h6',
  filter:'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
  link:'M10 13.8a5 5 0 0 0 7.3 0l3.2-3.2a5 5 0 0 0-7.1-7.1l-1.8 1.8M14 10.2a5 5 0 0 0-7.3 0l-3.2 3.2a5 5 0 0 0 7.1 7.1l1.8-1.8',
  close:'M6 6l12 12M6 18 18 6',plus:'M4 12h16M12 4v16',minus:'M4 12h16',
  expand:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
  date:'M4 5h16v16H4ZM4 10h16M8 3v4M16 3v4',
  archive:'M3 4h18v5H3zM5 9v12h14V9M10 13h4',
};
export function icon(name){return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';}
export function badge(status,partial=false){
  const title=statusName(status)||statusNames[status];
  const part=getLang()==='en'?' · partial':' · część';
  return '<span class="badge '+status+'" title="'+escape(title)+'">'+statusLabel(status)+(partial?part:'')+'</span>';
}
export function srcLink(key,section='') {
  const [name,url,description]=sourceData(key,sources[key]);
  const sectionText=sourceSection(section);
  const label=url
    ? '<a href="'+escape(url)+'" title="'+escape(description)+'" '+(url[0]==='#'?'data-route':'target="_blank" rel="noopener noreferrer"')+'>'+escape(name)+'</a>'
    : '<span class="source-unavailable" title="'+escape(description)+'">'+escape(name)+' <small>· '+t('unavailable')+'</small></span>';
  return label+(section?' <span>'+escape(sectionText)+'</span>':'');
}
export function initUI(){
  document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
  $('views').innerHTML=Object.entries(views).filter(([k])=>k!=='archive').map(([key,[name]])=>{
    const translated=viewData(key);
    return '<a href="#'+key+'" data-view="'+key+'">'+icon(key)+(translated?.[0]||name)+'</a>';
  }).join('');
  $('status-guide').innerHTML=Object.entries(statusNames).map(([k,v])=>'<dt>'+badge(k)+'</dt><dd>'+escape(statusName(k)||v)+'</dd>').join('');
  $('source-guide').innerHTML=Object.entries(sources).map(([key,source])=>{
    const [, ,description]=sourceData(key,source);
    return '<li>'+srcLink(key)+'<p>'+description+'</p></li>';
  }).join('');
  $('sources').onclick=$('guide').onclick=()=>$('source-dialog').showModal();
  for(const btn of document.querySelectorAll('[data-close]'))btn.onclick=()=>btn.closest('dialog').close();
}
function relatedLink([r,note]){
  r=entryText(r);
  const label = r.branch==='archive'?t('archives10'):r.type==='district'?r.code:typeName(r.type)||types[r.type];
  return '<li><a href="'+hrefFor(r)+'" data-open="'+r.id+'"><span class="link-type">'+icon(viewOf(r))+' '+label+'</span><span class="link-title">'+escape(r.title)+
    (r.status==='DRAFT'?' <small>DRAFT</small>':'')+(getLang()==='en'?'':'<span class="link-note">'+escape(note)+'</span>')+'</span></a></li>';
}
function related(r){
  const list=edges.get(r.id);
  const primary=list.filter(([x])=>x.branch!=='archive'&&x.type!=='district');
  const older=list.filter(([x])=>x.branch==='archive');
  const districts=list.filter(([x])=>x.type==='district');
  const links=items=>'<ul class="related-links">'+items.map(relatedLink).join('')+'</ul>';
  const fold=(title,rows)=>'<details class="fold"><summary>'+title+' ('+rows.length+')</summary>'+links(rows)+'</details>';
  let result='';
  if (r.id==='territory')result+='<a href="#districts" data-view="districts" class="button">'+icon('districts')+t('districtOverview')+'</a>';
  if (r.type==='word')result+='<a href="#state/nickonian" data-open="nickonian" class="button">'+icon('language')+t('languageRulesLink')+'</a>';
  if (r.id==='nickonian')result+='<a href="#language" data-view="language" class="button">'+icon('language')+t('languageOverview')+'</a>';
  if (r.id==='k5-transfer')result+='<a href="#people" data-view="people" class="button">'+icon('people')+t('compareCouncil')+'</a>';
  if (primary.length)result+=links(primary);
  if (districts.length)result+=districts.length===1?links(districts):fold(t('districtList'),districts);
  if (older.length)result+=fold(t('earlierVariants'),older);
  return result?'<section class="detail-section"><h3>'+t('related')+'</h3>'+result+'</section>':'';
}
const mediaInfo={
  map:['./media/dystrykty.png','Mapa dystryktów','Projekt granic z końca 2040 roku','./media/dystrykty.png',5400,3825],
  city:[sources.city[1],'Nickonpol','Oficjalna panorama Nickonpolu',sources.city[1],1536,1024,'Nocna panorama Nickonpolu z ν Tower w centrum i halą kongresową po lewej stronie.'],
  flag:['./media/flaga.png','Flaga DPRN','Wariant z geometrycznym godłem','./media/flaga.png',1672,941],
  verdict:['./media/wyrok.png','Wyrok Laury','§ a. I P 1/41 · 25 lipca 2041','./media/Sentence_DPRN.pdf',724,1024],
};
const mediaText={
  map:['District Map','District boundary proposal from late 2040'],
  city:['Official panorama of Nickonpol','Nighttime panorama of Nickonpol, with ν Tower in the center and the congress hall on the left.'],
  flag:['DPRN Flag','Variant with geometric coat of arms'],
  verdict:['Laura’s Judgment','§ a. I P 1/41 · 25 July 2041']
};
function mediaData(key) {
  const [src,title,note,url,w,h,alt=title]=mediaInfo[key];
  const translated=getLang()==='en'?mediaText[key]:null;
  const altText=translated ? translated[key==='city'?1:0] : alt;
  return {src,title:translated?.[0]||title,note:translated?.[1]||note,url,w,h,alt:altText};
}
function imageTag(key){
  const {src,title,w,h,alt}=mediaData(key);
  return '<img src="'+src+'" alt="'+escape(alt)+'" width="'+w+'" height="'+h+'">';
}
function media(r) {
  const key=r.media;
  if(!key)return '';
  const {title,note,url}=mediaData(key);
  const marker = r.x ? '<span aria-hidden="true" class="marker" style="left:'+r.x+'%;top:'+r.y+'%"></span>':'';
  return '<figure class="media '+key+'"><button class="preview" type="button" aria-label="'+t('zoom')+' · '+title+'" data-media="'+key+'">'+
    '<span class="sheet">'+imageTag(key)+marker+'</span>'+icon('expand')+'</button>'+
    '<figcaption>'+note+(key==='verdict'?' · <a target="_blank" rel="noopener" href="'+url+'">'+t('originalPdf')+'</a>':'')+'</figcaption></figure>';
}
const seat = n=> n===1?'PK5':n?'K5-'+n:t('outsideCouncil');
function bio(r) {
  return '<dl class="bio">'+[[t('beforeSuccession'),r.before?seat(r.before):t('outsideCouncil')],[t('afterSuccession'),r.after?seat(r.after):t('outsideCouncil')],[t('birth'),r.birth||(getLang()==='en'?'No date':'Brak daty')],[t('death'),r.death||(getLang()==='en'?'Unknown':'Nieznana')]].map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>';
}
function note(cls,title,body){return '<aside class="note '+cls+'"><strong>'+title+'</strong><p>'+escape(body)+'</p></aside>';}
export function detailHTML(r) {
  r=entryText(r);
  const kind=r.branch==='archive'?t('archives10'):r.group?(getLang()==='en'?{political:'State and conflicts',research:'Research and technology',personal:'K5 Council',aftermath:'After the fall'}[r.group]:groups[r.group]):typeName(r.type)||types[r.type];
  const key=['archive'].includes(r.branch)||r.type==='district'?'':r.code;
  const title=(r.type==='district'?r.code+' · ':'')+r.title;
  const subtitle=r.type==='event'?dateText(r,true):r.subtitle;
  const references=Object.entries(r.references).map(([k,section])=>'<li>'+srcLink(k,section)+'</li>').join('');
  let pre='<div class="detail-tools"><div class="kind">'+icon(viewOf(r))+' '+escape(kind)+(key?' <span>· '+escape(key)+'</span>':'')+'</div>'+
    badge(r.status,r.partial)+'<button class="icon-btn" type="button" id="copy" aria-label="'+t('copyLink')+'" title="'+t('copyLink')+'">'+icon('link')+'</button></div>';
  if(r.branch==='archive')pre+='<p class="archive-note">'+t('archiveVariant')+'</p>';
  let body='<h2 tabindex="-1" class="detail-title">'+escape(title)+'</h2>';
  if (subtitle) body+='<p class="subtitle">'+(r.type==='event'?icon('date'):'')+escape(subtitle)+'</p>';
  if(r.type==='person')body+=bio(r);
  const leadMedia=r.type==='district'||r.media==='city';
  if(leadMedia)body+=media(r);
  if(r.type==='district')body+='<h3 class="territorial">'+t('territoryRange')+'</h3>';
  body+='<p class="summary">'+escape(r.summary)+'</p>';
  if(r.facts?.length) body+='<ul class="facts">'+r.facts.map(v=>'<li>'+escape(v)+'</li>').join('')+'</ul>';
  if(r.epitaph)body+='<p class="epitaph">“'+escape(r.epitaph)+'”<small>'+t('epitaph')+'</small></p>';
  if(r.open)body+=note('open','OPEN · '+t('openQuestion'),r.open);
  if(r.revision)body+=note('revision',t('sourceCorrection'),r.revision);
  if(!leadMedia)body+=media(r);
  if(r.samples?.length)body+='<section class="detail-section"><h3>'+t('examples')+' '+badge('DRAFT')+'</h3>'+r.samples.map(([s,translation])=>'<blockquote lang="art">'+escape(s)+'<p lang="'+(getLang()==='en'?'en':'pl')+'">'+escape(translation)+'</p></blockquote>').join('')+'</section>';
  body+='<section class="detail-section"><h3>'+t('sourcesHeading')+'</h3><ul class="source-list">'+references+'</ul></section>'+related(r);
  return '<div class="detail-body">'+pre+body+'</div>';
}


export function rowHTML(r,s,active,href) {
  r=entryText(r);
  const isTime=s.view==='timeline', isDistrict=r.type==='district';
  let rail='',text=r.subtitle||r.summary;
  if(isTime){
    const stamp=dateText(r);
    rail='<span class="year">'+stamp+'</span><span class="rail" aria-hidden="true"></span>';
  }
  if(isDistrict)text=r.subtitle+' · '+(r.known?t('knownCode'):t('proposedCode'));
  if(s.view==='people'&&s.seat)text=r[s.seat]===1?'PK5 · K5-1':seat(r[s.seat])+' · '+r.role;
  if(s.view==='all'&&r.type==='event')text=dateText(r)+' · '+r.summary;
  const code=isDistrict?'<span class="district-code">'+r.code+'</span>':'';
  const tag=r.branch==='archive'?t('archives10'):s.view==='all'?typeName(r.type)||types[r.type]:'';
  const meta=(tag?'<span class="tag">'+tag+'</span>':'')+
    (r.open&&r.status!=='OPEN'&&s.status==='OPEN'?badge('OPEN'):badge(r.status,r.partial));
  return '<li class="row '+r.type+'">'+rail+'<a href="'+escape(href)+'" data-row="'+r.id+'" '+(active?'aria-current="true"':'')+' class="record">'+
    '<span class="record-top"><span class="record-name">'+code+escape(r.title)+'</span><span class="record-meta">'+meta+'</span></span>'+
    '<span class="record-summary">'+escape(text)+'</span></a></li>';
}


// Lupa działa na oryginalnym arkuszu. Znaczniki korzystają z pozycji etykiet na mapie.
let currentMedia;
const sheets=entries.filter(r=>r.type==='district');
export function showMedia(key,record){
  const {title,note,url,w,h}=mediaData(key);
  const port=$('zoom-port'), sheet=$('sheet');
  $('viewer-title').textContent=title;
  $('viewer-note').textContent=key==='map'?t('zoomMap'):note;
  $('media-link').href=url;
  $('media-link').textContent=key==='verdict'?t('originalPdf'):t('openOriginal');
  sheet.innerHTML=imageTag(key)+(key==='map'?sheets.map(d=>'<a class="hotspot" data-open="'+d.id+'" href="'+hrefFor(d)+'" style="left:'+d.x+'%;top:'+d.y+'%" title="'+d.code+' · '+entryText(d).title+'" aria-label="'+d.code+' · '+entryText(d).title+'" '+(d===record?'aria-current="true"':'')+'></a>').join(''):'');
  $('viewer').showModal();
  const base=Math.min(port.clientWidth-2,(port.clientHeight-2)*w/h,w);
  const initial=key==='map'?Math.max(1,Math.min(4,1400/base)):1;
  currentMedia={base,ratio:h/w,scale:initial,maximum:Math.max(3,Math.min(16,w/base*1.1)),x:(record?.x||50)/100,y:(record?.y||50)/100};
  resizeSheet(initial,true);
}
function resizeSheet(scale,initial=false){
  const sheet=$('sheet'),port=$('zoom-port'),m=currentMedia;
  const x=initial?m.x:(port.scrollLeft+port.clientWidth/2-sheet.offsetLeft)/sheet.offsetWidth;
  const y=initial?m.y:(port.scrollTop+port.clientHeight/2-sheet.offsetTop)/sheet.offsetHeight;
  m.scale=Math.min(m.maximum,Math.max(1,scale));
  sheet.style.width=m.base*m.scale+'px';
  sheet.style.height=m.base*m.scale*m.ratio+'px';
  port.scrollLeft=sheet.offsetLeft+sheet.offsetWidth*x-port.clientWidth/2;
  port.scrollTop=sheet.offsetTop+sheet.offsetHeight*y-port.clientHeight/2;
  $('smaller').disabled=m.scale<=1;
  $('bigger').disabled=m.scale>=m.maximum;
}
$('smaller').onclick=()=>resizeSheet(currentMedia.scale/1.5);
$('bigger').onclick=()=>resizeSheet(currentMedia.scale*1.5);
$('fit').onclick=()=>resizeSheet(1,true);
$('sheet').addEventListener('click',e=>{
  if(e.target.closest('a'))return;
  const rect=$('sheet').getBoundingClientRect();
  currentMedia.x=(e.clientX-rect.left)/rect.width;
  currentMedia.y=(e.clientY-rect.top)/rect.height;
  resizeSheet(currentMedia.scale>=currentMedia.maximum?1:currentMedia.scale*1.7,true);
});
