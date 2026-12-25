import { pages } from './links.js';
import { atlas, regions } from './atlas.js';
import { words, examples } from './lexicon.js';

export const sources = {
  master: ['Master Canon 2.0 RC1', '#all', 'Publiczny widok wpisów wyeksportowanych do eksplorera; nie pełny dokument źródłowy.'],
  encyclopedia: ['Encyklopedia kanonu DPRN', pages.encyclopedia, 'Indeks wydarzeń, osób, miejsc i systemów w DPRN Universe.'],
  lore: ['Lore Canon I–IX', '#all', 'Część informacji z lore została wyeksportowana do wpisów eksplorera; pełny dokument źródłowy nie jest dostępny tutaj.'],
  verdict: ['Sentence_DPRN.pdf', './media/Sentence_DPRN.pdf', 'Oryginał wyroku z 25 lipca 2041 r. Zachowano pisownię, godło, pieczęć i podpisy.'],
  flag: ['Flaga DPRN', './media/flaga.png', 'Grafika z geometrycznym godłem i pięcioramienną gwiazdą.'],
  city: ['Panorama Nickonpolu', './media/nickonpol.webp', 'Oficjalny widok stolicy DPRN nocą. W centrum widać ν Tower, a po lewej Nickonpol Congress Hall.'],
  atlas: ['Projekt 47 dystryktów', pages.atlas, 'Roboczy podział na koniec 2040 r. Granice wymagają zatwierdzenia.'],
  map: ['Mapa dystryktów', './media/dystrykty.png', 'Arkusz z powiększeniem Europy i wykazem ośrodków.'],
  nick: ['Nickonian 0.3.0', pages.lexicon, 'Dostępne lokalnie są wybrane hasła i przykłady; pełny dokument źródłowy nie jest dostępny tutaj.'],
  lexicon: ['Słownik 0.4.0', pages.lexicon, 'Lokalne hasła i przykłady po rundzie 101 z 23 grudnia 2026 r.'],
  grammar: ['Gramatyka 0.4.0', pages.grammar, 'Wybrane zasady języka zapisane w eksploratorze; pełny dokument źródłowy nie jest dostępny tutaj.'],
  phonetics: ['Fonetyka 0.4.0', pages.phonetics, 'Wpisy językowe zawierają wybrane transkrypcje; pełny dokument fonetyki nie jest dostępny tutaj.'],
  corpus: ['Korpus 0.4.0', pages.corpus, 'Lokalne przykłady z tłumaczeniami; pełny dokument źródłowy nie jest dostępny tutaj.'],
  universe: ['DPRN Universe', pages.universe, 'Publiczny eksplorer zawiera wyeksportowane wpisy kanonu, nie pełny zestaw prywatnych materiałów.'],
  workshop: ['Warsztat ChatGPT', '', 'Brak publicznej kopii materiałów warsztatowych w tym repozytorium.'],
  session: ['νCTL 0.1', '', 'Brak publicznej kopii projektu zasad sesji w tym repozytorium.'],
  previous: ['Eksplorer 1.0', '#archive', 'Archiwum wcześniejszych zapisów z 24 listopada 2026 r. Część straciła aktualność, pozostałe wymagają potwierdzenia.'],
};
export const eras = [
  ['2020–2034', 2020, 2034], ['2035–2040', 2035, 2040], ['2041–2048', 2041, 2048],
  ['2049–2055', 2049, 2055], ['2056–2110', 2056, 2110],
];
export const groups = {political:'Państwo i konflikty', research:'Badania i technika', personal:'Rada K5', aftermath:'Po upadku'};
export const entries = [];
function record(type, id, code, title, subtitle, summary, references, extra={}) {
  const item = {type, id, code, title, subtitle, summary, references, status:'CANON', ...extra};
  if (!item.branch) item.branch = item.status === 'DRAFT' ? 'draft' : 'main';
  entries.push(item);
  return item;
}
function event(id, code, date, title, group, status, summary, section, extra={}) {
  const [start,end] = date.split('/');
  const references = {master:section, encyclopedia:code, ...extra.refs};
  record('event', id, code, title, '', summary, references, {date:start, end, group, status, ...extra});
}
// Identyfikatory E oraz precyzja dat odpowiadają encyklopedii. Przedział oznacza lata graniczne.
event('dprn-project','E01','2020','Początek projektu DPRN','political','CANON',
  'Powstaje pomysł fikcyjnej republiki. Do proklamacji państwa pozostaje szesnaście lat.', '§2',
  {aliases:['Origins of the DPRN project','geneza'], facts:['To data z historii projektu. W świecie opowieści DPRN istnieje od 2036 do 2054 roku.']});
event('laura-abduction','E02','2031','Porwanie Laury','personal','REPORTED',
  'Według kompendium autora Laura została porwana rok przed eksperymentem HADES H-7.', '§2',
  {aliases:['Laura’s abduction'], facts:['W głównej chronologii porwanie i udział w eksperymencie mają osobne daty.']});
event('hades-7','E03','2032','HADES H-7','research','LOCKED',
  'Laura Margo Nikto jako jedyna z dwunastu osób przeżywa eksperyment nad neuroplastycznością.', '§2, §7.1, C49',
  {aliases:['HADES-7','H7','H-7'],refs:{lore:'VI §5 i §14'},
   facts:['U Laury rozwinęła się skrajna neuroplastyczność. Rok później w ramach tego samego programu powstał pierwszy rdzeń ν-AI.'],
   open:'Nie ustalono, jaki wpływ miały skutki H-7 na decyzję Laury o podjęciu rebelii.'});
event('hades-8','E04','2033','HADES H-8','research','LOCKED',
  'W programie HADES powstaje pierwszy rdzeń ν-AI. Pełny system rozwija się w kolejnych latach.', '§2, §7.1, C25',
  {aliases:['HADES-8','H8','H-8','SYS-νAI-001'],refs:{lore:'VI §7–8'}, facts:['Rdzeń nosi oznaczenie SYS-νAI-001. Z czasem ν-AI przejmuje koordynację wielu instytucji państwa.']});
event('unification-war','E05','2035/2040','Wojna Unifikacyjna','political','LOCKED',
  'Wojna rozpoczyna się w 2035 roku. Rok później, w trakcie konfliktu, powstaje DPRN.', '§2',
  {aliases:['Unification War','BUT','Bella pro unificcacion de Terra'], refs:{lore:'I §4 i V'},
   facts:['Nickońska nazwa wojny brzmi „Bella pro unificcacion de Terra”.','W 2040 roku zwycięstwo DPRN otwiera Złotą Erę.'],
   revision:'W pierwszej wersji eksplorera początek wojny zbiegał się z Godziną N w 2036 roku. RC1 rozdziela te wydarzenia.'});
event('nicco-implant','E25','2035','Implantacja chipa Nicco','personal','CANON',
  'Po implantacji stopniowo zmienia się kolor oczu Nicco.', '§3.2, C15',
  {facts:['W 2037 roku oczy są piwno-złote. Około 2040 roku przybierają złotą barwę.'],
   open:'Mechanizm biologiczny tej zmiany pozostaje nieustalony.'});
event('godzina-n','E06','2036-07-27','Godzina N','political','CANON',
  'O północy proklamowano Demokratyczną Ludową Republikę Nickonii. Trwała już Wojna Unifikacyjna.', '§1–2, §4',
  {aliases:['Hour N','proklamacja DPRN','północ','00:00'],time:'00:00',
   facts:['Stolicą nowego państwa został Nickonpol. Najwyższą władzę sprawowała Rada Pięciu, w której decydujący głos w praktyce należał do PK5.','Wojna trwała jeszcze do 2040 roku.']});
event('golden-era','E26','2040/2048','Złota Era DPRN','political','CANON',
  'Okres największej potęgi państwa trwa od zakończenia wojny do zniszczenia ν-AI.', '§2, §8, C47',
  {aliases:['Golden Age'],refs:{lore:'VII §2'},facts:['Na ten okres przypada również rebelia FRN w 2041 roku. Tom VII opisuje początek 2048 roku jako szczyt potęgi DPRN.']});
event('laura-rebellion','E09','2041','Rebelia Laury','political','LOCKED',
  'Przez trzy miesiące Laura przewodzi Federalnej Republice Nickonii. Rebelia kończy się oblężeniem Larengradu i pojmaniem Laury.', '§2, §6, C16–C21',
  {aliases:['Laura’s Rebellion','FRN','Larenia','bunt Laury'],facts:['Do FRN należały cztery dystrykty. Stolicą był Larengrad, dawny Madryt.',
    'W pierwszym tygodniu DPRN nie interweniowała bezpośrednio. Ósmego dnia odłączyła zbuntowanych żołnierzy od M-Net i rozpoczęła interwencję.',
    'Po usunięciu Laury miejsce K5-3 objęła Paulin. Do Rady weszła Mirella. W tym samym roku powstała Laura.aMind.'],
   open:'Dokładny dzień proklamacji FRN i lista czterech dystryktów pozostają otwarte. W wyroku 11 kwietnia oznacza datę poufnej sprawy.',
   revision:'Starszy zakres od 10 października 2040 do czerwca 2041 zastąpiło ustalenie o trzech miesiącach w 2041 roku.'});
event('laura-case','E27','2041-04-11','Poufna sprawa Laury','personal','CANON',
  'W lipcowym wyroku sąd przywołuje tę datę przy opisie sprawy poufnej.', '§2, C22',
  {refs:{verdict:'s. 1'},facts:['W dokumencie zachowano zapis „konfidential kaussa kom des 11.04.2041 j.”.'],open:'Na podstawie tej wzmianki nie da się ustalić daty wybuchu rebelii.'});
event('laura-decree','E10','2041-07-25','Wyrok w sprawie Laury','personal','CANON',
  'Sąd skazał Laurę Margo Nikto, byłą K5-3, na karę śmierci. Dokument nosi sygnaturę § a. I P 1/41.', '§6.1, C22–C24',
  {aliases:['Idikteo','Sentence_DPRN','Laura’s sentence','wyrok Laury','§ a. I P 1/41'], refs:{verdict:'s. 1'}, media:'verdict',
   facts:['W składzie orzekającym zasiadali Nicco A.J. Nhiccaun i Domen F. Azely. Obaj złożyli podpisy odręcznie.',
   'Dokument wymienia „Targo de patrio”, „Koup de patrio” i „Execcution de revolutio”. Poufność sprawy była powodem pominięcia uzasadnienia.',
   'Do czasu wykonania wyroku Laura miała pozostać w więzieniu.'],
   open:'Dokument nie podaje daty wykonania kary. Dzień wydania wyroku nie przesądza o dniu biologicznej śmierci Laury.'});
event('thanatos','E13','2048-10-10','Thanatos','research','LOCKED',
  'Na polecenie PK5 w Alpha Base trwale zniszczono ν-AI. Procedura trwała 4 godziny i 24 minuty.', '§2, §8, C45–C46',
  {aliases:['PROC-THANATOS-001','4 h 24 min','4:24'],refs:{lore:'VII §12–15'},
   facts:['Po zniszczeniu rdzenia nie pozostała działająca kopia ν-AI. Sieci przeszły na sterowanie ręczne, a SSN zachowała sprawność.',
   'W dniu uruchomienia procedury syreny milczały. Najniższe poziomy Alpha Base odizolowano w listopadzie.'],
   open:'Źródła potwierdzają decyzję PK5. Jej bezpośredni motyw pozostaje nieznany.'});
event('alpha-seal','E14','2048-11','Zamknięcie Alpha Base','research','CANON',
  'Po Thanatos odizolowano i zabetonowano poziomy od −9 do −12 kompleksu.', '§7.3, C31',
  {facts:['Ta część bazy mieściła sterownię, sekcję biologiczną, reaktor i rdzeń kwantowy. W erze SIN część obiektu nadal pozostawała zamknięta.']});
event('manual-era','E15','2048/2054','Sześć lat rozpadu','political','LOCKED',
  'Po utracie ν-AI pogarszają się koordynacja, utrzymanie infrastruktury i sprawność administracji.', '§2, §8',
  {aliases:['Manual operation','tryb ręczny','degradacja','wojna domowa 2049'],refs:{lore:'VIII §10–13'},
   facts:['Sieci i administracja nadal pracowały w trybie ręcznym. Pod koniec istnienia DPRN kolejne dystrykty działały już samodzielnie.',
   'Interwencja zewnętrzna w 2054 roku zakończyła proces wewnętrznego rozpadu.'],
   open:'Starszy eksplorer umieszczał wojnę domową w 2049 roku. Chronologia RC1 nie wyodrębnia takiego wydarzenia. Wątek pozostaje w archiwum.'});
event('war-un','E28','2054-07','Wojna z nowym ONZ','political','REPORTED',
  'Kompendium autora datuje wojnę z nowym ONZ na lipiec 2054 roku, końcowy etap rozpadu DPRN.', '§2, §8, C48',
  {aliases:['world war','wojna światowa','ONZ'], facts:['Wcześniejsze walki i późniejsze przejęcie ν Tower bez znacznego oporu dotyczą różnych etapów konfliktu.']});
event('collapse','E18','2054-10-10','Kapitulacja DPRN','political','LOCKED',
  'Sześć lat po Thanatos państwo kapituluje. PK5 jest w stanie śmierci mózgowej. Pozostała czwórka K5 zostaje zatrzymana.', '§2–3, §8, C05, C48',
  {aliases:['upadek DPRN','capitulation','surrender','collapse'],refs:{lore:'VIII §12–16'},
   facts:['Rankiem po raz ostatni rozległy się syreny. Siły międzynarodowe przejęły ν Tower bez większego oporu.',
   'Zatrzymano Doma, Petera, Paulin i Mirellę. Nicco nie uczestniczył w kapitulacji i nie stanął przed sądem.'],
   revision:'Starszy Tom VIII wymieniał trzech zatrzymanych. Korekty C04 i C05 uwzględniają Mirellę jako K5-5.'});
event('sin-era','E31','2054/2100','Era SIN','aftermath','CANON',
  'Po upadku DPRN rozpoczyna się odbudowa i decentralizacja. Dawne systemy są wyłączane stopniowo.', '§2, §9, C50',
  {refs:{lore:'IX §14–18'}, facts:['Przetrwały rozwiązania medyczne, energetyczne i komunikacyjne. Nie powstał następca ν-AI o porównywalnej skali.',
    'Los Laura.aMind wywołał wieloletni spór o prawa świadomości cyfrowej.']});
event('k5-trial','E29','2054-11-10','Początek procesu K5','aftermath','CANON',
  'Przed sądem stają Dom Azely, Peter Bent, Paulin Voisik i Mirella Jeanne Mons.', '§2–3, C04–C08',
  {aliases:['K5 trial'], refs:{lore:'VIII §17–20, z korektą C08'}, facts:['Od rozpoczęcia procesu do wykonania wyroków upłynęło 69 dni.'],
   revision:'Tomy I i VIII umieszczały początek procesu w 2055 roku. Chronologia RC1 przyjmuje 10 listopada 2054 roku. W styczniu 2055 roku zapadły wyroki.'});
event('k5-verdict','E30','2055-01','Wyroki w procesie K5','aftermath','CANON',
  'Sąd skazuje czworo pozostałych członków Rady Pięciu na karę śmierci.', '§2, C08',
  {refs:{lore:'VIII §19'},open:'Znany jest miesiąc wydania wyroków. Dokładny dzień nie wynika z daty ich wykonania.'});
event('k5-executions','E19','2055-01-18','Wykonanie wyroków na K5','aftermath','LOCKED',
  'Wykonano wyroki na Domie Azelym, Peterze Bencie, Paulin Voisik i Mirelli Jeanne Mons.', '§2–3, C05, C08',
  {aliases:['egzekucja K5','executions'],facts:['Mirella pełniła funkcję K5-5 od sukcesji w 2041 roku do kapitulacji. Spośród całej szóstki tylko jej grób pozostał bez inskrypcji.']});
event('gamma-deletion','E21','2055','Usunięcie Laura.aMind','aftermath','LOCKED',
  'W Gamma-9 trwale usunięto cyfrową instancję Laury. Nie przyznano jej statusu osoby w świetle prawa.', '§2, §7.4, §9',
  {aliases:['Gamma-9 decommissioning'],refs:{lore:'VIII §21, IX §8 i §16'},
   facts:['Po usunięciu instancji zabezpieczono obiekt w Praszce. Dyskusja o podmiotowości cyfrowej trwała przez całą erę SIN.'],
   revision:'Daty 2055 i 2110 dotyczą różnych zdarzeń. Pierwsza odnosi się do Laury, druga do ostatnich znanych plików tego typu.'});
event('sin-end','E23','2100-01-01','Dekret Rozłączenia','aftermath','CANON',
  'Dekret formalnie kończy erę SIN i odcina świat od ostatnich odziedziczonych struktur DPRN.', '§9, C50',
  {aliases:['End of SIN','koniec SIN'],refs:{lore:'IX §18'},facts:['Część śladów technologii świadomości cyfrowej przetrwała jeszcze dekadę.']});
event('amind-final','E24','2110','Ostatnie pliki .amind','aftermath','CANON',
  'Kończy się usuwanie ostatnich znanych plików .amind. Instancja Laury z Gamma-9 zniknęła już w 2055 roku.', '§2, §9, C50',
  {aliases:['.amind deletion'],refs:{lore:'IX §20'},facts:['Tom IX wiąże tę datę z końcem technologicznego dziedzictwa programu HADES.']});


// Każda osoba ma osobny identyfikator niezależnie od zajmowanego miejsca w Radzie.
function person(id,code,title,role,before,after,birth,death,summary,details) {
  const subtitle = [before && 'K5-' + before, after && after!==before && (before?'potem ':'')+'K5-'+after, role].filter(Boolean).join(' · ');
  record('person', id, code, title, subtitle, summary,
    {master:'§3–3.3',encyclopedia:code,...details.refs},
    {before,after,birth,death,role,...details});
}
person('nicco','P01','Nicco A.J. Nhiccaun','PK5',1,1,'08.06.2006','10.10.2054',
  'Architekt systemu DPRN, twórca ν-AI i najwyższy operator. To on podjął decyzję o uruchomieniu Thanatos.',
  {aliases:['Nicco Nhiccaun','Nicco Auleando Jean Nhiccaun','PK5','K5-1'],refs:{lore:'II §2, §7–9 i VIII §14',verdict:'skład sądu'},
   facts:['Dom był jego przyjacielem od dzieciństwa. Konflikt z Laurą o granice kontroli stał się osią głównej opowieści.',
    'W 2035 roku otrzymał chip. Około 2040 roku jego oczy miały już złotą barwę.',
    'W dniu kapitulacji stwierdzono śmierć mózgową PK5. Przed pochówkiem jego ciało wystawiono w ν Tower.'],
   epitaph:'Creator and Destroyer', revision:'Wariant z usunięciem chipa w 2060 roku jest sprzeczny z chronologią RC1.'});
person('dom','P02','Dom Azely','Polityka i organizacja',2,2,'26.12.2006','18.01.2055',
  'Przyjaciel Nicco od dzieciństwa. W Radzie odpowiadał za sprawy polityczne i organizacyjne.',
  {aliases:['Domen F. Azely','Domen Azely'],refs:{lore:'II §3 i §7',verdict:'skład sądu'},
   facts:['Pod wyrokiem w sprawie Laury widnieje jako Domen F. Azely, K5-2. Zasiadał w składzie sądu razem z PK5.',
   'Pozostał lojalny wobec Nicco do końca istnienia DPRN. Po kapitulacji stanął przed sądem z pozostałą trójką urzędujących członków K5.'],
   open:'Rozbieżność między formami imienia Dominik i Domen dotyczy okresu sprzed DPRN. Oficjalny zapis w wyroku jest jednoznaczny.',epitaph:'Faithful until the end'});
person('laura','P03','Laura Margo Nikto','Przywódczyni FRN',3,null,'10.10.2006','2041',
  'Jedyna ocalała z HADES H-7. Jako K5-3 stanęła na czele trzymiesięcznej rebelii przeciw DPRN.',
  {aliases:['Laura Nikto','Larenia','FRN','H-7'],refs:{master:'§3, §6, §7.4, C14, C24',lore:'II §4, §8 i §10',verdict:'s. 1'},
   facts:['Miała ciemnobrązowe włosy i piwno-złoto-zielone oczy. Z Nicco łączył ją konflikt o kontrolę i niezależność.',
   'Po oblężeniu Larengradu została pojmana. W wyroku z 25 lipca widnieje już jako była K5-3.',
   'Dokumentacja datuje jej biologiczną śmierć na 2041 rok. Cyfrowa instancja Laura.aMind istniała w Gamma-9 do 2055 roku.'],
   open:'Dokładny dzień i okoliczności biologicznej śmierci Laury pozostają nieustalone.',epitaph:'Rebel and Victim'});
person('peter','P04','Peter Bent','Wojsko',4,4,'29.04.2005','18.01.2055',
  'Członek Rady odpowiedzialny za wojsko. Zachował funkcję K5-4 po rebelii Laury.',
  {refs:{lore:'II §5, §12'},facts:['Tom II opisuje go jako skutecznego wykonawcę rozkazów.','Po kapitulacji został zatrzymany i stanął przed sądem razem z Domem, Paulin i Mirellą.'],epitaph:'Soldier without power'});
person('paulin','P05','Paulin Voisik','Administracja',5,3,'20.12.2005','18.01.2055',
  'Odpowiadała za administrację. W 2041 roku przeszła z K5-5 na miejsce Laury jako K5-3.',
  {refs:{master:'§3 i §7.4, C04, C30',lore:'II §6 i §9–10'},facts:['Była przywiązana do Nicco. Po rebelii nadal okazywała empatię Laurze.','Według kompendium mogła kontaktować się z Laurą w Gamma-9. Nadrzędny dostęp do środowiska miał PK5.'],
   open:'Wyrok w sprawie Laury nie wskazuje dnia objęcia funkcji przez Paulin.',epitaph:'Will of another'});
person('mirella','P06','Mirella Jeanne Mons','Od sukcesji w 2041 r.',null,5,null,'18.01.2055',
  'Objęła K5-5 po przejściu Paulin na miejsce Laury. Pozostała w Radzie do kapitulacji DPRN.',
  {aliases:['Mirella Mons'],refs:{master:'§3, C04–C06'},facts:['Została zatrzymana 10 października 2054 roku. Sądzono ją razem z Domem, Peterem i Paulin.','Jej grób jako jedyny wśród grobów K5 nie ma inskrypcji.'],
   open:'Nie ustalono dokładnej daty nominacji, zakresu kompetencji ani pełnej biografii Mirelli.',revision:'Wcześniejsza wersja eksplorera pozostawiała miejsce K5-5 puste. Rozstrzygnięcie C04 potwierdza nominację Mirelli.'});

function entry(type,id,code,title,subtitle,summary,ref,extra={}) {
  record(type,id,code,title,subtitle,summary,{master:ref,...(extra.indexed?{encyclopedia:code}:{}),...extra.refs},extra);
}
const place = (...args) => entry('place',...args);
place('nickonpol','LOC-NICK','Nickonpol','Stolica DPRN','Centrum stolicy zachowało zasadniczy układ ulic Katowic. Tarnowskie Góry stały się jedną z jej dzielnic.', '§4, C43–C44',
  {indexed:true,aliases:['Katowice','GZM','Tarnowskie Góry','Panorama Nickonpolu'],media:'city',facts:['Dawny Spodek przebudowano na Nickonpol Congress Hall. W Tarnowskich Górach nadal działało II LO im. S. Staszica.','Sektory mieszkalne miasta miały własny podział. Wszystkie 47 dystryktów podlegało państwu centralnemu.','Po upadku DPRN miasto przetrwało, a ν Tower stała się muzeum.'],refs:{lore:'IX §5–6',city:'Oficjalna panorama'}});
place('alpha-base','LOC-ALPHA','Alpha Base','Okolice Tarnowskich Gór','Podziemny kompleks mieszczący rdzeń ν-AI. Obejmował poziom 0, dwanaście poziomów podziemnych i wydzieloną sekcję −10A.', '§7.3, C31–C32',
  {indexed:true,aliases:['Magnel Potenccio','stellarator'],facts:['Na poziomie −9 znajdowała się sterownia, w sekcji −10A klastry biologiczne, na −11 reaktor fuzyjny, a na −12 rdzeń kwantowy.','Kompendium podaje około 500 MW mocy cieplnej stellaratora Magnel Potenccio.','W listopadzie 2048 roku odizolowano i zabetonowano poziomy od −9 do −12.'],open:'Bilans energii i chłodzenia pozostaje niepełny.'});
place('nu-tower','LOC-TOWER','ν Tower','Siedziba K5 w Nickonpolu','Tu do ostatnich miesięcy istnienia DPRN obradowała Rada Pięciu. Po kapitulacji w budynku otwarto muzeum.', '§3.3, §7.5, C33',
  {indexed:true,aliases:['VTower','V Tower','Nu Tower','wieża'],refs:{lore:'VIII §11–14, IX §6'},facts:['Projekt przewiduje wysokość 930 m. Przed pochówkiem w wieży wystawiono ciało PK5.'],
   open:'Kompendium podaje 470 pięter, co daje średnio około 1,98 m na kondygnację brutto. Brakuje przekroju rozróżniającego piętra użytkowe i poziomy techniczne.'});
place('gamma-9','LOC-GAMMA','Gamma-9','Praszka · izolowane środowisko','W tym środowisku w latach 2041–2055 funkcjonowała cyfrowa instancja Laury.', '§7.4, C29–C30',
  {indexed:true,aliases:['Gamma9','Gamma 9','SYS-GAMMA9-001'],refs:{lore:'IX §8'},
   facts:['Laura.aMind zajmowała 45 TB ze 100 PB dostępnych dla tej instancji. Przy jednostkach dziesiętnych to 0,045% przydzielonej pojemności.','Po usunięciu instancji zabezpieczono obiekt i wyłączono większość infrastruktury.']});
place('larengrad','LOC-LARENG','Larengrad','Dawny Madryt · stolica FRN','Stolica czterech zbuntowanych dystryktów. Oblężenie miasta i pojmanie Laury zakończyły rebelię w 2041 roku.', '§6, C17',
  {indexed:true,aliases:['Madrid','Madryt','Larenia'],open:'Przebieg granic dystryktu 0-1 opisuje projekt atlasu. Dokładna lista pozostałych dystryktów FRN wymaga potwierdzenia.'});
place('cemetery','LOC-CEM','Cmentarz K5','Miejsce pamięci','Na nagrobkach pięciu członków pierwotnego składu zachowały się angielskie inskrypcje. Grób Mirelli pozostał bez napisu.', '§3.3, C05',
  {indexed:true,refs:{lore:'Dodatek archiwalny, §15'},facts:['Nicco · „Creator and Destroyer”','Dom · „Faithful until the end”','Laura · „Rebel and Victim”','Peter · „Soldier without power”','Paulin · „Will of another”'],open:'Data pochówku Nicco pozostaje nieznana.'});
place('nch','LOC-NCH','Nickonpol Congress Hall','NCH · dawny Spodek','Dawny katowicki Spodek przebudowano na halę kongresową w centrum Nickonpolu.', '§4, C43–C44',{aliases:['Spodek','Katowice']});


const tech = (...args) => entry('technology',...args);
tech('nu-ai','T01','ν-AI','SYS-νAI-001 · Alpha Base','Hybryda systemów biologicznych, cyfrowych i kwantowych. Analizowała dane, wspierała administrację i koordynowała infrastrukturę DPRN.', '§7.1, §8, C25–C27',
  {indexed:true,aliases:['Vai','vAI','v-AI','nu-ai','nuai','νAI'],refs:{lore:'IV §3–4'},
   facts:['Pierwszy rdzeń powstał w 2033 roku. Pełny system wspierał planowanie gospodarcze i logistykę. Władzę formalnie sprawowała K5.',
   'Kompendium wymienia 1472 klastry biologiczne i 10 000 szaf kwantowych. Obie liczby mają status REPORTED.',
   '10 października 2048 roku Thanatos trwale zniszczył ν-AI.'],
   revision:'Wartość 300 yottaFLOPS pochodzi z propagandy państwowej. Źródła podają też rząd zettaFLOPS, lecz brakuje zweryfikowanego pomiaru.',
   open:'Jak porównywać wydajność poszczególnych części hybrydowego systemu?'});
tech('nu-net','T02','νNet','Nadrzędna sieć kontroli i komunikacji','Łączyła systemy państwa z K5 i administracją. Podlegały jej odrębne warstwy cywilna i wojskowa.', '§1, §7.2, §8',
  {indexed:true,aliases:['NET-νNET-001','vNet','v-net','nu net','nu-net','ν-Net'],refs:{lore:'IV §5'},
   facts:['Po zniszczeniu ν-AI sieci działały w trybie ręcznym. Ich sprawność spadała stopniowo.'],
   revision:'Zapis vNet w starszych materiałach jest wyszukiwalnym wariantem nazwy νNet. RC1 wyróżnia trzy sieci.'});
tech('p-net','T03','P-Net','Sieć cywilna','Chip może zgłosić anomalię do ν-AI. Po ocenie sygnału system przekazuje służbom dane potrzebne do udzielenia pomocy.', '§5.2, §7.2, C34–C36',
  {indexed:true,aliases:['PNet','NET-PNET-002','NI-Net'],facts:['Mechanizm pozwala wezwać pogotowie również wtedy, gdy człowiek traci przytomność w samotności. Przekazanie informacji zajmuje mniej niż sekundę. Dojazd służb trwa osobno.',
   'Ocena zaufania i profile obywateli to odrębny obszar działania systemu.'],open:'Nie ustalono pełnego zakresu zbieranych danych ani kryteriów oceny anomalii.'});
tech('m-net','T04','M-Net','Sieć wojskowa','Warstwa wojskowa w strukturze νNet. Obsługiwała komunikację i koordynację wojska.', '§6, §7.2, C18',
  {indexed:true,aliases:['MNet','NET-MNET-003'],refs:{lore:'IV §7'},facts:['Ósmego dnia rebelii FRN DPRN odłączyła od M-Net zbuntowanych żołnierzy. Po Thanatos sieć przeszła w tryb ręczny.']});
tech('ssn','T05','SSN','Sztuczna Siatka Neuronowa','Interfejs biologiczny pomiędzy chipem a organizmem. Działał niezależnie od ν-AI i zachował funkcjonalność po Thanatos.', '§7.2, C28',
  {indexed:true,aliases:['Second Nervous System','BCI'],facts:['Angielskie rozwinięcie skrótu to „Second Nervous System”.'],
   revision:'Wcześniejszy zwrot „Sztuczna Sieć Neuronowa” zastąpiono formą „Sztuczna Siatka Neuronowa”.'});
tech('hades','T06','HADES','Program badawczy','H-7 dotyczył neuroplastyczności. Rok później H-8 doprowadził do powstania pierwszego rdzenia ν-AI.', '§7.1, C25, C49',
  {indexed:true,refs:{lore:'VI §5–8'},facts:['Losy Laury i rozwój systemu koordynacji państwa mają wspólny początek w programie HADES.']});
tech('amind','T07','Laura.aMind','Gamma-9 · 2041–2055','Cyfrowa reprezentacja osobowości Laury, istniejąca w izolowanym środowisku w Praszce.', '§7.4, C29–C30',
  {indexed:true,aliases:['Laura aMind','amind','.amind'],refs:{lore:'IV §13, VIII §21, IX §16'},
   facts:['Rozmiar danych wynosił 45 TB. Dla instancji dostępne było 100 PB.',
   'W opowieści Laura.aMind zachowuje podmiotowość. Po upadku DPRN odmówiono jej prawnego statusu osoby. W 2055 roku instancję trwale usunięto.']});
tech('thanatos-protocol','T08','Procedura Thanatos','PROC-THANATOS-001','Nieodwracalna procedura zniszczenia ν-AI, którą samodzielnie autoryzował PK5.', '§8, C45–C46',
  {indexed:true,refs:{lore:'IV §17–18'},facts:['Wykonanie procedury 10 października 2048 roku trwało 4 godziny i 24 minuty. Po jej zakończeniu koordynacja sieci przeszła w tryb ręczny.']});
tech('vctl','T09','νCTL','Środowisko administracyjne','Operatorzy zarządzali systemami DPRN za pomocą poleceń w języku naturalnym. PK5 mógł wydawać je również mentalnie.', '§6, §7.2, C21',
  {aliases:['vctl','v ctl','nu ctl','terminal','νctl@PK5'],refs:{lore:'IV §17',session:'§1'},
   facts:['Pozostali operatorzy używali głównie tekstu i głosu. Zakres ich uprawnień zależał od połączenia z systemem.',
     'Laura zachowała dostęp do νNet i νCTL do końca przesłuchania. PK5 mógł go jednostronnie odebrać.'],
   open:'Nie ustalono dokładnej chwili formalnego odwołania uprawnień Laury.'});
tech('masks','T10','Maski','K5, MP i wojsko','Członkowie K5 nosili białe maski. Żandarmeria MP używała czarnych, a wojsko dobierało kolor do jednostki.', '§5.1, C41',
  {indexed:true,aliases:['maska','mask'],refs:{session:'§1'},facts:['Zwykli cywile nie nosili tych masek. Zdjęcie maski K5 wiązało się z odłączeniem operatora od νNet.'],
   open:'Szare maski KPSN pojawiają się w kompendium. Ich kolor pozostaje informacją raportowaną.'});
tech('sin','T11','SIN','Dziedzictwo systemów DPRN · 2054–2100','Po kapitulacji część technologii przetrwała w zdecentralizowanym świecie. Odłączanie infrastruktury zajęło kolejne dekady.', '§9, C50',
  {indexed:true,refs:{lore:'IX §14–18'},facts:['Medycyna, energetyka i komunikacja nadal korzystały z dawnych rozwiązań. Dekret Rozłączenia zamknął epokę 1 stycznia 2100 roku.'],
   open:'Źródła opisują erę SIN. Nie podają kompletnej architektury pojedynczej sieci o tej nazwie.'});
tech('fsd','T-FSD','FSD','Transport drogowy','Pojazdy automatycznie tworzyły korytarz życia. System mógł także przejąć prowadzenie w sytuacji zagrożenia.', '§5.2, C37',
  {facts:['Ręczne prowadzenie pojazdów pozostawało legalne.']});
record('technology','vctl-draft','νCTL 0.1','Sesje νCTL','Projekt zasad · 23.12.2026',
  'W projekcie operator może odróżnić doręczenie wiadomości od potwierdzenia, że odbiorca wykonał polecenie.',{session:'§1–3'},
  {status:'DRAFT',aliases:['vctl 0.1','Vai','HIST','SIM'],facts:['Przykład z projektu dotyczy prośby Nicco o przesunięcie posiedzenia na jedenastą. Dopiero zmiana wpisu w kalendarzu potwierdza nowy termin.',
   'HIST trzyma się ustalonej historii, a SIM pozwala sprawdzać warianty. Wynik symulacji pozostaje w danej sesji.']});


const state = (...args) => entry('state',...args);
state('dprn','ENT-DPRN','DPRN','Demokratyczna Ludowa Republika Nickonii','Technokratyczne państwo totalitarne ze stolicą w Nickonpolu. Istniało od 27 lipca 2036 do 10 października 2054 roku.', '§1, §4–5, C01–C03',
  {status:'LOCKED',indexed:true,aliases:['Nickonia','państwo centralne'],facts:['Na szczycie potęgi DPRN wraz z 47 podległymi dystryktami kontrolowała większość zamieszkałego świata. Szacunek 10 miliardów mieszkańców dotyczy całego tego obszaru.',
  'Władza należała do K5. Administrację i gospodarkę planową wspierała ν-AI. Istniała też ograniczona działalność prywatna.',
  'Rozpad państwa miał przyczyny wewnętrzne. Interwencja zewnętrzna zakończyła ten proces.']});
state('k5-transfer','K5','Rada Pięciu','Sukcesja w 2041 roku','Członkowie K5 mieli formalnie równy głos. W praktyce największy wpływ na państwo miał PK5.', '§1, §3, C04–C06',
  {aliases:['Transfer of the K5-3 seat','skład K5','zmiana składu'],refs:{encyclopedia:'P01–P06'},facts:['Po rebelii Laury Paulin przejęła K5-3. Mirella weszła do Rady jako K5-5. Funkcje Nicco, Doma i Petera pozostały bez zmian.'],
  open:'Źródła określają kolejność zmian, ale nie podają dokładnych dni nominacji.'});
state('frn','ENT-FRN','FRN','Federalna Republika Nickonii','Separatystyczne państwo pod przywództwem Laury Nikto, obejmujące cztery dystrykty ze stolicą w Larengradzie.', '§6, C16–C20',
  {aliases:['Larenia'],facts:['Larenia to nazwa używana w dokumentacji wobec rebelii lub FRN.','Flaga zachowała układ flagi DPRN. W miejscu godła znalazł się laur. Uczestnicy rebelii nosili niebieskie opaski.'],
   open:'Projekt granic wskazuje Larengrad, Paryż, Rzym i Amsterdam. Ten zestaw pozostaje propozycją.',refs:{atlas:'Rebelia FRN w 2041 r.'}});
state('territory','ENT-47','47 dystryktów','Pięć regionów · państwo centralne poza numeracją',
  'DPRN sprawowała władzę nad 47 terytoriami zależnymi. Nickonpol był stolicą państwa centralnego i miał własne sektory mieszkalne.', '§4, C01–C02',
  {aliases:['atlas','mapa','granice'],media:'map',refs:{atlas:'Projekt na koniec 2040 r.',map:'Arkusz świata i Europy'},
   facts:['Pierwsza liczba kodu oznacza region. Europa ma numer 0, Ameryka Północna 1, Ameryka Południowa 2, Azja i Oceania 3, a Afryka 4.',
   'Projekt zachowuje 23 wskazane miasta i przypisanie USA z Meksykiem do 1-1. Dallas oraz pozostałe 23 kody są propozycjami.'],
   open:'Granice, szczegółowy status prawny dystryktów i ostateczny zapis kodów wymagają zatwierdzenia.'});
state('travel','ENT-TRAVEL','Podróże i dokumenty','Państwo centralne i dystrykty','Według kompendium w jednym regionie wystarcza dowód. Między regionami wymagany jest też paszport, a przy wjeździe do właściwego DPRN dodatkowo wiza.', '§4, §11, C60',
  {status:'REPORTED',aliases:['wiza','dowód osobisty','paszport'],facts:['Wymóg wizy dotyczy wjazdu na terytorium państwa centralnego. Dowód osobisty zawiera warstwę elektroniczną.'],open:'Wyjątki wizowe, w tym wjazd opiekuna pacjenta podczas transportu medycznego, pozostają nieustalone.'});
state('nir','CUR-NIR','Nir','₦ · waluta DPRN','Większość płatności w DPRN odbywała się cyfrowo. System finansowy był połączony z νNet.', '§11, C58',
  {indexed:true,aliases:['₦','waluta','pieniądze'],refs:{lore:'III §9–10'},facts:['Według kompendium przed upadkiem państwa 1 ₦ odpowiadał w przybliżeniu 1,25 EUR. To wartość raportowana.'],open:'Nie ustalono daty tego kursu ani zasad jego wyznaczania.'});
state('100-nir','CUR-100','Banknot 100 Nir','Projekt graficzny','Materiały opisują projekt banknotu o nominale 100 Nir. Brakuje zatwierdzonego wzoru i daty emisji.', '§11, C59',
  {status:'DRAFT',indexed:true,aliases:['100 ₦','banknote'],open:'Które elementy projektu zostały ostatecznie przyjęte?',revision:'Data 2037 w opisie grafiki dotyczy portretu Nicco.'});
state('flag','ART-FLAG','Flaga i godło','Barwy i symbole DPRN','Na fladze są trzy poziome pasy. Ciemnoszary znajduje się u góry, złoty w środku, a ciemnoczerwony u dołu.', '§11, C55–C56',
  {media:'flag',refs:{flag:'DPRN_flag.png',verdict:'godło i pieczęć'},facts:['Biały znak w złotym pasie łączy geometryczną literę ν z pięcioramienną gwiazdą. Gwiazda symbolizuje również Radę Pięciu.',
  'Na obecnym egzemplarzu wyroku ten motyw widnieje w nagłówku i na czerwonej pieczęci.'],revision:'Opis godła w RC1 odwołuje się do wcześniejszego egzemplarza wyroku. Tu pokazano grafiki z aktualnych plików projektu.'});
state('ministries','ORG-KPSN','KPSN i APSN','Ministerstwo Bezpieczeństwa Narodowego','Centralny wywiad KPSN miał siedzibę w Nickonpolu. Podlegały mu struktury APSN działające w dystryktach.', '§5.1, C39',
  {aliases:['Agencia de patrial seccuritat de Nickonia'],facts:['APSN oznacza „Agencia de patrial seccuritat de Nickonia”. Jednostkami w dystryktach kierowali lokalni komendanci.'],open:'Pełna forma nazwy KPSN wymaga potwierdzenia.'});
state('mp','ORG-MP','MP','Militarel Policia','Żandarmeria wojskowa DPRN. Jej funkcjonariusze nosili czarne maski.', '§5.1, C40–C41',
  {aliases:['policja wojskowa'],refs:{lore:'III §14–15'},facts:['Zadania policji cywilnej wykonywała odrębna służba.']});
state('nho','ORG-NHO','NHO','Nickońska Organizacja Zdrowia','Instytucja nadzorująca ochronę zdrowia w DPRN.', '§5–5.2',
  {refs:{lore:'III §8'},facts:['Do priorytetów należały profilaktyka, medycyna regeneracyjna, implantologia i neurotechnologie.','W nagłych przypadkach system P-Net mógł automatycznie wezwać pogotowie.']});
state('education','EDU','Edukacja','Szkoły w DPRN','W programach nauczania największy nacisk kładziono na matematykę, informatykę, inżynierię i nauki ścisłe.', '§4, C44',
  {refs:{lore:'III §7'},facts:['Historii i filozofii nauczano zgodnie z narracją państwa. W Tarnowskich Górach nadal funkcjonowało II LO im. S. Staszica.']});
state('alarms','SYS-ALARM','Kompleksy alarmowe','Syreny po Wojnie Unifikacyjnej','Ostatni raz syreny uruchomiono rankiem w dniu kapitulacji, 10 października 2054 roku.', '§5.3, C42',
  {facts:['W dniu uruchomienia Thanatos w 2048 roku syreny milczały.']});
state('nickonian','LANG','Język nickoński','Nickonian · standard 0.3.0 i warsztat 0.4.0','Język o wpływach germańskich i romańskich, zapisywany alfabetem łacińskim bez znaków diakrytycznych. Motto DPRN brzmi „Unificcacion sei destina”.', '§9–10, C51–C54',
  {aliases:['motto','hymn','nickonski','leksykon','słownik','gramatyka'],refs:{nick:'§2–6',grammar:'§1',phonetics:'§1',lexicon:'R101',corpus:'Przykłady robocze'},
  facts:['Dwuznak cc wymawia się jak /k/, j jak angielskie j, a au w przybliżeniu jak o.',
    'Przymiotniki mają końcówki -al lub -el. Język nie ma rodzajników. Zwykłym wykładnikiem przeszłości jest -te, choć dla sei formą przeszłą jest san.',
    'Po upadku państwa nickoński niemal zanikł w codziennym użyciu. Zachowały się teksty urzędowe i hymn.'],
  open:'Nie ustalono, kiedy i czy język spełnił ścisłą definicję języka wymarłego.'});


// Archiwalne adresy zachowują kontekst, bez wprowadzania wariantów do głównej osi.
function variant(id,year,title,text,comment,status='OPEN',type='event') {
  record(type,id,'v1',title,year,text,{previous:'Zapis historyczny', master:'§2–3, §9'},
    {date:year,branch:'archive',status,...(status==='OPEN'?{open:comment}:{revision:comment})});
}
variant('prewar-crisis','2035','Kryzys przedwojenny','Pierwsza wersja eksplorera odnotowuje kryzys w 2035 roku.','Brak opisu pozwalającego umieścić kryzys na osi jako osobne zdarzenie obok początku wojny.');
variant('k5-marriage','2043','Ślub Nicco i Paulin','Wcześniejsza chronologia umieszcza małżeństwo Nicco i Paulin w 2043 roku.','Wątek występuje w starszych ustaleniach. Jego miejsca w chronologii RC1 i późniejszego nazwiska Paulin nie potwierdzają obecne karty K5.');
variant('maximus','2048','Maximus','Dawna wersja opisuje nieudaną próbę ponownego uruchomienia systemu.','Chronologia RC1 potwierdza trwałe zniszczenie ν-AI. Nie datuje odrębnej próby przywrócenia systemu.');
variant('civil-war','2049','Wojna domowa','Starsze notatki odnotowują wojnę domową w 2049 roku, w okresie ręcznego sterowania.','W RC1 opisano sześcioletni rozpad. Daty, strony i przebieg osobnego konfliktu pozostają do potwierdzenia.');
variant('laura-recovery','2049','Odzyskanie ciała Laury','Starszy wariant umieszcza wydobycie ciała z kriostazy w drugiej połowie 2049 roku.','Przebieg losów ciała opisany w pierwszym eksplorerze należy do wariantu z późniejszą datą śmierci. W RC1 Laura umiera biologicznie w 2041 roku.','SUPERSEDED');
variant('nicco-chip-removal','2060','Usunięcie chipa PK5','W starszej wersji Nicco przeżył kapitulację i usunięto mu chip w 2060 roku.','Według RC1 śmierć mózgowa PK5 nastąpiła 10 października 2054 roku.','SUPERSEDED');
variant('lubliniec','2060','WSN Lubliniec','To miejsce pochodzi z alternatywnej relacji o losach PK5 po kapitulacji.','Wersja opierała się na założeniu, że Nicco żył w 2060 roku. RC1 zamyka jego biografię w 2054 roku.','SUPERSEDED','place');
variant('laura-death','2094','Późna śmierć Laury','Starszy wariant wiązał rok 2094 z biologiczną śmiercią Laury.','W aktualnej chronologii Laura zmarła biologicznie w 2041 roku, a jej instancja cyfrowa istniała do 2055 roku.','SUPERSEDED');
variant('zone-lifted','2105','Zniesienie strefy wyłączenia','Wzmianka z wcześniejszej wersji eksplorera dotyczy otwarcia strefy w 2105 roku.','Brakuje potwierdzenia daty i granic strefy w aktualnych źródłach.');

for (const [code,city,area,known,x,y] of atlas) {
  const region = code[0];
  const seat = city === 'Dallas' ? 'Dallas jest proponowaną siedzibą. Kompendium przypisuje USA i Meksyk do dystryktu 1-1.' :
    known ? 'Kod i ośrodek pochodzą z kompendium autora. Przebieg granic jest propozycją.' :
    'Numer, ośrodek i zasięg terytorialny są propozycją autorów projektu podziału.';
  record('district','d-'+code,code,city,regions[region],area,{atlas:'Region '+region,map:'Projekt na koniec 2040 r.'},
    {region,status:'DRAFT',known,x,y,media:'map',facts:[seat],aliases:['dystrykt '+code, code.replace('-','')]});
}

const variants = {
  accto:['acctes','Liczba mnoga „acctes” oznacza czyny.'],
  debore:['deborte','Potwierdzona forma przeszła to „deborte”.'],
  fammilira:['fammilirte','Potwierdzona forma przeszła to „fammilirte”.'],
  sei:['san','Nieregularna forma przeszła to „san”.'],
  hinntate:['hinnate','W wyroku występuje także pisownia „hinnate”. Zakres znaczenia jest otwarty.'],
  hinntatel:['hinnatel','W wyroku występuje także pisownia „hinnatel”.'],
  persono:['persone','Forma „persone” występuje w oryginale wyroku. Standard podaje „persono”.'],
  cifra:['cifres','Proponowana liczba mnoga to „cifres”.'],
};
const sampleIndex = new Map();
for (const pair of examples) {
  for (const token of new Set(pair[0].toLowerCase().match(/[a-z]+/g))) {
    if (!sampleIndex.has(token)) sampleIndex.set(token, []);
    if (sampleIndex.get(token).length < 3) sampleIndex.get(token).push(pair);
  }
}
export const vocabulary = [...words].sort((a,b)=>a[0].localeCompare(b[0],'pl')).map(([word,gloss,status,ref,note])=>{
  const key = word.toLowerCase(), variant = variants[key], samples = sampleIndex.get(key) || [];
  const [meaning,...derivation] = gloss.split('; ');
  const info = note === 'LOCKED; zbiorcza odpowiedź na zakres znaczenia' ? '' : note.replace(/^(LOCKED|KORPUS)(; | · |$)/,'').trim();
  const facts = [...derivation, info, variant?.[1]].filter(Boolean).map(s=>s.replaceAll('; ','. '));
  const sources = {lexicon:ref==='v0.3.0'?'R101':ref};
  if (status!=='DRAFT') sources.nick = '§5';
  if (samples.length) sources.corpus = 'Przykłady użycia';
  const display = {hinntate:'czasownik o nieustalonym znaczeniu',de:'relacja przynależności (of)',ken:'z (with)',kom:'od, z (from)',waer:'operator czasu przyszłego (will)',ke:'odpowiednik angielskiego „to”'};
  return record('word','word-'+key,ref,word,'',display[key] || meaning,sources,
    {status, facts, samples, aliases:variant?[variant[0]]:[], partial:note.includes('co do'),
      open:note.includes('OPEN')?'Tylko wskazany zakres jest zatwierdzony. Pozostałe interpretacje wymagają potwierdzenia.':null});
});

// Dwukierunkowe odnośniki. Opisy odnoszą się kolejno do celu i punktu wyjścia.
export const relations = [];
function connect(id,...edges) {
  for (const [dest,forward,back] of edges) relations.push([id,dest,forward,back]);
}
connect('dprn-project',['godzina-n','Powstanie państwa','Początek projektu'],['dprn','Państwo i jego ustrój','Geneza projektu']);
connect('laura-abduction',['laura','Porwana w 2031 roku','Wzmianka w kompendium'],['hades-7','Eksperyment w kolejnym roku','Wydarzenie z poprzedniego roku']);
connect('hades-7',['laura','Jedyna ocalała','Uczestniczka badania'],['hades-8','Kolejny etap badań','Wcześniejszy eksperyment'],['hades','Program badawczy','Eksperyment z 2032 roku']);
connect('hades-8',['nu-ai','Pierwszy rdzeń','Początek systemu'],['hades','Program badawczy','Eksperyment z 2033 roku']);
connect('unification-war',['godzina-n','Proklamacja w trakcie wojny','Trwała od 2035 roku'],['golden-era','Okres po zakończeniu wojny','Zakończyła się w 2040 roku'],['peter','Odpowiadał za siły zbrojne','Dowodził siłami zbrojnymi'],['nickonpol','Rozbudowa stolicy','Okres przebudowy Katowic'],['alarms','Powstały po wojnie','Poprzedziła budowę kompleksów']);
connect('nicco-implant',['nicco','Otrzymał chip','Początek zmiany koloru oczu'],['ssn','Interfejs chipa','Implantacja u PK5']);
connect('godzina-n',['dprn','Proklamowane państwo','Dzień proklamacji'],['nickonpol','Stolica nowego państwa','Proklamacja DPRN'],['k5-transfer','Najwyższy organ władzy','Początek państwa'],['nicco','Najwyższy operator','Początek państwa'],['collapse','Koniec państwa','Początek państwa']);
connect('golden-era',['laura-rebellion','Kryzys w 2041 roku','Okres rebelii'],['thanatos','Koniec Złotej Ery','Poprzedza zniszczenie ν-AI'],['territory','Zasięg wpływów','Okres największej potęgi']);
connect('laura-rebellion',['laura','Przywódczyni rebelii','Stanęła na czele FRN'],['frn','Państwo separatystyczne','Okoliczności powstania'],['larengrad','Stolica FRN','Oblężenie i pojmanie Laury'],['k5-transfer','Zmiana składu','Przyczyna sukcesji'],['paulin','Przejmuje K5-3','Zmiana funkcji'],['mirella','Obejmuje K5-5','Wejście do Rady'],['m-net','Ósmy dzień rebelii','Odłączenie części żołnierzy'],['laura-case','Data w treści wyroku','Kontekst sprawy'],['laura-decree','Wyrok po pojmaniu','Kontekst procesu'],['amind','Powstaje w 2041 roku','Kontekst powstania instancji']);
connect('laura-case',['laura-decree','Dokument wymieniający datę','Data w treści dokumentu'],['laura','Osoba, której dotyczy sprawa','Sprawa poufna']);
connect('laura-decree',['laura','Była K5-3','Wyrok sądu'],['nicco','Skład sądu · PK5','Podpis pod wyrokiem'],['dom','Skład sądu · K5-2','Podpis pod wyrokiem'],['flag','Godło na dokumencie','Przykład użycia godła'],['nickonian','Język dokumentu','Tekst źródłowy'],['word-idikteo','Nagłówek wyroku','Użycie w dokumencie']);


connect('thanatos',['nicco','Autoryzował procedurę','Inicjator procedury'],['nu-ai','Trwale zniszczony system','Koniec działania systemu'],['alpha-base','Miejsce zniszczenia rdzenia','Utrata rdzenia'],['thanatos-protocol','Opis procedury','Data wykonania'],['ssn','Zachowała sprawność','Działała po zniszczeniu rdzenia'],['alpha-seal','Prace w listopadzie','Przyczyna zamknięcia'],['manual-era','Skutek utraty koordynacji','Początek trybu ręcznego'],['collapse','Sześć lat później','Sześć lat wcześniej'],['alarms','W dniu procedury milczały','Brak alarmu']);
connect('alpha-seal',['alpha-base','Zamknięte poziomy','Odizolowanie dolnych poziomów']);
connect('manual-era',['nu-net','Sterowanie ręczne','Utrata centralnej koordynacji'],['p-net','Warstwa cywilna','Zmiana działania'],['m-net','Warstwa wojskowa','Zmiana działania'],['war-un','Końcowy etap rozpadu','Podłoże konfliktu'],['collapse','Koniec kryzysu','Przyczyna wewnętrzna']);
connect('collapse',['war-un','Ostatnia faza konfliktu','Koniec istnienia DPRN'],['nicco','Śmierć mózgowa PK5','Koniec życia'],['nu-tower','Przejęcie siedziby K5','Przejęcie wieży'],['dprn','Koniec państwa','Data kapitulacji'],['k5-trial','Miesiąc później','Zatrzymanie członków Rady'],['sin-era','Początek nowej epoki','Koniec DPRN'],['alarms','Ostatnie uruchomienie','Poranny alarm']);
connect('k5-trial',['k5-verdict','Rozstrzygnięcie sprawy','Początek postępowania'],['k5-executions','69 dni od rozpoczęcia procesu','Początek procesu']);
connect('k5-verdict',['k5-executions','Wykonanie kar','Wyrok skazujący']);
for (const id of ['dom','peter','paulin','mirella']) {
  connect(id,['collapse','Zatrzymanie','Zatrzymanie po kapitulacji'],['k5-trial','Początek postępowania','Wśród oskarżonych'],['k5-executions','Data śmierci','Wśród skazanych']);
}
connect('sin-era',['sin','Odziedziczona infrastruktura','Okres zmian'],['gamma-deletion','Debata o podmiotowości cyfrowej','Tło historyczne'],['sin-end','Zakończenie epoki','Okres zakończony dekretem'],['nickonian','Zanik w codziennym użyciu','Utrata funkcji państwowej']);
connect('gamma-deletion',['amind','Usunięta instancja','Koniec działania'],['gamma-9','Środowisko instancji','Usunięcie instancji'],['amind-final','Pozostałe pliki w 2110 roku','Wcześniejsze usunięcie instancji']);
connect('sin-end',['sin','Odłączenie ostatnich struktur','Dekret kończący epokę'],['amind-final','Dziesięć lat później','Dekadę wcześniej']);
connect('amind-final',['hades','Dziedzictwo programu','Ostatnie znane pliki']);
for (const p of entries.filter(r=>r.type==='person')) {
  connect(p.id,['k5-transfer','Skład przed i po rebelii',p.subtitle],['cemetery','Miejsce pamięci',p.epitaph || 'Grób bez napisu']);
}
connect('nicco',['dom','Przyjaciel od dzieciństwa','Przyjaciel od dzieciństwa'],['laura','Konflikt o granice kontroli','Konflikt o niezależność'],['paulin','Wsparcie w administracji','Osobista i polityczna lojalność'],['nu-ai','Stworzony przez Nicco system','Twórca systemu'],['vctl','Polecenia mentalne','Najwyższy operator'],['nu-tower','Ekspozycja przed pochówkiem','Ekspozycja ciała PK5']);
connect('laura',['paulin','Przejęła miejsce K5-3','Poprzedniczka na K5-3'],['amind','Cyfrowa instancja','Osoba biologiczna'],['frn','Kierowała FRN','Przywódczyni'],['vctl','Uprawnienia K5-3','Dostęp do końca przesłuchania']);
connect('peter',['m-net','Sieć wojskowa','Wojskowy członek K5']);
connect('paulin',['mirella','Następczyni na K5-5','Poprzedniczka na K5-5'],['amind','Kontakt według kompendium','Kontakt według kompendium']);
connect('nickonpol',['nu-tower','Siedziba Rady','Lokalizacja'],['alpha-base','Okolice Tarnowskich Gór','Pobliska stolica'],['nch','Przebudowany Spodek','Lokalizacja'],['dprn','Państwo','Stolica'],['ministries','Siedziba wywiadu','Siedziba KPSN'],['education','Liceum w Tarnowskich Górach','Szkoły w stolicy']);
connect('alpha-base',['nu-ai','Kompleks rdzenia','Lokalizacja rdzenia']);
connect('gamma-9',['amind','Przechowywana instancja','Środowisko działania']);
connect('larengrad',['frn','Siedziba władz FRN','Stolica'],['d-0-1','Projekt dystryktu','Ośrodek']);
connect('nu-tower',['k5-transfer','Obrady Rady','Siedziba K5']);
connect('nu-ai',['nu-net','Nadrzędna sieć','Koordynacja systemu'],['p-net','Zgłoszenia cywilne','Ocena zgłoszenia'],['dprn','Planowanie i koordynacja','Centralny system'],['thanatos-protocol','Zniszczenie systemu','Zniszczony system'],['hades','Geneza rdzenia','Rezultat H-8']);
connect('nu-net',['p-net','Warstwa cywilna','Sieć nadrzędna'],['m-net','Warstwa wojskowa','Sieć nadrzędna'],['vctl','Administracja','Sieć nadrzędna'],['masks','Połączenie członków K5','Sieć K5'],['nir','Płatności cyfrowe','Integracja finansów']);
connect('p-net',['ssn','Interfejs biologiczny','Warstwa cywilna'],['nho','Ochrona zdrowia','Sieć cywilna'],['fsd','Ratownictwo i transport','Warstwa cywilna']);
connect('m-net',['ssn','Interfejs biologiczny','Warstwa wojskowa']);
connect('vctl',['thanatos-protocol','Środowisko uruchomienia','Środowisko administracyjne'],['vctl-draft','Robocze reguły sesji','Podstawa kanoniczna']);
connect('masks',['mp','Czarne maski','Oznaczenie żandarmerii'],['k5-transfer','Białe maski','Oznaczenie K5'],['ministries','Kolor KPSN wymaga potwierdzenia','Szare według kompendium']);
connect('dprn',['k5-transfer','Najwyższa władza','Państwo'],['territory','Organizacja terytorialna','Władza centralna'],['nir','Oficjalna waluta','Emitent'],['flag','Symbol państwa','Państwo'],['nickonian','Język i motto','Język państwa'],['nho','Ochrona zdrowia','Instytucja państwowa'],['ministries','Instytucje','Państwo'],['mp','Żandarmeria','Państwo'],['education','Szkolnictwo','Państwo']);
connect('frn',['flag','Odmienny znak na fladze','Wariant z laurem'],['territory','Cztery dystrykty','Zasięg rebelii']);
connect('territory',['travel','Zasady wjazdu','Podział na regiony']);
connect('nir',['100-nir','Projekt nominału','Waluta']);
connect('nickonian',['word-unificcacion','Pierwsze słowo motta','Motto DPRN'],['word-sei','Czasownik w motcie','Motto DPRN'],['word-destina','Ostatnie słowo motta','Motto DPRN'],['word-bella','Nazwa wojny','Język źródłowy']);
connect('word-bella',['unification-war','Użycie w nazwie wojny','Znaczenie słowa bella']);
for (const d of entries.filter(v=>v.type==='district')) connect(d.id,['territory','Państwo i podległe terytoria',d.code+' · '+d.subtitle]);
for (const [id,target] of [['prewar-crisis','unification-war'],['k5-marriage','paulin'],['k5-marriage','nicco'],['maximus','thanatos'],['civil-war','manual-era'],['laura-recovery','laura'],['laura-death','laura'],['nicco-chip-removal','nicco'],['lubliniec','nicco-chip-removal'],['zone-lifted','sin-end']]) {
  connect(id,[target,'Powiązany zapis','Wcześniejszy wariant']);
}
export const redirects = {'v-net':'nu-net'};
