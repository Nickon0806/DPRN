import { entries, relations, sources, redirects, groups } from './canon.js';
import { regions } from './atlas.js';
import { englishWordGloss, entryText, getLang, groupLabel, regionLabel, sourceData, statusLabel, typeName } from './i18n.js';

export const views = {
  timeline: ['Oś czasu','Kalendarium', 'event', '2020–2110'],
  people: ['Rada K5','Rada Pięciu','person','Skład Rady przed sukcesją w 2041 roku i po niej'],
  places: ['Miejsca','Miejsca','place','Stolica, obiekty i miejsca pamięci'],
  technology: ['Technologie','Technologie','technology','Sieci, interfejsy i infrastruktura'],
  state: ['Państwo','Państwo i społeczeństwo','state','Ustrój, instytucje, symbole i waluta'],
  districts: ['Dystrykty','Atlas dystryktów','district','Projekt na koniec 2040 roku · 5 regionów'],
  language: ['Nickoński','Słownik nickoński','word','Nickonian 0.4.0 · stan po rundzie 230'],
  all: ['Indeks','Indeks haseł','','Wszystkie działy eksplorera'],
  archive: ['Archiwum','Archiwum wersji 1.0','','Wcześniejsze warianty i niepotwierdzone wątki'],
};
export const types = {event:'Wydarzenie',person:'Osoba',place:'Miejsce',technology:'Technologia',state:'Państwo',district:'Dystrykt',word:'Słowo'};
export const statusNames = {LOCKED:'Ustalenie wiążące',CANON:'Fakt przyjęty',REPORTED:'Informacja ze źródła',OPEN:'Otwarta kwestia',DRAFT:'Propozycja',KORPUS:'Forma poświadczona',SUPERSEDED:'Zapis zastąpiony'};
const typeViews = Object.fromEntries(Object.entries(views).filter(([,v])=>v[2]).map(([k,v])=>[v[2],k]));
export const byId = new Map(entries.map(r=>[r.id,r]));
const byCode = new Map(entries.filter(r=>r.type!=='word'&&r.branch!=='archive').map(r=>[r.code.toLowerCase(),r]));
export const edges = new Map(entries.map(r=>[r.id,[]]));
for (const [a,b,fwd,rev] of relations) {
  edges.get(a).push([byId.get(b),fwd]);
  edges.get(b).push([byId.get(a),rev]);
}
export const viewOf = r => r.branch==='archive'?'archive':typeViews[r.type];
export function dateText(r,full=false) {
  if(!r.date) return '';
  const parts=r.date.split('-');
  let s=parts[0];
  if(parts.length>1) {
    const d = new Date(Date.UTC(+parts[0],+parts[1]-1,Number(parts[2]||1)));
    s = full || parts.length===2 ? d.toLocaleDateString(getLang()==='en'?'en-US':'pl-PL',{year:'numeric',month:'long',day:parts[2]?'numeric':undefined}) : parts.reverse().join('.');
  }
  return s+(r.end?'–'+r.end:'')+(full&&r.time?' · '+r.time:'');
}
export const clean = s => String(s).toLowerCase().normalize('NFD').replace(/\p{Mark}/gu,'').replace(/ł/g,'l').replace(/ν/g,'nu').replace(/₦/gi,' nir ').replace(/[^\p{Letter}\p{Number}]+/gu,' ').trim();
const index = new Map(entries.map(r=>{
  // Keep both languages searchable without reindexing after a language switch.
  const english = r.type==='word' ? null : entryText(r,'en');
  const plain = [r.title,r.code,r.type==='word'?'':r.id,...(r.aliases||[])].filter(Boolean).map(clean);
  if(english?.title && english.title!==r.title) plain.push(clean(english.title));
  if(r.date) plain.push(clean(dateText(r)),clean(r.date),clean(dateText(r,true)));
  const head = clean([r.subtitle,english?.subtitle,...plain,r.type==='district' ? r.code+' '+r.title:'',r.type==='person'? r.before&&'k5-'+r.before:'',r.type==='person'? r.after&&'k5-'+r.after:''].filter(Boolean).join(' '));
  const gloss = r.type==='word' ? englishWordGloss(r.title) : '';
  const meanings = r.type==='word' ? [clean(r.summary)] : [];
  if(gloss) meanings.push(clean(gloss));
  if(gloss.includes(';')) meanings.push(...gloss.split(';').map(clean));
  const text = clean([r.summary,gloss,...(r.facts||[]),r.open,r.revision,r.birth,r.death,r.epitaph,
    english?.summary,...(english?.facts||[]),english?.open,english?.revision,
    groups[r.group],r.status,...Object.values(r.references)].filter(Boolean).join(' '));
  return [r.id,{plain,head,text,meanings}];
}));
function score(r,q,terms) {
  const {plain,head,text,meanings}=index.get(r.id);
  if(plain[0]===q) return 300;
  if(plain.includes(q)) return 235;
  if(meanings.includes(q)) return 220;
  if (/^[0-4] [0-9]{1,2}$/.test(q))return 0;
  if (/^k5 [1-5]$/.test(q) && !head.includes(q) && !text.includes(q)) return 0;
  const compact = q.replaceAll(' ','');
  if(compact.length>=3&&plain.some(p=>p.replaceAll(' ','')===compact))return 210;
  let points = plain[0].startsWith(q) ? 80 : head.includes(q) ? 40 : 0;
  for (const word of terms) {
    if(head.includes(word))points+=12;
    else if(text.includes(word))points+=1;
    else return 0;
  }
  return points;
}
export function fresh(view='timeline',selected='') {
  return {view,selected,q:'',group:'',type:'',status:'',source:'',branch:'',from:'',to:'',seat:'',region:'',letter:''};
}
export function readRoute(hash) {
  const [addr,query=''] = hash.replace(/^#/,'').split('?');
  const [tab,id] = addr.split('/');
  const key = (id||tab||'').toLowerCase();
  const match = byId.get(redirects[key]||key) || byCode.get(key);
  let view = Object.hasOwn(views,tab)?tab:'timeline';
  if(match && (view!=='all' || (match.branch==='archive'&&!query))) view=viewOf(match);
  const state=fresh(view,match?.id||'');
  for(const [k,v] of new URLSearchParams(query)) if(Object.hasOwn(state,k)&&!['view','selected'].includes(k)) state[k]=v.slice(0,200);
  return state;
}
export function route(s) {
  const {view,selected,...fields}=s;
  const q = new URLSearchParams(Object.entries(fields).filter(([,v])=>v)).toString();
  return '#'+view+(selected?'/'+selected:'')+(q?'?'+q:'');
}
export const hrefFor = r => route(fresh(viewOf(r),r.id));
export function inScope(r,s) {
  const type = views[s.view][2];
  if(type && r.type!==type) return false;
  if(s.view==='all' && s.type && r.type!==s.type) return false;
  if(s.view==='archive') return r.branch==='archive';
  if(s.branch==='main' || s.branch==='draft' || s.branch==='archive') return r.branch===s.branch;
  if(s.view==='all' && (s.q || s.branch==='every' || s.source==='previous' || s.status==='SUPERSEDED'))return true;
  return r.branch!=='archive';
}
export function visible(s) {
  const q=clean(s.q), terms=q.split(' ');
  let rows=entries.filter(r=>{
    if(!inScope(r,s))return false;
    if(s.source && !Object.hasOwn(r.references,s.source))return false;
    if(s.status==='OPEN' && !(r.open||r.status==='OPEN'))return false;
    if(s.status==='revision' && !r.revision)return false;
    if(s.status==='settled' && (r.open||r.revision||!['LOCKED','CANON'].includes(r.status)))return false;
    if(s.status && !['OPEN','revision','settled'].includes(s.status) && r.status!==s.status)return false;
    if(s.view==='timeline'){
      if(s.group && r.group!==s.group) return false;
      if(s.from && s.to && +s.from>+s.to)return false;
      const start=+r.date.slice(0,4), end=+(r.end||r.date).slice(0,4);
      if(s.from && end<+s.from || s.to && start>+s.to) return false;
    }
    if(s.view==='people' && s.seat && !r[s.seat]) return false;
    if(s.view==='districts' && s.region && r.region!==s.region)return false;
    if(s.view==='language' && s.letter && !r.title.toLowerCase().startsWith(s.letter))return false;
    return true;
  });
  if(q) return rows.map(r=>[r,score(r,q,terms)]).filter(a=>a[1]>0).sort((a,b)=>b[1]-a[1]).map(a=>a[0]);
  if(s.view==='people'&&s.seat)rows.sort((a,b)=>a[s.seat]-b[s.seat]);
  if(s.view==='all')rows.sort((a,b)=>a.title.localeCompare(b.title,'pl',{numeric:true}));
  return rows;
}
export function filterOptions(s) {
  const pool=entries.filter(r=>s.view==='archive'?r.branch==='archive':s.view==='all'||(r.type===views[s.view][2]&&r.branch!=='archive'));
  const keys=new Set(pool.flatMap(r=>Object.keys(r.references)));
  const status=Object.fromEntries(Object.keys(statusNames).filter(k=>pool.some(r=>r.status===k||k==='OPEN'&&r.open)).map(k=>[k,k==='OPEN'?(getLang()==='en'?'OPEN · gaps':'OPEN · luki'):statusLabel(k)]));
  if(pool.some(r=>r.revision)) status.revision=getLang()==='en'?'Source corrections':'Korekty źródeł';
  if(pool.some(r=>r.status==='CANON'))status.settled=getLang()==='en'?'Without gaps or corrections':'Bez luk i korekt';
  const typeLabels=Object.fromEntries(Object.entries(types).map(([k,v])=>[k,typeName(k)||v]));
  const groupLabels=Object.fromEntries(Object.entries(groups).map(([k,v])=>[k,groupLabel(k)||v]));
  return {type:typeLabels,group:groupLabels,status,source:Object.fromEntries(Object.entries(sources).filter(([k])=>keys.has(k)).map(([k,s])=>[k,sourceData(k,s)[0]])),
    region:Object.fromEntries(regions.map((r,i)=>[i,i+' · '+regionLabel(i)])),
    letter:Object.fromEntries([...new Set(entries.filter(r=>r.type==='word').map(r=>r.title[0].toLowerCase()))].map(k=>[k,k.toUpperCase()])),
    branch:getLang()==='en'?{main:'Main',draft:'Draft',archive:'Archive 1.0',every:'All archive entries'}:{main:'Główna',draft:'Robocza',archive:'Archiwum 1.0',every:'Wszystkie z archiwum'}};
}
