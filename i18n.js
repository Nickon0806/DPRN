export const languages = { pl: 'PL', en: 'EN' };

const translations = {
  pl: {
    metaDescription:'Prywatny eksplorer uniwersum DPRN. Oś czasu 2020–2110, Rada K5, miejsca, technologie, dystrykty i słownik nickoński.',
    skip:'Przejdź do wpisów', brand:'Archiwum DPRN, strona główna', searchPlaceholder:'Szukaj hasła',
    searchLabel:'Szukaj w całym archiwum', sources:'Źródła', worldName:'Demokratyczna Ludowa Republika Nickonii',
    officialPanorama:'oficjalna panorama', archiveLabel:'Eksplorer kanonu', timeline:'Oś czasu', filters:'Filtry',
    clearFilters:'Wyczyść filtry', noResults:'Brak wyników', showMore:'Pokaż więcej', archiveFooter:'Archiwum 1.0',
    sourceStatus:'Źródła i statusy', backToList:'Wróć do listy', closeEntry:'Zamknij wpis', closeSources:'Zamknij źródła',
    smaller:'Pomniejsz', fit:'Dopasuj', bigger:'Powiększ', closePreview:'Zamknij podgląd',
    openOriginal:'Otwórz oryginał', noScript:'Włącz JavaScript, aby przeglądać wpisy i powiązania.',
    allTypes:'Wszystkie typy', allTopics:'Wszystkie tematy', allStatuses:'Wszystkie statusy',
    allSources:'Wszystkie źródła', currentEntries:'Bieżące wpisy', allRegions:'Wszystkie regiony',
    allLetters:'Wszystkie litery', all:'Całość', everyone:'Wszyscy', before:'Przed sukcesją', after:'Po sukcesji',
    map:'Mapa', languageRules:'Zasady', wordSearch:'Szukaj słowa', districtSearch:'Kod lub nazwa',
    viewAll:'Zobacz główną oś czasu', allWords:'Wszystkie', fromYear:'Od roku', toYear:'Do roku',
    searchResults:'Wyniki wyszukiwania', copied:'Skopiowano link', copyLink:'Kopiuj link do wpisu',
    noResultsText:'Spróbuj innej nazwy lub zmień filtry.', invalidRange:'Początek przedziału wypada po jego końcu. Zmień zakres lat.',
    related:'Powiązania', sourcesHeading:'Źródła', examples:'Przykłady z korpusu', earlierVariants:'Wcześniejsze warianty',
    districtOverview:'Przeglądaj dystrykty', languageOverview:'Przeglądaj słownik',
    compareCouncil:'Porównaj składy K5', languageRulesLink:'Zasady języka', territoryRange:'Proponowany zasięg',
    archiveVariant:'Wariant spoza głównej osi czasu', openQuestion:'Do ustalenia',
    sourceCorrection:'Korekta źródłowa', dossier:'Inskrypcja nagrobna', beforeSuccession:'Przed sukcesją',
    afterSuccession:'Po sukcesji', birth:'Urodzenie', death:'Śmierć', outsideCouncil:'Poza Radą',
    knownCode:'Kod z kompendium', proposedCode:'Proponowany kod', archives10:'Archiwum 1.0',
    masterCanon:'Master Canon 2.0 RC1', sourceIntro:'W pierwszej kolejności obowiązują decyzje autora i zatwierdzone materiały w zakresie, który dokumentują. Master Canon 2.0 rozstrzyga rozbieżności ze starszymi tomami.',
    canonGaps:'Luki w kanonie', sourceCorrections:'Korekty źródeł', projectDocuments:'Dokumenty projektu',
    zoomMap:'Wybierz kod na mapie, aby otworzyć dystrykt.', originalPdf:'Oryginał PDF',
    entriesWord:{one:'wpis',few:'wpisy',many:'wpisów'}, peopleWord:{one:'osoba',few:'osoby',many:'osób'},
    wordsWord:{one:'hasło',few:'hasła',many:'haseł'}
  },
  en: {
    metaDescription:'Private explorer of the DPRN universe. Timeline 2020–2110, K5 Council, places, technology, districts, and the Nickonian dictionary.',
    skip:'Skip to entries', brand:'DPRN Archive, home page', searchPlaceholder:'Search the archive',
    searchLabel:'Search the entire archive', sources:'Sources', worldName:'Democratic People Republic of Nickonia',
    officialPanorama:'official panorama', archiveLabel:'Canon explorer', timeline:'Timeline', filters:'Filters',
    clearFilters:'Clear filters', noResults:'No results', showMore:'Show more', archiveFooter:'Archive 1.0',
    sourceStatus:'Sources and statuses', backToList:'Back to list', closeEntry:'Close entry', closeSources:'Close sources',
    smaller:'Zoom out', fit:'Fit', bigger:'Zoom in', closePreview:'Close preview',
    openOriginal:'Open original', noScript:'Enable JavaScript to browse entries and connections.',
    allTypes:'All types', allTopics:'All topics', allStatuses:'All statuses',
    allSources:'All sources', currentEntries:'Current entries', allRegions:'All regions',
    allLetters:'All letters', all:'All', everyone:'Everyone', before:'Before succession', after:'After succession',
    map:'Map', languageRules:'Rules', wordSearch:'Search word', districtSearch:'Code or name',
    viewAll:'View the main timeline', allWords:'All', fromYear:'From year', toYear:'To year',
    searchResults:'Search results', copied:'Link copied', copyLink:'Copy link to entry',
    noResultsText:'Try another name or change the filters.', invalidRange:'The start of the range is after its end. Change the year range.',
    related:'Connections', sourcesHeading:'Sources', examples:'Corpus examples', earlierVariants:'Earlier variants',
    districtOverview:'Browse districts', languageOverview:'Browse dictionary',
    compareCouncil:'Compare K5 compositions', languageRulesLink:'Language rules', territoryRange:'Proposed extent',
    archiveVariant:'Variant outside the main timeline', openQuestion:'To be determined',
    sourceCorrection:'Source correction', dossier:'Grave inscription', beforeSuccession:'Before succession',
    afterSuccession:'After succession', birth:'Birth', death:'Death', outsideCouncil:'Outside the Council',
    knownCode:'Code from the compendium', proposedCode:'Proposed code', archives10:'Archive 1.0',
    masterCanon:'Master Canon 2.0 RC1', sourceIntro:'The author’s decisions and approved materials take precedence in the scope they document. Master Canon 2.0 resolves discrepancies with older volumes.',
    canonGaps:'Canon gaps', sourceCorrections:'Source corrections', projectDocuments:'Project documents',
    zoomMap:'Select a code on the map to open the district.', originalPdf:'Original PDF',
    entriesWord:{one:'entry',few:'entries',many:'entries'}, peopleWord:{one:'person',few:'people',many:'people'},
    wordsWord:{one:'word',few:'words',many:'words'}
  }
};

const entryTranslations = {
  'dprn-project': {title:'Beginning of the DPRN project', summary:'The idea of a fictional republic appears. Sixteen years remain until the proclamation of the state.'},
  'laura-abduction': {title:'Abduction of Laura', summary:'According to the author’s compendium, Laura was abducted one year before the HADES H-7 experiment.'},
  'hades-7': {title:'HADES H-7', summary:'Laura Margo Nikto is the sole survivor of twelve people in an experiment on neuroplasticity.'},
  'hades-8': {title:'HADES H-8', summary:'The HADES program creates the first ν-AI core. The full system develops during the following years.'},
  'unification-war': {title:'Unification War', summary:'The war begins in 2035. A year later, during the conflict, DPRN is founded.'},
  'nicco-implant': {title:'Nicco chip implantation', summary:'Nicco’s eye color changes gradually after implantation.'},
  'godzina-n': {title:'Hour N', summary:'The Democratic People Republic of Nickonia is proclaimed at midnight. The Unification War is already underway.'},
  'golden-era': {title:'DPRN Golden Age', summary:'The period of the state’s greatest power lasts from the end of the war until the destruction of ν-AI.'},
  'laura-rebellion': {title:'Laura’s Rebellion', summary:'For three months Laura leads the Federal Republic of Nickonia. The rebellion ends with the siege of Larengrad and Laura’s capture.'},
  'laura-case': {title:'Laura’s confidential case', summary:'The July judgment refers to this date in the description of the confidential case.'},
  'laura-decree': {title:'Laura’s judgment', summary:'The court sentences Laura Margo Nikto, former K5-3, to death. The document bears the reference § a. I P 1/41.'},
  'thanatos': {title:'Thanatos', summary:'On the PK5’s orders, ν-AI is permanently destroyed in Alpha Base. The procedure lasts 4 hours and 24 minutes.'},
  'alpha-seal': {title:'Closure of Alpha Base', summary:'After Thanatos, levels −9 through −12 of the complex are isolated and sealed in concrete.'}
};

export function getLang() {
  const saved = localStorage.getItem('dprn-language');
  return saved === 'en' ? 'en' : 'pl';
}

export function setLang(lang) {
  const next = lang === 'en' ? 'en' : 'pl';
  localStorage.setItem('dprn-language', next);
  document.documentElement.lang = next;
  document.dispatchEvent(new CustomEvent('dprn:language', {detail:next}));
}

export function t(key) {
  return translations[getLang()][key] ?? translations.pl[key] ?? key;
}

export function entryText(r) {
  if(getLang() !== 'en') return r;
  const tr = entryTranslations[r.id];
  return tr ? {...r, ...tr} : r;
}

export function viewName(key) {
  const names = {
    timeline:['Timeline','Calendar'], people:['K5 Council','Council of Five'], places:['Places','Places'],
    technology:['Technology','Technology'], state:['State','State and society'], districts:['Districts','District atlas'],
    language:['Nickonian','Nickonian dictionary'], all:['Index','Entry index'], archive:['Archive','Version 1.0 archive']
  };
  if(getLang() === 'pl') return null;
  return names[key];
}

export function viewData(key) {
  if(getLang() === 'pl') return null;
  const data = {
    timeline:['Timeline','Calendar','2020–2110'],
    people:['K5 Council','Council of Five','Composition of the K5 Council before and after the 2041 succession'],
    places:['Places','Places','Capital, landmarks and places of remembrance'],
    technology:['Technology','Technology','Networks, interfaces and infrastructure'],
    state:['State','State and society','Constitution, institutions, symbols and currency'],
    districts:['Districts','District atlas','Design from the end of 2040 · 5 regions'],
    language:['Nickonian','Nickonian dictionary','Nickonian 0.4.0 · state after round 101'],
    all:['Index','Entry index','All areas of the explorer'],
    archive:['Archive','Version 1.0 archive','Earlier variants and unconfirmed threads']
  };
  return data[key];
}

export function typeName(key) {
  if(getLang() === 'pl') return null;
  return {event:'Event',person:'Person',place:'Place',technology:'Technology',state:'State',district:'District',word:'Word'}[key];
}

export function statusName(key) {
  if(getLang() === 'pl') return null;
  return {LOCKED:'Binding determination',CANON:'Accepted fact',REPORTED:'Source report',OPEN:'Open issue',DRAFT:'Proposal',KORPUS:'Corpus-attested form',SUPERSEDED:'Superseded record'}[key];
}

export function applyStaticTranslations() {
  const lang = getLang();
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const value = t(el.dataset.i18n);
    el.textContent = value;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));
  document.querySelectorAll('[data-i18n-aria]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.i18nAria)));
  document.querySelectorAll('[data-i18n-content]').forEach(el=>el.setAttribute('content',t(el.dataset.i18nContent)));
  document.querySelectorAll('[data-language]').forEach(el=>{
    const active = el.dataset.language === lang;
    el.classList.toggle('active',active);
    el.setAttribute('aria-pressed',String(active));
  });
}
