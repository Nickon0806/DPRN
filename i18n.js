import { examples } from './lexicon.js';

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
    ,sections:'Działy',recordDetails:'Szczegóły wpisu',mapTitle:'Mapa dystryktów',
    mapCaption:'Projekt granic z końca 2040 roku',cityCaption:'Oficjalna panorama Nickonpolu',
    cityAlt:'Nocna panorama Nickonpolu z ν Tower w centrum i halą kongresową po lewej stronie.',
    flagTitle:'Flaga DPRN',flagCaption:'Wariant z geometrycznym godłem',verdictTitle:'Wyrok Laury',
    epitaph:'Inskrypcja nagrobna',districtList:'Wykaz dystryktów',unavailable:'niedostępne publicznie',
    statusTitle:'Źródła i statusy',zoom:'Powiększ',stampDate:'23 grudnia 2026'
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
    ,sections:'Sections',recordDetails:'Entry details',mapTitle:'District Map',
    mapCaption:'District boundary proposal from late 2040',cityCaption:'Official panorama of Nickonpol',
    cityAlt:'Nighttime panorama of Nickonpol, with ν Tower in the center and the congress hall on the left.',
    flagTitle:'DPRN Flag',flagCaption:'Variant with geometric coat of arms',verdictTitle:'Laura’s Judgment',
    epitaph:'Grave inscription',districtList:'District list',unavailable:'not publicly available',
    statusTitle:'Sources and statuses',zoom:'Zoom in',stampDate:'December 23, 2026'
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
  ,'manual-era': {title:'Six Years of Collapse', summary:'After the loss of ν-AI, coordination, infrastructure maintenance, and administrative effectiveness deteriorate.'}
  ,'war-un': {title:'War with the New UN', summary:'The author’s compendium dates the war with the new UN to July 2054, the final stage of DPRN’s collapse.'}
  ,'collapse': {title:'Surrender of DPRN', summary:'Six years after Thanatos, the state surrenders. PK5 is brain-dead. The other four K5 members are arrested.'}
  ,'sin-era': {title:'The SIN Era', summary:'Reconstruction and decentralization begin after the fall of DPRN. Legacy systems are gradually decommissioned.'}
  ,'k5-trial': {title:'Start of the K5 Trial', summary:'Dom Azely, Peter Bent, Paulin Voisik, and Mirella Jeanne Mons stand trial.'}
  ,'k5-verdict': {title:'K5 Trial Verdicts', summary:'The court sentences the four remaining members of the Council of Five to death.'}
  ,'k5-executions': {title:'Execution of the K5 Verdicts', summary:'The sentences of Dom Azely, Peter Bent, Paulin Voisik, and Mirella Jeanne Mons are carried out.'}
  ,'gamma-deletion': {title:'Deletion of Laura.aMind', summary:'Laura’s digital instance is permanently deleted in Gamma-9. It is not granted legal personhood.'}
  ,'sin-end': {title:'Disconnection Decree', summary:'The decree formally ends the SIN era and disconnects the world from the last inherited DPRN structures.'}
  ,'amind-final': {title:'The Last .amind Files', summary:'The last known .amind files are deleted. Laura’s Gamma-9 instance had already disappeared in 2055.'}
  ,'nicco': {subtitle:'K5-1 · PK5', role:'PK5', summary:'The architect of the DPRN system, creator of ν-AI, and chief operator. He made the decision to initiate Thanatos.'}
  ,'dom': {subtitle:'K5-2 · Politics and organization', role:'Politics and organization', summary:'Nicco’s childhood friend. On the Council, he was responsible for political and organizational affairs.'}
  ,'laura': {subtitle:'K5-3 · FRN leader', role:'FRN leader', summary:'The sole survivor of HADES H-7. As K5-3, she led a three-month rebellion against DPRN.'}
  ,'peter': {subtitle:'K5-4 · Military', role:'Military', summary:'Council member responsible for the military. He retained the K5-4 position after Laura’s rebellion.'}
  ,'paulin': {subtitle:'K5-5, later K5-3 · Administration', role:'Administration', summary:'Responsible for administration. In 2041, she moved from K5-5 to Laura’s position as K5-3.'}
  ,'mirella': {subtitle:'K5-5 · From the 2041 succession', role:'From the 2041 succession', summary:'She took K5-5 after Paulin moved into Laura’s position. She remained on the Council until DPRN surrendered.'}
  ,'nickonpol': {subtitle:'DPRN capital', summary:'The capital’s center retained Katowice’s basic street layout. Tarnowskie Góry became one of its districts.'}
  ,'alpha-base': {subtitle:'Near Tarnowskie Góry', summary:'An underground complex housing the ν-AI core. It included level 0, twelve underground levels, and a separate −10A section.'}
  ,'nu-tower': {subtitle:'K5 headquarters in Nickonpol', summary:'The Council of Five met here until the final months of DPRN. The building became a museum after the surrender.'}
  ,'gamma-9': {subtitle:'Praszka · isolated environment', summary:'Laura’s digital instance operated in this environment from 2041 to 2055.'}
  ,'larengrad': {subtitle:'Former Madrid · FRN capital', summary:'The capital of four rebel districts. The siege of the city and Laura’s capture ended the 2041 rebellion.'}
  ,'cemetery': {subtitle:'Memorial site', summary:'The graves of the five original members bear English inscriptions. Mirella’s grave has no inscription.'}
  ,'nch': {subtitle:'NCH · former Spodek', summary:'The former Spodek arena in Katowice was converted into a congress hall in central Nickonpol.'}
  ,'nu-ai': {subtitle:'SYS-νAI-001 · Alpha Base', summary:'A hybrid of biological, digital, and quantum systems. It analyzed data, supported administration, and coordinated DPRN infrastructure.'}
  ,'nu-net': {subtitle:'Central control and communications network', summary:'Connected state systems with the K5 and the administration. It had separate civilian and military layers.'}
  ,'p-net': {subtitle:'Civilian network', summary:'A chip can report an anomaly to ν-AI. After evaluating the signal, the system sends responders the information needed to provide assistance.'}
  ,'m-net': {subtitle:'Military network', summary:'The military layer of νNet. It handled military communications and coordination.'}
  ,'ssn': {subtitle:'Artificial Neural Network', summary:'The biological interface between the chip and the body. It operated independently of ν-AI and remained functional after Thanatos.'}
  ,'hades': {subtitle:'Research program', summary:'H-7 focused on neuroplasticity. A year later, H-8 led to the creation of the first ν-AI core.'}
  ,'amind': {subtitle:'Gamma-9 · 2041–2055', summary:'A digital representation of Laura’s personality, hosted in an isolated environment in Praszka.'}
  ,'thanatos-protocol': {subtitle:'PROC-THANATOS-001', summary:'An irreversible procedure to destroy ν-AI, authorized solely by PK5.'}
  ,'vctl': {subtitle:'Administrative environment', summary:'Operators managed DPRN systems using natural-language commands. PK5 could also issue commands mentally.'}
  ,'masks': {subtitle:'K5, MP, and military', summary:'K5 members wore white masks. The MP gendarmerie wore black, while military mask colors varied by unit.'}
  ,'sin': {subtitle:'DPRN system legacy · 2054–2100', summary:'After the surrender, some technology survived in a decentralized world. Disconnecting the infrastructure took decades.'}
  ,'fsd': {subtitle:'Road transport', summary:'Vehicles automatically formed an emergency corridor. The system could also take over driving in dangerous situations.'}
  ,'vctl-draft': {subtitle:'Rules proposal · 23 December 2026', summary:'In the proposal, an operator can distinguish message delivery from confirmation that the recipient carried out the command.'}
  ,'dprn': {subtitle:'Democratic People Republic of Nickonia', summary:'A totalitarian technocratic state with its capital in Nickonpol. It existed from 27 July 2036 to 10 October 2054.'}
  ,'k5-transfer': {title:'Council of Five', subtitle:'Succession in 2041', summary:'K5 members had formally equal votes. In practice, PK5 had the greatest influence over the state.'}
  ,'frn': {subtitle:'Federal Republic of Nickonia', summary:'A separatist state led by Laura Nikto, comprising four districts with its capital in Larengrad.'}
  ,'territory': {subtitle:'Five regions · central state outside numbering', title:'47 Districts', summary:'DPRN ruled 47 dependent territories. Nickonpol was the central state’s capital and had its own residential sectors.'}
  ,'travel': {subtitle:'Central state and districts', title:'Travel and Documents', summary:'According to the compendium, an identity card is sufficient within one region. Travel between regions also requires a passport; entry into DPRN proper additionally requires a visa.'}
  ,'nir': {subtitle:'₦ · DPRN currency', title:'Nir', summary:'Most payments in DPRN were digital. The financial system was connected to νNet.'}
  ,'100-nir': {subtitle:'Design concept', title:'100 Nir Banknote', summary:'Project materials describe a 100 Nir banknote design. No approved design or issue date is known.'}
  ,'flag': {subtitle:'DPRN colors and symbols', title:'Flag and Coat of Arms', summary:'The flag has three horizontal stripes: dark gray at the top, gold in the middle, and dark red at the bottom.'}
  ,'ministries': {subtitle:'Ministry of National Security', title:'KPSN and APSN', summary:'The KPSN central intelligence agency was headquartered in Nickonpol. APSN structures operating in the districts reported to it.'}
  ,'mp': {subtitle:'Militarel Policia', summary:'DPRN military police. Its officers wore black masks.'}
  ,'nho': {subtitle:'Nickonian Health Organization', summary:'The institution overseeing healthcare in DPRN.'}
  ,'education': {subtitle:'Schools in DPRN', summary:'Curricula placed the greatest emphasis on mathematics, computer science, engineering, and the natural sciences.'}
  ,'alarms': {subtitle:'Sirens after the Unification War', summary:'The sirens last sounded on the morning of the surrender, 10 October 2054.'}
  ,'nickonian': {subtitle:'Nickonian · standards 0.3.0 and workshop 0.4.0', title:'Nickonian Language', summary:'A language with Germanic and Romance influences, written in the Latin alphabet without diacritics. DPRN’s motto is “Unificcacion sei destina”.'}
  ,'prewar-crisis': {title:'Prewar Crisis', summary:'The first version of the explorer records a crisis in 2035.'}
  ,'k5-marriage': {title:'Nicco and Paulin’s Wedding', summary:'An earlier chronology places Nicco and Paulin’s marriage in 2043.'}
  ,'maximus': {summary:'An earlier version describes an unsuccessful attempt to restart the system.'}
  ,'civil-war': {title:'Civil War', summary:'Older notes record a civil war in 2049, during the period of manual operation.'}
  ,'laura-recovery': {title:'Recovery of Laura’s Body', summary:'An earlier variant places the recovery of Laura’s body from cryostasis in the second half of 2049.'}
  ,'nicco-chip-removal': {title:'Removal of PK5’s Chip', summary:'In an older version, Nicco survived the surrender and had his chip removed in 2060.'}
  ,'lubliniec': {title:'WSN Lubliniec', summary:'This location comes from an alternate account of PK5’s fate after the surrender.'}
  ,'laura-death': {title:'Laura’s Late Death', summary:'An older variant linked the year 2094 to Laura’s biological death.'}
  ,'zone-lifted': {title:'Lifting of the Exclusion Zone', summary:'An earlier version of the explorer mentions the zone opening in 2105.'}
};

const entryDetailTranslations = {
  'dprn-project': {facts:['This date comes from the project’s history. In the story, DPRN exists from 2036 to 2054.']},
  'laura-abduction': {facts:['The main chronology gives separate dates for Laura’s abduction and her participation in the experiment.']},
  'hades-7': {facts:['Laura developed extreme neuroplasticity. A year later, the same program produced the first ν-AI core.'],open:'The effect of H-7 on Laura’s decision to rebel has not been established.'},
  'hades-8': {facts:['The core is designated SYS-νAI-001. Over time, ν-AI takes over coordination of many state institutions.']},
  'unification-war': {facts:['The Nickonian name of the war is “Bella pro unificcacion de Terra”.','DPRN’s victory in 2040 begins the Golden Age.'],revision:'In the first version of the explorer, the war began at the same time as Hour N in 2036. RC1 separates these events.'},
  'nicco-implant': {facts:['Nicco’s eyes are hazel-gold in 2037 and become gold around 2040.'],open:'The biological mechanism behind this change has not been established.'},
  'godzina-n': {facts:['Nickonpol became the new state’s capital. The Council of Five held supreme power, with PK5 effectively having the deciding voice.','The war continued until 2040.']},
  'golden-era': {facts:['The FRN rebellion also took place during this period, in 2041. Volume VII describes early 2048 as the height of DPRN’s power.']},
  'laura-rebellion': {facts:['The FRN comprised four districts. Its capital was Larengrad, formerly Madrid.','DPRN did not intervene directly during the first week. On the eighth day, it disconnected the rebel soldiers from M-Net and began its intervention.','After Laura was removed, Paulin took her K5-3 seat. Mirella joined the Council. Laura.aMind was created that year.'],open:'The exact date of the FRN proclamation and the list of its four districts remain open questions. In the judgment, 11 April is the date of a confidential case.',revision:'The earlier period from 10 October 2040 to June 2041 was replaced by the determination that the rebellion lasted three months in 2041.'},
  'laura-case': {facts:['The document preserves the wording “konfidential kaussa kom des 11.04.2041 j.”.'],open:'This reference does not establish the date the rebellion began.'},
  'laura-decree': {facts:['The judges were Nicco A.J. Nhiccaun and Domen F. Azely. Both signed the judgment by hand.','The document names “Targo de patrio”, “Koup de patrio”, and “Execcution de revolutio”. The case’s confidentiality is why no reasoning was included.','Laura was to remain in prison until the sentence was carried out.'],open:'The document does not state when the sentence was carried out. The judgment date does not establish the date of Laura’s biological death.'},
  'thanatos': {facts:['No functioning copy of ν-AI remained after the core was destroyed. Networks switched to manual operation, while SSN remained functional.','The sirens were silent on the day the procedure began. The lowest levels of Alpha Base were isolated in November.'],open:'Sources confirm PK5’s decision. The direct reason for it remains unknown.'},
  'alpha-seal': {facts:['This part of the base housed the control room, biological section, reactor, and quantum core. Part of the facility remained sealed during the SIN era.']},
  'manual-era': {facts:['Networks and administration continued in manual mode. Toward the end of DPRN, districts were operating independently.','External intervention in 2054 ended the internal collapse.'],open:'An older explorer places a civil war in 2049. The RC1 chronology does not identify a separate event by that name; the thread remains archived.'},
  'war-un': {facts:['The earlier fighting and the later, largely unopposed takeover of ν Tower refer to different stages of the conflict.']},
  'collapse': {facts:['The sirens sounded for the last time that morning. International forces took ν Tower with little resistance.','Dom, Peter, Paulin, and Mirella were arrested. Nicco did not take part in the surrender and was not put on trial.'],revision:'Older Volume VIII listed three people as arrested. Corrections C04 and C05 include Mirella as K5-5.'},
  'sin-era': {facts:['Medical, energy, and communications systems survived. No successor to ν-AI of comparable scale was created.','The fate of Laura.aMind prompted a years-long debate over digital consciousness rights.']},
  'k5-trial': {facts:['Sixty-nine days passed between the start of the trial and the executions.'],revision:'Volumes I and VIII place the trial’s start in 2055. The RC1 chronology sets it on 10 November 2054; the verdicts were issued in January 2055.'},
  'k5-verdict': {open:'The month in which the verdicts were issued is known. Their execution date does not establish the exact day of sentencing.'},
  'k5-executions': {facts:['Mirella served as K5-5 from the 2041 succession until the surrender. Of all six members, hers is the only grave without an inscription.']},
  'gamma-deletion': {facts:['The facility in Praszka was secured after the instance was deleted. Debate about digital personhood continued throughout the SIN era.'],revision:'2055 and 2110 refer to different events: the first is Laura’s instance; the second is the last known files of this type.'},
  'sin-end': {facts:['Some traces of digital-consciousness technology survived for another decade.']},
  'amind-final': {facts:['Volume IX links this date to the end of the HADES program’s technological legacy.']},
  'nicco': {facts:['Dom was his childhood friend. His conflict with Laura over the limits of control became a central story arc.','Nicco received a chip in 2035. His eyes had turned gold by around 2040.','PK5 was declared brain-dead on the day of the surrender. His body was displayed in ν Tower before burial.'],revision:'The variant in which the chip was removed in 2060 conflicts with the RC1 chronology.'},
  'dom': {facts:['The judgment in Laura’s case names him as Domen F. Azely, K5-2. He served on the panel with PK5.','He remained loyal to Nicco until DPRN fell. After the surrender, he stood trial with the other three serving K5 members.'],open:'The difference between the names Dominik and Domen concerns the period before DPRN. The official spelling in the judgment is unambiguous.'},
  'laura': {facts:['She had dark brown hair and hazel-gold-green eyes. Her conflict with Nicco centered on control and independence.','She was captured after the siege of Larengrad. The 25 July judgment identifies her as former K5-3.','Records date her biological death to 2041. Her digital instance, Laura.aMind, remained in Gamma-9 until 2055.'],open:'The exact date and circumstances of Laura’s biological death remain unknown.'},
  'peter': {facts:['Volume II describes him as an effective executor of orders.','After the surrender, he was arrested and tried with Dom, Paulin, and Mirella.']},
  'paulin': {facts:['She was devoted to Nicco. After the rebellion, she continued to show empathy toward Laura.','According to the compendium, she may have been able to contact Laura in Gamma-9. PK5 held the environment’s highest-level access.'],open:'Laura’s judgment does not state the day Paulin took office.'},
  'mirella': {facts:['She was arrested on 10 October 2054 and tried with Dom, Peter, and Paulin.','Her grave is the only K5 grave without an inscription.'],open:'The exact date of Mirella’s appointment, her responsibilities, and a full biography have not been established.',revision:'An earlier version of the explorer left the K5-5 seat vacant. Determination C04 confirms Mirella’s appointment.'},
  'nickonpol': {facts:['The former Spodek arena became Nickonpol Congress Hall. II LO im. S. Staszica continued operating in Tarnowskie Góry.','The city’s residential sectors had their own subdivisions. All 47 districts were subordinate to the central state.','The city survived DPRN’s fall, and ν Tower became a museum.']},
  'alpha-base': {facts:['The control room was on level −9, biological clusters in section −10A, the fusion reactor on −11, and the quantum core on −12.','The compendium gives the Magnel Potenccio stellarator’s thermal output as approximately 500 MW.','Levels −9 through −12 were isolated and sealed in concrete in November 2048.'],open:'The energy and cooling balance is incomplete.'},
  'nu-tower': {facts:['The design specifies a height of 930 m. PK5’s body was displayed in the tower before burial.'],open:'The compendium lists 470 floors, averaging about 1.98 m per floor gross. A cross-section distinguishing occupied floors from technical levels is unavailable.'},
  'gamma-9': {facts:['Laura.aMind occupied 45 TB of the 100 PB allocated to the instance. Using decimal units, that is 0.045% of its allocated capacity.','After the instance was deleted, the facility was secured and most infrastructure was shut down.']},
  'larengrad': {open:'The atlas proposal describes the boundaries of district 0-1. The exact list of the other FRN districts requires confirmation.'},
  'cemetery': {facts:['Nicco · “Creator and Destroyer”','Dom · “Faithful until the end”','Laura · “Rebel and Victim”','Peter · “Soldier without power”','Paulin · “Will of another”'],open:'Nicco’s burial date is unknown.'},
  'prewar-crisis': {open:'There is no description that places the crisis on the timeline as a separate event alongside the start of the war.'},
  'k5-marriage': {open:'This thread appears in earlier determinations. Its place in the RC1 chronology and Paulin’s later surname are not confirmed by the current K5 records.'},
  'maximus': {open:'The RC1 chronology confirms ν-AI’s permanent destruction. It does not date a separate attempt to restore the system.'},
  'civil-war': {open:'RC1 describes a six-year collapse. The dates, parties, and course of a separate conflict remain unconfirmed.'},
  'laura-recovery': {revision:'The first explorer’s account of Laura’s body belongs to a variant with a later death date. In RC1, Laura dies biologically in 2041.'},
  'nicco-chip-removal': {revision:'According to RC1, PK5 was declared brain-dead on 10 October 2054.'},
  'lubliniec': {revision:'This version assumes Nicco was alive in 2060. RC1 places the end of his biography in 2054.'},
  'laura-death': {revision:'In the current chronology, Laura died biologically in 2041, while her digital instance existed until 2055.'},
  'zone-lifted': {open:'Current sources do not confirm the date or boundaries of the exclusion zone.'},
  'nu-ai': {facts:['The first core was created in 2033. The full system supported economic planning and logistics. Formal authority remained with the K5.','The compendium lists 1,472 biological clusters and 10,000 quantum cabinets. Both figures have REPORTED status.','Thanatos permanently destroyed ν-AI on 10 October 2048.'],open:'How should the performance of the different parts of the hybrid system be compared?',revision:'The figure of 300 yottaFLOPS comes from state propaganda. Sources also give an order of magnitude in zettaFLOPS, but no verified measurement is available.'},
  'nu-net': {facts:['After ν-AI was destroyed, the networks operated manually. Their effectiveness declined gradually.'],revision:'The spelling vNet in older materials is a searchable variant of νNet. RC1 distinguishes three networks.'},
  'p-net': {facts:['The mechanism can call emergency services when someone loses consciousness alone. The information transfer takes less than a second; responder travel time is separate.','Trust evaluations and citizen profiles are separate system functions.'],open:'The full scope of data collection and the criteria for evaluating anomalies have not been established.'},
  'm-net': {facts:['On the eighth day of the FRN rebellion, DPRN disconnected the rebel soldiers from M-Net. After Thanatos, the network switched to manual operation.']},
  'ssn': {facts:['The English expansion of the abbreviation is “Second Nervous System”.'],revision:'The earlier phrase “Artificial Neural Network” was replaced by “Artificial Neural Mesh”.'},
  'hades': {facts:['Laura’s story and the development of the state coordination system share their origins in the HADES program.']},
  'amind': {facts:['The data occupied 45 TB, out of 100 PB available to the instance.','In the story, Laura.aMind retains personhood. After DPRN’s fall, it was denied legal person status. The instance was permanently deleted in 2055.']},
  'thanatos-protocol': {facts:['The procedure took 4 hours and 24 minutes on 10 October 2048. Afterward, network coordination switched to manual operation.']},
  'vctl': {facts:['Other operators primarily used text and voice. Their permissions depended on their connection to the system.','Laura retained access to νNet and νCTL through the end of her interrogation. PK5 could revoke it unilaterally.'],open:'The exact time when Laura’s permissions were formally revoked has not been established.'},
  'masks': {facts:['Ordinary civilians did not wear these masks. A K5 member removing their mask was associated with disconnecting the operator from νNet.'],open:'Gray KPSN masks appear in the compendium, but their color remains REPORTED information.'},
  'sin': {facts:['Medicine, energy, and communications continued to use legacy systems. The Disconnection Decree ended the era on 1 January 2100.'],open:'Sources describe the SIN era but do not provide a complete architecture for a single network by that name.'},
  'fsd': {facts:['Manual driving remained legal.']},
  'vctl-draft': {facts:['The proposal’s example is Nicco asking to move a meeting to eleven. Only the calendar entry changing confirms the new time.','HIST follows established history, while SIM allows alternate scenarios to be tested. A simulation result remains within that session.']},
  'dprn': {facts:['At its height, DPRN and its 47 dependent districts controlled most of the inhabited world. The estimate of 10 billion residents applies to this entire area.','The K5 held power. ν-AI supported administration and the planned economy. Limited private activity also existed.','The state collapsed for internal reasons. External intervention brought that process to an end.']},
  'k5-transfer': {facts:['After Laura’s rebellion, Paulin took K5-3 and Mirella joined the Council as K5-5. Nicco, Dom, and Peter kept their positions.'],open:'Sources establish the order of changes but do not give the exact appointment dates.'},
  'frn': {facts:['Larenia is a name used in documentation for the rebellion or the FRN.','The flag retained the DPRN design, with a laurel in place of the emblem. Rebellion participants wore blue armbands.'],open:'The proposed borders include Larengrad, Paris, Rome, and Amsterdam. This remains a proposal.'},
  'territory': {facts:['The first digit of a code identifies its region: Europe 0, North America 1, South America 2, Asia and Oceania 3, and Africa 4.','The proposal retains 23 specified cities and assigns the United States and Mexico to 1-1. Dallas and the other 23 codes remain proposals.'],open:'District borders, their detailed legal status, and the final code design require approval.'},
  'travel': {facts:['The visa requirement applies to entry into the central state. Identity cards contain an electronic layer.'],open:'Visa exemptions, including a patient’s caregiver entering during medical transport, have not been established.'},
  'nir': {facts:['According to the compendium, before the state fell, 1 ₦ was worth approximately €1.25. This is a reported figure.'],open:'The date of this exchange rate and the method used to set it are unknown.'},
  '100-nir': {open:'Which elements of the design were ultimately adopted?',revision:'The date 2037 in the image description refers to Nicco’s portrait.'},
  'flag': {facts:['The white mark on the gold stripe combines a geometric ν with a five-pointed star. The star also symbolizes the Council of Five.','This motif appears in the heading and red seal of the current judgment copy.'],revision:'The RC1 description of the emblem refers to an earlier judgment copy. The image here comes from the current project files.'},
  'ministries': {facts:['APSN stands for “Agencia de patrial seccuritat de Nickonia”. Local commanders led its district units.'],open:'The full form of KPSN requires confirmation.'},
  'mp': {facts:['A separate service carried out civilian police duties.']},
  'nho': {facts:['Priorities included preventive care, regenerative medicine, implantology, and neurotechnology.','In emergencies, the P-Net system could automatically call an ambulance.']},
  'education': {facts:['History and philosophy were taught according to the state narrative. II LO im. S. Staszica continued operating in Tarnowskie Góry.']},
  'alarms': {facts:['The sirens were silent when Thanatos was initiated in 2048.']},
  'nickonian': {facts:['The digraph cc is pronounced /k/, j as the English letter j, and au approximately like o.','Adjectives end in -al or -el. The language has no articles. The usual past-tense marker is -te, while the past form of sei is san.','After the state fell, Nickonian nearly disappeared from everyday use. Official texts and the anthem survived.'],open:'It has not been established when, or whether, the language met the strict definition of an extinct language.'}
};

const districtTranslations = {
  'd-0-1':['Larengrad (Madrid)','Europe','Spain, Portugal, Andorra, and Gibraltar, including the Balearic and Canary Islands, the Azores, Madeira, Ceuta, and Melilla.'],
  'd-0-2':['Paris','Europe','Metropolitan France, Corsica, and Monaco. The Pyrenees separate it from 0-1; the Alps separate it from 0-4 and 0-7.'],
  'd-0-3':['Berlin','Europe','Germany within its former national borders.'],
  'd-0-4':['Rome','Europe','Italy, Sicily, Sardinia, San Marino, Vatican City, and Malta.'],
  'd-0-5':['London','Europe','The United Kingdom, Ireland, the Isle of Man, and the Channel Islands.'],
  'd-0-6':['Amsterdam','Europe','The European Netherlands, Belgium, and Luxembourg.'],
  'd-0-7':['Vienna','Europe','Austria, Switzerland, Liechtenstein, and Slovenia.'],
  'd-0-8':['Prague','Europe','Czechia and Slovakia. The northern border follows the former border with Poland.'],
  'd-0-9':['Warsaw','Europe','The Polish provinces of West Pomeranian, Pomeranian, Kuyavian-Pomeranian, Warmian-Masurian, Masovian, Podlaskie, and Lublin, as well as Lithuania, Latvia, and Estonia.'],
  'd-0-10':['Budapest','Europe','Hungary, Romania, Croatia, Bosnia and Herzegovina, and Serbia excluding Kosovo.'],
  'd-0-11':['Stockholm','Europe','Denmark excluding Greenland, Norway, Sweden, Finland, and Iceland, together with the Faroe Islands and Svalbard.'],
  'd-0-12':['Kyiv','Europe','Ukraine within its 1991 borders, Moldova, and Belarus.'],
  'd-0-13':['Moscow','Europe','Russia’s Central, Northwestern, Volga, Southern, and North Caucasian federal districts, excluding territory assigned to 0-12. Includes Kaliningrad Oblast.'],
  'd-0-14':['Athens','Europe','Greece, Albania, Montenegro, Kosovo, North Macedonia, and Bulgaria. The border with 3-13 follows the Greek and Bulgarian borders with Turkey.'],
  'd-1-1':['Dallas','North America','The United States and Mexico, including Alaska and Hawaii. U.S. dependent territories follow the island rule.'],
  'd-1-2':['Toronto','North America','Canada, Greenland, and Saint Pierre and Miquelon.'],
  'd-1-3':['Panama','North America','Belize, Guatemala, Honduras, El Salvador, Nicaragua, Costa Rica, and Panama. The southern border lies where Panama meets Colombia.'],
  'd-1-4':['Havana','North America','The insular Caribbean, the Bahamas, Turks and Caicos, and Bermuda. Includes Puerto Rico and Caribbean dependencies. Offshore islands remain with their respective mainland states.'],
  'd-2-1':['Bogotá','South America','Colombia, Venezuela, Guyana, Suriname, and French Guiana.'],
  'd-2-2':['Lima','South America','Ecuador, including the Galápagos, Peru, and Bolivia.'],
  'd-2-3':['Manaus','South America','Brazil’s North and Northeast regions, following state borders.'],
  'd-2-4':['São Paulo','South America','The rest of Brazil: Center-West, Southeast, and South regions.'],
  'd-2-5':['Buenos Aires','South America','Argentina, Chile, Uruguay, Paraguay, and the Falkland Islands. The border with 2-2 follows the former Chilean and Argentine borders with Peru and Bolivia.'],
  'd-3-1':['Tokyo','Asia and Oceania','Japan, including the Ryukyu and Ogasawara island chains.'],
  'd-3-2':['Seoul','Asia and Oceania','Both Koreas and their islands. The northern borders follow the former borders with China and Russia.'],
  'd-3-3':['Beijing','Asia and Oceania','Mongolia and northern and western China: Beijing, Tianjin, Hebei, Shanxi, Inner Mongolia, Liaoning, Jilin, Heilongjiang, Shandong, Henan, Shaanxi, Gansu, Qinghai, Ningxia, Xinjiang, and Tibet.'],
  'd-3-4':['Shanghai','Asia and Oceania','The remaining mainland Chinese administrative divisions, Hainan, Hong Kong, Macao, and Taiwan. The border with 3-3 follows provincial-level boundaries.'],
  'd-3-5':['Singapore','Asia and Oceania','Singapore, Malaysia, and Brunei. On Borneo, the border with 3-17 follows Indonesia’s border.'],
  'd-3-6':['Sydney','Asia and Oceania','Australia, New Zealand, and the rest of Oceania, including Papua New Guinea, Melanesia, Micronesia, and Polynesia excluding Hawaii. The border on New Guinea follows Indonesia’s border.'],
  'd-3-7':['Mumbai','Asia and Oceania','The Indian states of Gujarat, Maharashtra, Goa, Madhya Pradesh, Chhattisgarh, Telangana, Andhra Pradesh, Karnataka, Kerala, and Tamil Nadu, plus Puducherry, Lakshadweep, Dadra and Nagar Haveli and Daman and Diu. Also Sri Lanka and the Maldives.'],
  'd-3-8':['Delhi','Asia and Oceania','Nepal and the rest of India after the areas assigned to 3-7 and 3-9. Includes Rajasthan, Delhi, and the Ganges Valley as far as Bihar.'],
  'd-3-9':['Dhaka','Asia and Oceania','Bangladesh, Bhutan, West Bengal, Odisha, Jharkhand, Sikkim, Assam, Arunachal Pradesh, Meghalaya, Nagaland, Manipur, Mizoram, Tripura, and the Andaman and Nicobar Islands.'],
  'd-3-10':['Karachi','Asia and Oceania','Pakistan and Afghanistan. In Kashmir, the provisional border follows the Line of Control.'],
  'd-3-11':['Tashkent','Asia and Oceania','Kazakhstan, Uzbekistan, Turkmenistan, Kyrgyzstan, and Tajikistan.'],
  'd-3-12':['Novosibirsk','Asia and Oceania','Russia’s Ural, Siberian, and Far Eastern federal districts. The border with 0-13 follows the western edge of the Ural Federal District.'],
  'd-3-13':['Istanbul','Asia and Oceania','All of Turkey, including Eastern Thrace, Cyprus, Georgia, Armenia, and Azerbaijan.'],
  'd-3-14':['Tehran','Asia and Oceania','Iran and Iraq. The western border partly follows the former Iraq–Syria border.'],
  'd-3-15':['Riyadh','Asia and Oceania','Saudi Arabia, Yemen, Oman, the UAE, Qatar, Bahrain, Kuwait, Jordan, Israel, the Palestinian territories, Lebanon, and Syria. Sinai belongs to 4-1.'],
  'd-3-16':['Bangkok','Asia and Oceania','Myanmar, Thailand, Laos, Cambodia, and Vietnam.'],
  'd-3-17':['Jakarta','Asia and Oceania','Indonesia, East Timor, and the Philippines. The land border in the east follows the division of New Guinea.'],
  'd-4-1':['Cairo','Africa','Egypt, including Sinai, Libya, and Sudan.'],
  'd-4-2':['Johannesburg','Africa','South Africa, Namibia, Botswana, Zimbabwe, Zambia, Malawi, Mozambique, Lesotho, Eswatini, Madagascar, Comoros, Mauritius, Seychelles, Mayotte, and Réunion.'],
  'd-4-3':['Lagos','Africa','Nigeria, Niger, Benin, Togo, Ghana, Burkina Faso, Mali, Senegal, Gambia, Guinea, Guinea-Bissau, Sierra Leone, Liberia, Côte d’Ivoire, and Cabo Verde.'],
  'd-4-4':['Nairobi','Africa','Kenya, Uganda, Tanzania, Rwanda, and Burundi. Includes all shores of Lake Victoria.'],
  'd-4-5':['Kinshasa','Africa','DR Congo, Republic of the Congo, Angola, Gabon, Cameroon, Equatorial Guinea, Central African Republic, Chad, and São Tomé and Príncipe.'],
  'd-4-6':['Casablanca','Africa','Morocco, Western Sahara, Mauritania, Algeria, and Tunisia. The Spanish enclaves remain with 0-1.'],
  'd-4-7':['Addis Ababa','Africa','Ethiopia, Eritrea, Djibouti, Somalia, and South Sudan.']
};

const sourceTranslations = {
  master:['Master Canon 2.0 RC1','Local copy of the RC1 reference compendium.'],
  encyclopedia:['DPRN Canon Encyclopedia','Index of events, people, places, and systems in the DPRN Universe.'],
  lore:['Lore Canon I–IX (abridged)','Public editorial abridgment; not a complete or verbatim transcription of the source document.'],
  verdict:['Sentence_DPRN.pdf','Original judgment dated 25 July 2041. Spelling, emblem, seal, and signatures are preserved.'],
  flag:['DPRN Flag','Graphic with a geometric emblem and five-pointed star.'],
  city:['Nickonpol Panorama','Official nighttime view of the DPRN capital. ν Tower is in the center, with Nickonpol Congress Hall on the left.'],
  atlas:['47-District Design','Provisional division as of the end of 2040. Borders require approval.'],
  map:['District Map','Map sheet with a close-up of Europe and a list of population centers.'],
  nick:['Nickonian 0.3.0','Local reconstruction of the standard; not a recovered copy of nickonian.md.'],
  lexicon:['Dictionary 0.4.0','3,747 entries as of round 230 (26 December 2026). Examples through round 101.'],
  grammar:['Grammar 0.4.0','Grammar rules are in the local reconstruction of the language standard.'],
  phonetics:['Phonetics 0.4.0','Phonetic information is in the local reconstruction of the language standard.'],
  corpus:['Corpus 0.4.0','Corpus samples and examples are in the local reconstruction of the language standard.'],
  universe:['DPRN Universe','The public explorer contains exported canon entries, not the full set of private materials.'],
  workshop:['ChatGPT Workshop','No public copy of the workshop materials is available in this repository.'],
  session:['νCTL 0.1','Local copy of the project for rules of operation and session management.'],
  previous:['Explorer 1.0','Archive of earlier records from 24 November 2026. Some are outdated; others remain unconfirmed.']
};

const regionsEn = ['Europe','North America','South America','Asia and Oceania','Africa'];
const wordGlosses = {
  accto:'act', accva:'water', aduk:'still', alio:'other; next', ambule:'walk', amiko:'friend',
  ante:'before (time)', anteheri:'the day before yesterday', apre:'open', at:'at (a specific time)',
  aterio:'court', aucco:'everything', aude:'hear', auscculte:'listen', aut:'or', avo:'grandparent',
  bei:'near; at someone’s place', bella:'war', biblioteka:'library', bive:'drink', bonel:'good',
  ccape:'understand', celo:'biological cell', centro:'center; spatial middle', cifra:'digit; numeral',
  ciklo:'cycle', citro:'lemon', dat:'that (introduces a statement)', datum:'date', dave:'give',
  de:'of', debilel:'weak; low in strength or intensity', debore:'must; require', deccrete:'rule; decree',
  deccreto:'decision; decree; ruling', dece:'should; be appropriate', dekem:'ten', democcratikel:'democratic',
  des:'day', destina:'destiny', di:'you', dicce:'say', dicco:'an utterance; act of saying something',
  diske:'learn; acquire knowledge or a skill', domal:'domestic', domo:'home; house', don:'until',
  dorme:'sleep', dormo:'sleeping', dube:'doubt', dum:'while', duo:'two', dur:'during; for the duration of',
  ede:'eat', edukacion:'education; process of learning', eje:'need', ekspekte:'wait for someone or something',
  eksplike:'explain', ekst:'outside; beyond', el:'he; she; it (neutral pronoun)', en:'and', eno:'against',
  entre:'between; among', errandel:'former; previous', esto:'this (nearby)', execcution:'execution',
  fabrika:'factory', fabrikal:'factory-related', fammilira:'meet; get acquainted', fammilo:'family',
  fenstra:'window', filio:'child; offspring', fine:'finish', fortel:'strong', fratro:'brother',
  fridel:'cold', fronte:'in front of; spatially before', governo:'government',
  grandel:'large; physically big', grat:'thanks', have:'have', heri:'yesterday', hodes:'today',
  hora:'hour', hortal:'garden-related', horto:'garden', idikteo:'judgment; edict', ilo:'that (far away)',
  in:'in', inkipe:'begin; start', ita:'yes', jam:'already', jar:'year', juve:'help',
  kalkule:'calculate', kalkulo:'calculation', kando:'when?', kapsa:'box', karcero:'prison',
  karto:'map; spatial representation', kattuor:'four', kaus:'because', kaussa:'matter; case; cause',
  ke:'to', ken:'with', kentum:'one hundred', ki:'which; relative-clause marker', kid:'what?',
  kinke:'five', kirklo:'circle', kis:'who?', klaude:'close; shut', klav:'key',
  klerel:'clear; distinct', kom:'from', kon:'with', kra:'tomorrow', kras:'tomorrow',
  leje:'read', lent:'slowly', mi:'I; me', nan:'not', nokta:'night', pano:'bread',
  precce:'please', redicce:'repeat; say again', sape:'know', skrivte:'wrote', skrive:'write',
  waer:'future-tense operator (will)', vene:'come', vide:'see', vie:'want', volumo:'volume',
  vulto:'face', wuld:'would (hypothetical)', ziper:'zipper',
  adde:'add (mathematics)', adres:'address', airo:'air', akidel:'sour (taste)',
  aksepte:'accept an offer, request, or decision', altito:'height', amarel:'bitter (taste)',
  ame:'love; feel affection for', angulo:'angle', apotek:'pharmacy', arbro:'tree',
  arealo:'area (geometry)', arive:'arrive; reach', armaro:'wardrobe', auro:'ear',
  auto:'car', balanco:'weighing scale', banka:'bank (institution)', benko:'bench',
  biciklo:'bicycle', bileto:'ticket', brako:'arm', buko:'mouth', buso:'bus',
  butiko:'shop', centimetro:'centimeter', cinglo:'belt', civar:'citizen',
  decimalel:'decimal', degre:'degree (unit)', dekstel:'right-hand side', dento:'tooth',
  desembarke:'get out of a vehicle', desklave:'unlock with a key', desordene:'disorder; disrupt an existing order',
  desveste:'take off clothing', diametro:'diameter', didaktar:'teacher; instructor',
  didakte:'teach; impart a skill', diferenco:'difference (subtraction result)', difine:'define',
  dimensio:'size; clothing size', direkcion:'direction', diskar:'learner; student',
  diskiplino:'academic subject; discipline', distanco:'distance', div:'divided by (operator)',
  divide:'divide (mathematics)', dole:'hurt; ache', doloro:'pain', dormon:'bedroom',
  dorso:'back', dulkel:'sweet (taste)', edifiko:'building', eduke:'educate; develop knowledge and skills',
  egalel:'equal (in value)', eksamen:'exam', eksamine:'examine; assess (including medically)',
  eksemplo:'example', eksercite:'practice a skill', ekvacion:'equation', embarke:'board a vehicle',
  energio:'energy', eroro:'error', evapore:'evaporate', fatigel:'tired', faze:'do; perform; make',
  febro:'fever', fide:'trust a person', fido:'trust', figura:'geometric figure', fingro:'finger',
  flanko:'side; flank', floro:'flower', flue:'flow (liquid or gas)', fluvo:'river',
  foi:'times (multiplication operator)', folde:'fold fabric or paper', formula:'mathematical formula',
  frakcion:'fraction', frukto:'fruit', funde:'melt', ganto:'glove', gaso:'gas (state of matter)',
  gaude:'feel joy', gaudo:'joy', gel:'frost; below-freezing temperature', gele:'freeze',
  geno:'knee', geometrio:'geometry', glacio:'ice',
  governal:'governmental',
  grado:'school grade', gramo:'gram', gratel:'grateful', habite:'live; reside',
  halte:'stop while moving', halton:'designated stop', herbo:'grass; vegetation',
  hinntate:'verb; probably accuse', hinntatel:'accused', idiomo:'language (communication system)',
  integro:'integer', ira:'anger', irel:'angry; upset with someone', jentaklo:'breakfast',
  kade:'fall', kalkulabel:'calculable', kalmel:'calm; composed', kalmo:'emotional calm',
  kalo:'heat (transferred energy)', kamisa:'shirt', kapelo:'hat', kapto:'head',
  karno:'meat', kaseo:'cheese', kena:'dinner', kesto:'storage chest',
  kibo:'food (category)', kilogramo:'kilogram', kilometro:'kilometer',
  klasa:'class (group of students)', klave:'lock with a key', klima:'climate',
  klinika:'clinic', klinikal:'clinical; related to a clinic', knopo:'button',
  koc:'blanket', kogne:'know; be acquainted with (not know a fact)',
  kokar:'cook (person)', koke:'cook; prepare food with heat', kokon:'kitchen; designated cooking area',
  koloral:'color-related', kolorel:'colorful', koloro:'color', komo:'how; in what way',
  komposa:'composition; arrangement', kompre:'buy', komunikacion:'communication; transmission of information',
  koncepto:'concept', kondense:'condense', konduktar:'driver; vehicle operator',
  kondukte:'drive a vehicle', konfidential:'confidential', konsente:'agree with a statement (not permit)',
  konsole:'comfort; provide emotional support', konstanta:'mathematical constant',
  konsulte:'consult someone for advice', konsulto:'consultation', konviccte:'sentence; convict',
  kordo:'heart (organ)', korpo:'body', korre:'run', korrekte:'correct an error',
  koste:'cost; have a price', koton:'cotton', koup:'coup d’état only',
  krede:'believe; think that', kristalo:'crystal', krucio:'road intersection',
  kure:'care for a sick person', kurtina:'window curtain', kurva:'curve',
  kusino:'pillow', kuto:'skin (body surface)', kvadratel:'square (geometric)',
  kvadrato:'square (geometric shape)', kwal:'which; what (from a set of options)',
  kwam:'than; as (second part of a comparison)', kwant:'how much; what quantity',
  kware:'why?', kwere:'ask; request information', kwociento:'quotient',
  laborar:'worker', labore:'work', laboron:'workplace', lago:'lake',
  lakto:'milk', lampa:'lamp', lana:'wool', lase:'let; let us',
  latito:'width', lavabel:'washable', lave:'wash a person or thing',
  lejabel:'readable', lejar:'reader', lejo:'reading', lekcion:'lesson',
  lekto:'bed', lentel:'slow', libro:'book', lice:'be allowed; may',
  lifto:'elevator', likvido:'liquid', lingva:'tongue (organ)', linia:'line',
  linkel:'left-hand side', litro:'liter', logio:'apartment; dwelling unit',
  loke:'speak; talk', longito:'length', lube:'like', luksal:'related to lighting',
  luksel:'bright; well-lit', lukso:'light', luna:'moon', maladel:'ill; sick',
  malado:'illness', malel:'bad', manke:'lack; be without something needed',
  mano:'hand', mantlo:'coat', masa:'mass (physics)', matino:'morning',
  matra:'mother', matraco:'mattress', matur:'early', maugre:'although; despite',
  medikamento:'medicine; medicinal preparation', mediko:'doctor', membro:'member; part',
  memore:'remember', mer:'more (comparative)', merkato:'market', mest:'most; -est',
  mete:'put; place something', metro:'meter', mezure:'measure', mikse:'mix ingredients',
  milimetro:'millimeter', mille:'one thousand', min:'less (comparative)', minst:'least',
  minto:'minute', minus:'minus (subtraction or negative sign)', mire:'be surprised; feel astonishment',
  miro:'astonishment', mist:'fog', mod:'-ly (adverb marker)', moks:'soon',
  moni:'money', monstre:'show; point something out', monta:'mountain', moren:'death',
  moto:'motion (physical phenomenon)', move:'move something', mult:'much; many',
  multiplike:'multiply', nama:'name', narre:'tell; narrate', naso:'nose',
  nauseo:'nausea', negativel:'negative (less than zero)', netel:'physically clean',
  nevo:'snow', notise:'note information', notlibro:'notebook', novel:'new',
  novem:'nine', nubla:'cloud', nul:'zero', numero:'number', nunk:'now',
  nurso:'nurse', ob:'if', ofico:'office; workplace; by extension, an agency or its staff member', oklo:'eye', okto:'eight',
  oleo:'cooking oil', om:'about; concerning (topic of speech or text)', onda:'wave',
  ordene:'put things in order', over:'above; over (not necessarily touching)', ovo:'egg',
  paciento:'patient', page:'pay (for something)', pajino:'page (of a text or book)',
  pakto:'peace', panon:'bakery', pantalon:'trousers', papir:'paper; sheet',
  pardone:'forgive someone', parko:'public park', parte:'depart; set off',
  parvel:'small (physical size)', pasajar:'passenger', patra:'father',
  patrio:'country; state', pause:'take a break', peco:'piece; distinct portion',
  pedar:'pedestrian', pedo:'foot', pektine:'comb', penitaro:'punishment',
  penna:'writing pen', pensilo:'pencil', per:'through; by means of',
  perde:'lose something', perimetro:'perimeter', perono:'railway platform',
  persono:'person', pese:'weigh (measure mass)', peso:'weight (gravitational force, not mass)',
  petro:'stone; rock fragment', pilo:'hair (single strand)', pinjar:'painter',
  pinje:'paint with a brush', pisko:'fish (animal or food)', piso:'floor; story of a building',
  placo:'town square', plane:'plan', plato:'plate', plenel:'full (container or space)',
  plore:'cry', plus:'plus (addition operator)', pluve:'rain', pluvo:'rainfall',
  pok:'little; few', poklo:'cup', pole:'polish a surface', pomo:'apple',
  ponto:'bridge', popularel:'popular; of the people', porta:'gate; door (in later drafts)',
  porte:'carry; transport something; wear clothing', positivel:'positive (greater than zero)', posto:'post office',
  pote:'be able to; can', prando:'lunch; midday meal', precco:'request; plea',
  prekoke:'cook in advance', prepare:'prepare; get ready', pro:'for; to',
  probe:'test; try out', procento:'percent', produkto:'product (multiplication result)',
  profundito:'depth', projekto:'project; planned work', promite:'promise',
  proporcio:'proportion; numerical ratio', pulse:'push something', punkto:'geometric point',
  rajo:'radius', rapidel:'fast; quick', rar:'rarely', rationelion:'justification',
  refuse:'refuse to accept or do something', regla:'rule; general principle',
  regrete:'regret', reisspublika:'republic', rektangulo:'rectangle',
  rektel:'straight (not curved)', rekupere:'recover; regain health', releje:'read again',
  relo:'rail; railway track', reparabel:'repairable', reparar:'repairer',
  repare:'repair', repere:'find', reskrive:'rewrite; redraft', respekte:'respect',
  respekto:'respect', respire:'breathe', respiro:'breathing', responde:'answer a question',
  reste:'stay; remain in place', retorne:'return', retro:'behind; at the back',
  revolutio:'revolution', ride:'laugh', rund:'around', ruto:'route; journey path',
  saep:'often', sako:'bag; sack', sal:'table salt', sala:'hall; large usable room',
  salel:'salty', salte:'jump', salute:'greet; say hello', sanel:'healthy (person)',
  sanito:'health', sapono:'soap', sat:'enough; sufficient amount', secco:'after',
  seccokras:'the day after tomorrow', sede:'sit', segmento:'line segment',
  sei:'be', seke:'dry; wipe dry', seks:'six', sekundo:'second', sela:'chair',
  selije:'choose; select', selv:'oneself; self', sempre:'always',
  sen:'without (lacking a companion, tool, or element)', sente:'feel (physical or emotional sensation)',
  septem:'seven', serke:'search; look for', servico:'service', set:'but',
  sholte:'abandoned; deprecated', shuo:'shoe', signature:'sign',
  signaturo:'signature', silva:'forest', simptomo:'symptom',
  skala:'stairs; staircase', skola:'school (institution)', skolal:'school-related',
  skrivar:'writer', skrivo:'writing', soko:'sock', solido:'solid (state of matter)',
  solit:'usually', sono:'sound', sora:'sister', sordel:'physically dirty',
  soride:'smile', sot:'under; below', speglo:'mirror', spekte:'look; watch',
  spere:'hope', spitalo:'hospital', sta:'stand', stacion:'transport station',
  stela:'star', sternute:'sneeze', strato:'street', studiar:'university student',
  studie:'study a subject in depth', su:'on; on the surface (in contact)',
  subtrakte:'subtract', sukro:'sugar', suma:'sum (addition result)', sume:'take',
  supa:'soup', suprimel:'highest; topmost', surje:'get up; rise', tabla:'table',
  tan:'equally; as much (comparison of equality)', tande:'finally; at last',
  tard:'late', targo:'political treason', tasko:'task', teatral:'theatrical; theater-related',
  teatro:'theater (place or institution)', teksto:'text', tela:'fabric; cloth',
  teme:'fear; be afraid', temo:'fear', temperaturo:'temperature',
  tempesto:'weather storm', tene:'hold; keep hold of something',
  tente:'try to do something', terapio:'therapy; treatment', termino:'technical term',
  termometro:'thermometer', terro:'earth; soil', tire:'pull something',
  tovelo:'towel', transbarke:'transfer to another vehicle', treno:'train',
  tres:'three', triangulo:'triangle', tristel:'sad', tristo:'sadness',
  trotto:'sidewalk', tus:'therefore; so (result)', tusse:'cough', umbro:'shadow',
  un:'one; hypothetical function', unificcacion:'unification', urbial:'urban; city-related',
  urbio:'city', uvi:'where?', uze:'use a thing', valle:'valley',
  variabla:'mathematical variable', varmel:'warm', vejeta:'vegetable',
  velocito:'speed', vende:'sell', vento:'wind', vergon:'shame',
  vergonel:'ashamed', verifike:'verify; check correctness',
  vers:'toward; in the direction of (does not imply arrival)', vertigel:'dizzy',
  vespro:'evening', veste:'put on clothing', vesto:'garment; item of clothing',
  vetrel:'old; long-standing (e.g. a building)', via:'road; way', vibre:'vibrate',
  viko:'neighborhood; district (informal)', voje:'travel', werk:'workshop (craft workplace)'
};

const exampleTranslations = [
  'Where is the gate?', 'Where will you go?', 'Where are you coming from?', 'Do you want bread or water?',
  'Bread, thank you.', 'I wrote yesterday. I am writing today. I will write tomorrow.', 'I will read for two hours.',
  'At eight o’clock, I will read.', 'I do not know him or her.', 'I do not know.', 'I do not understand.',
  'Please repeat slowly.', 'I am going to sleep now (literally: I will sleep now).', 'Good night.', 'See you tomorrow.',
  'When will you read?', 'The day after tomorrow, at two.', 'Will you read for two hours?',
  'Yes, and after I finish reading, I will sleep.', 'I see you.', 'You see me.', 'We will come tomorrow.',
  'He or she gives you bread.', 'They will help us.', 'You remember his or her name.',
  'I find water and take it (the original repeats the noun rather than using a pronoun).',
  'He or she looks at the bread but does not eat it.', 'Do you see us?', 'Yes, I see you (plural).',
  'Please, can you help us?', 'I will help.', 'This house is ours.', 'That bread is theirs.',
  'My brother will come tomorrow.', 'I give bread to your mother.', 'He or she sees themself.',
  'This child knows their mother.', 'Do you see these? (Referring to things mentioned earlier.)',
  'His or her sister will help your friend.',
  'Is this your friend? (Literally: “Is this friend yours?” Possession here means a relationship, not ownership.)',
  'No. This is my brother.', 'Will you come with him tomorrow?', 'Yes, we will come.', 'I walk home.',
  'You get up in the morning.', 'He or she sits and reads.', 'We are working today.', 'You wash yourselves.',
  'They carry bread.', 'I write and you read.', 'Mother gives me bread, and I take the bread.',
  'We will work and take a break.', 'He or she loses the bread, but I find it.', 'Are you working today?',
  'Yes. I will take a break in the evening.', 'We will come to your house.', 'Good. I will prepare bread.',
  'I wrote yesterday.', 'I am writing now.', 'I will write tomorrow.', 'You stood yesterday.',
  'He or she saw me today.', 'We worked yesterday.', 'I usually get up early.',
  'I am already reading, but you are still writing.', 'They will come soon.',
  'I work often, but rarely take a break.', 'Did you work today?', 'Yes, I worked in the morning.',
  'Are you still working?', 'No. I will come soon.', 'I want to read.',
  'You can write (you have the ability to).', 'You may write (you have permission).',
  'I should take a break.', 'We do not have to work today.', 'He or she had to work yesterday.',
  'You (plural) will be able to come tomorrow.', 'I am trying to read.',
  'He or she starts writing and finishes writing in the evening.', 'I need water.', 'They plan to study tomorrow.',
  'Can you come soon?', 'No. I must finish working.', 'Do you hope to come in the evening?',
  'Yes, I plan to come.', 'I have one book.', 'You have two books.', 'These books are ours.',
  'He or she washes three cups.', 'We see those good houses.', 'They find your keys.',
  'Will you read for two hours?', 'I will read at two (experimental word order for telling time).',
  'The chairs are in my house.', 'I carry water (the substance, not a plural number of containers).',
  'Do you have two cups?', 'Yes, the cups are in the house.',
  'Please, can you give us the cups?', 'I will give them.', 'Who sees you?', 'Whom do you see?',
  'To whom are you giving the book?', 'Where will you go?', 'How many books do you have?',
  'Which book do you want?', 'How do you check this?', 'Why are you not answering?',
  'I will write and not read.', 'I do not have to work.', 'I must not work.',
  'He or she will not show the book.', 'I do not know, but I will ask.', 'Do you understand this?',
  'No. I do not understand.', 'What do you not understand?', 'Can you explain this? Please show it slowly.',
  'Yes, I will explain and show this.', 'Please put the books in order.', 'Repair the table!',
  'Do not paint this sheet of paper!',
  'Let us mix.', 'Let him or her polish the table.',
  'If you come tomorrow, I will cook.', 'If you have paper, I will write.',
  'If you have paint, you can paint (the distinction between a color and painting material depends on context).',
  'If I had paper, I would paint.', 'If I had had a book yesterday, I would have read it then.',
  'Can you repair this chair?', 'Yes. If you help me, I will repair it.', 'Let us set the table.',
  'If I had paper, I would write.', 'I think he or she will come tomorrow.',
  'He or she doubts that I could repair the table.', 'I ask whether you will come tomorrow.',
  'I do not know where you work.', 'A friend who is reading a book is at home.',
  'The book I am reading is yours.', 'I know a friend you work with.',
  'I will rest because I worked today.', 'Although I disagree, I am listening to you.',
  'I note the date, so I will remember it.', 'I show you a book so that you can read it.',
  'Do you know whether he or she will come today?',
  'No. He or she promises to come tomorrow.',
  'I will note the date because I want to remember it.',
  'Good. I will tell you about another matter when he or she arrives.',
  'This house is larger than that one.', 'These cups are as large as those.',
  'You have the newest book in the family (comparing the books you own).',
  'I want less cold water.', 'This table is older than that one, but still strong.',
  'I read the book slowly; you read faster.', 'Could you repeat that more clearly?',
  'Which cup is the least full?', 'I think this bread is better than that one.',
  'Do you want a large cup or a small one?', 'Small, thanks. I want warm water.',
  'This one is warmer than that one.', 'Please repeat more slowly. I do not understand.',
  'This one is warmer.', 'This is a school-related book.', 'The school’s books are in the library.',
  'I work in a clinic, and he or she works in a factory.', 'The city has a large theater.',
  'I will move the garden chairs.', 'This sheet of paper is more colorful than that one.',
  'A lighting-related lamp is in the workshop (for example, a specialist lamp for lighting work).',
  'This house is better lit than that one.', 'You (plural) will walk to the city market tomorrow.',
  'The factory workshop is in the city.', 'Where are the school books?', 'In the school library.',
  'Do you want this colorful book?',
  'Yes, and I want paper for color tests so that I can paint.',
  'Let us go to the market.', 'The book is on the table, and the key is under the chair.',
  'The lamp is above the table.', 'The school is between the theater and the library.',
  'I will walk toward the station, but not all the way to it.',
  'He or she will carry the box from inside the house onto the table.',
  'I enter the house through the door or gate.', 'I sit by the window and read a book without a lamp.',
  'We will walk around the garden.', 'The workshop is behind the factory.',
  'They will take a break for two minutes.',
  'At eight o’clock, I will talk with you about the school book.', 'Where will you go?',
  'I know a person you work with.', 'Where is the key?', 'I think it is on the table.',
  'No. I see it under the chair.', 'Please give it to me.',
  'Yes. After we close the gate, we will walk to the station.',
  'I will calculate at school.', 'You write three digits on paper.',
  'He or she shows me a map of the city.',
  'I draw a circle and mark its center on the paper (literally, draw a circle and its center).',
  'I do not know the climate of this country.', 'He or she sees a crystal at school.',
  'Education is good for a child.', 'I want a lemon and water.',
  'I know that he or she will repeat the utterance.', 'I read about biological cells.',
  'Do you understand calculation?',
  'No. I can read digits, but I cannot calculate.', 'Please look at this circle. I will show its center.',
  'Yes, I understand now.', 'It is raining today.', 'Will it rain tomorrow?', 'No. It rained yesterday.',
  'Fog is in the valley, and a cloud is above the mountain.',
  'We are walking from the forest to the lake.', 'You see three trees.', 'Ice is on the lake.',
  'He or she sees the moon and stars.', 'I find a stone among flowers.',
  'I think snow is on the ground.', 'Will you walk to the forest today?',
  'No. It is raining, and the wind is strong.',
  'If it does not rain tomorrow, let us walk by the river.',
  'Yes. I will carry water (literally: carry).', 'The writer will write a book tomorrow.',
  'The teacher shows digits to the student.', 'The student is learning to calculate.',
  'I am rewriting this book, and I will read it again tomorrow.',
  'This chair can be repaired, but that one cannot.', 'These plates are washable.',
  'The cook will prepare food ahead of time in the kitchen.', 'The bedroom is in our house.',
  'You (plural) will come to the workplace tomorrow.', 'I do not want to disrupt the arrangement of the tables.',
  'I will lock the door, and you will unlock it with a key tomorrow.',
  'He or she educates students at school.', 'Is this book readable?',
  'Yes, but I do not understand everything.', 'Let us read it again, and I will explain.',
  'Thank you. I will rewrite this on paper.', 'I am still putting books on the table.',
  'I already bought a book yesterday.', 'I will keep looking for the key.',
  'He or she starts running.', 'I finished using this.',
  'Do you usually sell bread at the market?', 'I will pay for the book tomorrow.',
  'How much does this cost?', 'I like this colorful book.',
  'He or she laughs, and his or her sister smiles.',
  'I lack water, but you have water.', 'Please hold this box. I will put it on the table.',
  'Have you already bought bread?', 'No. I have not bought it yet.',
  'When will you return from the market?', 'I will return after I pay.', 'Okay. I will stay at home.',
  'I am glad that you will come tomorrow.', 'He or she is afraid because the storm is strong.',
  'I am sad, but I will stay with a friend.', 'I am afraid to speak.',
  'He or she is calm now.', 'I trust you and respect you.',
  'He or she will comfort their child.', 'I accept your request.', 'Do you refuse my request?',
  'I regret not coming yesterday.', 'I forgive you.', 'I am grateful to you for the book.',
  'What do you feel?', 'I feel sadness.', 'Do you want to talk with me?', 'Yes, I trust you.',
  'Let us sit in the garden.', 'I eat bread and cheese for breakfast.',
  'I bought three apples and two eggs.', 'He or she will cook soup for lunch.',
  'Would you like a cup of milk?', 'I need two liters of water.',
  'Please give me a piece of bread.', 'I have little bread, but many apples.',
  'How many eggs do you want?', 'How much sugar do you put in the milk?',
  'This soup is saltier than that one.', 'I want less salt in the soup.',
  'Lemon is sour, but an apple is sweet.', 'Do you want fish or meat for dinner?',
  'Fish with vegetables, thank you.', 'Do you have enough water?',
  'No. Please give me a cup of water.', 'Okay. Let us eat.',
  'I wash my hands with soap.', 'He or she dried their hands with a towel.',
  'I comb my own hair.', 'Your eyes are clean.', 'Yesterday my hands were dirty.',
  'We will wash our faces and dry our hands.', 'I am tired, but you are calm.',
  'Are you tired?', 'Yes. I will wash my hands and face.', 'Where is the towel?',
  'On the table, by the window.', 'Thanks. See you tomorrow.',
  'I leave home at eight o’clock.', 'We will travel to the city by train.',
  'You drive a car, and he or she travels by bus.', 'The train will arrive at the station at nine.',
  'I am changing to the bus near the station.', 'The pedestrian walks toward the left platform.',
  'What is the distance from the stop to the school?', 'When does the train leave?',
  'At ten o’clock, from the left platform.', 'Do you have a ticket?',
  'Yes. Shall we board now?', 'No. Wait for three minutes.', 'All right, thank you.',
  'There are two shops and a pharmacy in this neighborhood.',
  'The bank is beside the post office.', 'There are no benches in the park.',
  'We live in an apartment on the second floor.', 'There will be an elevator in the building.',
  'I walk along the sidewalk as far as the intersection.',
  'How many shops are in your neighborhood?', 'I do not have enough money for this service.',
  'Good morning. Where is the bakery?', 'By the square, in front of the post office.',
  'Is there a pharmacy in this neighborhood?', 'Yes. The pharmacy is on the left side of the bank.',
  'Thank you. I will go home by bus now.', 'I study a language and practice writing.',
  'You ask what a term is.', 'I do not know when the lesson begins.',
  'I know that the lesson will begin at eight o’clock.',
  'The teacher asks whether you understand the example.',
  'The student corrects an error in the text.', 'You say: “I will study a language.”',
  'You say that you will study a language.', 'Do you understand this rule?',
  'No. I do not understand the example.', 'Please read two lines on page three.',
  'I understand now. I will correct the error in the notebook.', 'All right. Keep learning.',
  'Two plus three equals five.', 'Nine minus four equals five.', 'Three times two equals six.',
  'Eight divided by two equals four.', 'Two plus two equals four.',
  'Minus three is a negative number.', 'I calculate the sum of two numbers.',
  'I write an equation in the notebook.', 'What is three times five?', 'Fifteen.',
  'Yes. Now divide fifteen by three.', 'The quotient is five.', 'All right. Write this equation.',
  'The table is two meters long.', 'I measure the width of the paper.',
  'The window is one meter high.', 'A square has four sides.',
  'The side of this square is two meters long.', 'The area of this square is four square meters.',
  'The diameter of a circle is twice its radius.', 'How many centimeters long is segment AB?',
  'What shape is this?', 'This is a rectangle.', 'What is the length of this shape in centimeters?',
  'Six centimeters. The width is three centimeters.', 'Calculate the area.',
  'Eighteen square centimeters.', 'Ice is melting.', 'Water is evaporating.',
  'Air flows through the window.', 'Ice is solid; water is liquid.',
  'The book has a mass of one kilogram.', 'The water temperature is twenty degrees Celsius.',
  'I weigh an apple on a scale.', 'He or she makes the lamp vibrate.',
  'What are you measuring?', 'The water temperature, with a thermometer.',
  'How many degrees Celsius?', 'Twenty degrees Celsius.', 'Weigh the apple now.',
  'The apple has a mass of one hundred grams.', 'I am ill.', 'I have a headache.',
  'His or her head has hurt since yesterday.', 'Do you still feel nauseated?',
  'He or she coughs and sneezes.', 'The nurse cares for a patient in the hospital.',
  'I want to consult a doctor.', 'He or she is recovering.',
  'Good morning. How are you feeling?', 'I have a headache.', 'When did the pain begin?',
  'Yesterday. I still feel pain.', 'All right. I will note this symptom.', 'Thank you.',
  'I am putting on a cotton shirt.', 'You are wearing a wool coat.',
  'He or she takes off gloves.', 'There are two pairs of trousers in the wardrobe.',
  'I wash socks and fold a blanket.', 'The pillow is on the mattress.',
  'The curtain is in front of the window.', 'What size would you like?',
  'Do you want this shirt?', 'Yes. Is this shirt made of cotton?',
  'Yes. Do you want two socks and one pair of trousers?',
  'No, thank you. I have trousers at home.', 'All right. Let us pay.'
];

const translatedExamples = new Map(examples.map(([nickonian, polish], index) => [
  `${nickonian}\n${polish}`,
  exampleTranslations[index]
]));

if (exampleTranslations.length !== examples.length || [...translatedExamples.values()].some(value => !value)) {
  throw new Error('English corpus translations do not match the source examples.');
}

export function sourceData(key, source) {
  const translation=getLang()==='en'?sourceTranslations[key]:null;
  return translation?[translation[0],source[1],translation[1]]:source;
}

export function regionLabel(index) {
  return getLang()==='en' ? regionsEn[index] : ['Europa','Ameryka Północna','Ameryka Południowa','Azja i Oceania','Afryka'][index];
}

export function regionOptions(regions) {
  return regions.map((region,index)=>regionLabel(index));
}

export function groupLabel(key) {
  if(getLang()!=='en') return null;
  return {political:'State and conflicts',research:'Research and technology',personal:'K5 Council',aftermath:'After the fall'}[key];
}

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

export function englishWordGloss(title) {
  const key = title.toLowerCase();
  return Object.hasOwn(wordGlosses, key) ? wordGlosses[key] : '';
}

export function entryText(r) {
  if(getLang() !== 'en') return r;
  if(r.type==='district') {
    const translated=districtTranslations[r.id];
    return translated?{
      ...r,title:translated[0],subtitle:translated[1],summary:translated[2],
      facts:[r.title==='Dallas'
        ? 'Dallas is a proposed seat. The compendium assigns the United States and Mexico to district 1-1.'
        : r.known
          ? 'The code and population center come from the author’s compendium. The boundaries are a proposal.'
          : 'The number, population center, and territorial extent are proposed by the district-design project.']
    }:r;
  }
  const tr = entryTranslations[r.id];
  if(r.type==='word') {
    const gloss=englishWordGloss(r.title);
    return {
      ...r,
      summary:gloss || `Polish: ${r.summary}`,
      facts:[],
      samples:(r.samples||[]).map(([nickonian,polish])=>[
        nickonian,
        translatedExamples.get(`${nickonian}\n${polish}`)
      ]),
      open:null,
      revision:null
    };
  }
  if(!tr) return {...r,title:'',summary:'',subtitle:'',role:'',facts:[],samples:[],open:null,revision:null};
  const details=entryDetailTranslations[r.id]||{};
  return {
    ...r,...tr,
    facts:details.facts||[],
    samples:[],
    open:details.open||null,
    revision:details.revision||null
  };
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
    language:['Nickonian','Nickonian dictionary','Nickonian 0.4.0 · through round 230'],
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
