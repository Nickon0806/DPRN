# NICKONIAN — standard języka nickońskiego

**Wersja:** 0.3.0 (DRAFT; zawiera reguły zatwierdzone)  
**Data:** 2026-12-16  
**Zakres:** rekonstrukcja języka na podstawie zachowanego kanonu oraz dziewięciu etapów analizy wyroku. Nie jest to odzyskany oryginalny `nickonian.md`.

## 0. Statusy i źródła

- **LOCKED** — reguła lub znaczenie jednoznacznie potwierdzone przez autora albo w kanonie.
- **KORPUS** — forma poświadczona w tekście; tłumaczenie lub funkcja może być interpretacją.
- **DRAFT** — propozycja, nie jest obowiązującą regułą.
- **OPEN** — kwestia nierozstrzygnięta.
- **SUPERSEDED** — wcześniejsza interpretacja zastąpiona nowszą decyzją.

Źródła: `01_DPRN_Master_Canon_2.0(1).md`, §10; `03_Sentence_stamped(1).pdf`, s. 1; decyzje autora w rozmowie z 16.12.2026 (etapy 1–9). Pierwszeństwo mają jednoznaczne decyzje autora. Nie zmienia się pisowni oryginalnych artefaktów. Statusy słownika odnoszą się do wskazanych znaczeń/form, niekoniecznie do całej klasyfikacji morfologicznej.

## 1. Charakter języka

Nickoński jest językiem sztucznym z wpływami germańskimi i romańskimi; potwierdzono również polską etymologię `targo`. Alfabet łaciński bez diakrytyków. Hipotezy: przewaga konstrukcji analitycznych i podstawowego szyku SVO. Nie ustalono pełnej fleksji, rodzajów gramatycznych ani przypadków.

## 2. Fonologia i ortografia

Proponowany alfabet: A B C D E F G H I J K L M N O P Q R S T U V W X Y Z.

| Zapis | Przybliżona wymowa polska | IPA techniczne | Status |
|---|---|---|---|
| a | a | /a/ | wstępnie przyjęte |
| e | e | /ɛ/ | wstępnie przyjęte |
| i | i | /i/ | wstępnie przyjęte |
| o | o | /ɔ/ | wstępnie przyjęte |
| u | u | /u/ | wstępnie przyjęte |
| c | c | /t͡s/ | wstępnie przyjęte |
| cc | k | /k/ | LOCKED |
| k | k | /k/ | wstępnie przyjęte |
| j | dż, jak angielskie j | /d͡ʒ/ | LOCKED |
| w | ł | /w/ | wstępnie przyjęte |
| v | w | /v/ | wstępnie przyjęte |
| r | r | /r/ | wstępnie przyjęte |
| ae | wydłużone e | [ɛː] | wstępnie przyjęte |
| ei | ej | /ɛi̯/ | wstępnie przyjęte |
| au | dźwięk zbliżony do o | [ɔ] lub [o] (hipoteza) | LOCKED jako przybliżenie |

DRAFT: domyślny akcent przedostatniej sylaby, możliwe wyjątki np. -cion; brak samodzielnego kontrastu długości samogłosek. Propozycje pozostałych grafemów: ch = ch, sh/sch = sz, ph = f, qu = kw, th = t, ng = nosowe n, eu = oj, ou = u. Nie są zatwierdzone. `sh` jest poświadczone w `sholte`, `ou` w `koup`; nie usuwać tych zapisów. Dystrybucja k/cc, podwójne spółgłoski, pozostałe litery i fonotaktyka są OPEN.

## 3. Morfologia

| ID | Reguła | Status |
|---|---|---|
| MOR-001 | Przymiotniki kończą się na -al lub -el. | LOCKED, z otwartą kwestią hinntatel |
| MOR-002 | Brak rodzajników określonych i nieokreślonych. | LOCKED |
| MOR-003 | Zakończenia rzeczowników -o i -a same w sobie nie mają funkcji gramatycznej; są elementem budowy wyrazu. | LOCKED |
| MOR-004 | Czas przeszły zazwyczaj tworzy się za pomocą -te; istnieją wyjątki. | LOCKED |
| MOR-005 | Zamiana końcowego -e czasownika na -o jest regularnym sposobem tworzenia rzeczowników odczasownikowych. | LOCKED |

### 3.1. Rzeczowniki i przymiotniki

Potwierdzona liczba mnoga: `accto` (czyn) → `acctes` (czyny). Nie wiadomo, czy -es jest uniwersalne. Nie ma ustalonej reguły deklinacji. W korpusie przymiotnik zwykle poprzedza rzeczownik; nie ustanowiono jeszcze ogólnej reguły. Różnica funkcjonalna -al/-el pozostaje OPEN.

Autor określił `hinntate` jako czasownik, a `hinntatel` jako rzeczownik. Jest to konflikt z wcześniejszym twierdzeniem, że -el zawsze oznacza przymiotnik. Możliwa substantywizacja (DRAFT); nie przesądzać. W wyroku `hinnatel` i `hinntatel` występują jako określenia persono. Znaczenie czasownika `hinntate` (oskarżać?) wymaga potwierdzenia.

### 3.2. Czasowniki i czasy

| Znaczenie | Teraźniejszy / forma poświadczona | Przeszły | Przyszły (wyprowadzony z reguły) |
|---|---|---|---|
| być | sei | san | waer sei |
| musieć, wymagać | debore | deborte | waer debore |
| poznawać się | fammilira | fammilirte | waer fammilira |

`ke Fammilira` to według Master Canon forma bezosobowa teraźniejsza; `vie` to osobowa forma teraźniejsza (chcesz). Nie przesądzać, że wszystkie formy tabeli są bezokolicznikami. Zakończenia -a/-e czasowników nie różnią się funkcjonalnie (odpowiedź autora na pytanie o ich różnicę); nie ustalono, czy wyczerpują inwentarz zakończeń. Autor określił błędne `persone` jako formę, która oznaczałaby czasownik. Nie wynika z tego, że każde słowo na -e jest czasownikiem. `sei` jest potwierdzonym wyjątkiem w systemie czasu przeszłego. `konviccte` pokazuje, że samo zakończenie -te nie zawsze oznacza przeszłość. Dokładne reguły przyłączania -te, koniugacja osobowa i bezokoliczniki pozostają OPEN.

### 3.3. Słowotwórstwo

Potwierdzone pary: `deccrete` → `deccreto`; `signature` → `signaturo`. Reguła MOR-005 nie oznacza, że każdy rzeczownik musi kończyć się na -o ani że każda forma na -o pochodzi od czasownika.

## 4. Składnia

| ID | Reguła | Status |
|---|---|---|
| SYN-001 | de odpowiada angielskiemu of. | LOCKED |
| SYN-002 | Pomijanie podmiotu jest dopuszczalne także poza rejestrem urzędowym. | LOCKED |
| SYN-003 | nan jest partykułą przeczącą (not) i samodzielną odpowiedzią (no). | LOCKED |
| SYN-004 | waer może obejmować kolejne orzeczenia połączone przez en, bez powtarzania operatora. | LOCKED |

`waer` odpowiada angielskiemu will. Korpus potwierdza pozycję przed czasownikiem (`waer sei`); nieodmienność operatora przez osoby i liczby to nadal DRAFT. Negacja przed czasownikiem jest poświadczona przez `nan kogne`, `nan debore`; ogólna pozycja negacji w innych konstrukcjach pozostaje OPEN. Nie ustalono mechanizmu pytań, zdań podrzędnych ani strony biernej. Autor wyraźnie zaprzeczył, że `sei nan deborte` stanowi stronę bierną; dokładne znaczenie konstrukcji pozostaje OPEN.

## 5. Leksykon

| Nickoński | Polski / odpowiednik | Status / uwagi |
|---|---|---|
| accto | czyn | LOCKED |
| acctes | czyny | LOCKED; lm. od accto |
| alio | inny, kolejny | LOCKED (zbiorcza akceptacja etapu 9); zaimek |
| aterio | sąd | LOCKED |
| aucco | wszystko | LOCKED |
| bella | wojna | LOCKED; nie liczba mnoga |
| datum | data | LOCKED |
| de | of | LOCKED |
| debore | musieć, wymagać | LOCKED |
| deborte | forma przeszła od debore | LOCKED |
| deccrete | orzekać, postanawiać, dekretować | LOCKED |
| deccreto | decyzja, dekret, orzeczenie | LOCKED; zbiorcza odpowiedź na zakres znaczenia |
| democcratikel | demokratyczny | KORPUS |
| des | dzień | LOCKED |
| destina | przeznaczenie | KORPUS |
| Di | ty | LOCKED |
| don | aż do; until | LOCKED |
| en | i | LOCKED |
| eno | przeciwko | LOCKED |
| errandel | były, poprzedni | LOCKED |
| execcution | wykonanie, egzekucja | LOCKED |
| fammilira | poznawać się, zapoznawać się | LOCKED; ke Fammilira w kanonie |
| fammilirte | forma przeszła od fammilira | LOCKED |
| governal | rządowy | KORPUS |
| governo | rząd | KORPUS |
| hinnate | wariant pisowni w wyroku | KORPUS; relacja z hinntate OPEN |
| hinnatel | wariant pisowni w wyroku | KORPUS; relacja z hinntatel OPEN |
| hinntate | czasownik; prawdopodobnie oskarżać | LOCKED co do części mowy; znaczenie OPEN |
| hinntatel | oskarżony | LOCKED co do funkcji rzeczownikowej; funkcja przymiotnikowa OPEN |
| idikteo | wyrok, także edykt | LOCKED |
| in | w | KORPUS |
| jar | rok | LOCKED; skrót j. |
| karcero | więzienie | LOCKED |
| kaussa | sprawa, przyczyna | LOCKED; zależnie od kontekstu |
| ke | to | LOCKED |
| ken | with | LOCKED |
| kogne | znać, nie „wiedzieć” | LOCKED |
| kom | from | LOCKED |
| komposa | skład, kompozycja | LOCKED |
| konfidential | poufny | KORPUS |
| konviccte | skazywać | LOCKED |
| koup | wyłącznie zamach stanu | LOCKED |
| membro | członek, człon | LOCKED (zbiorcza akceptacja etapu 9); dokładny zakres anatomiczny do potwierdzenia |
| moren | śmierć | LOCKED |
| nama | imię | KORPUS |
| nan | nie; no, not | LOCKED |
| Nickonia | Nickonia | KORPUS; nazwa własna |
| Ob | jeśli | LOCKED |
| pakto | pokój | KORPUS |
| patrio | kraj, państwo | LOCKED |
| penitaro | kara | LOCKED co do podstawowego znaczenia; zakres ogólny/sądowy OPEN |
| persono | osoba | LOCKED |
| popularel | ludowy | KORPUS |
| prepare | przygotować (się) | KORPUS |
| pro | dla, do | KORPUS |
| rationelion | uzasadnienie | LOCKED |
| reisspublika | republika | KORPUS |
| revolutio | rewolucja | KORPUS |
| san | forma przeszła od sei | LOCKED |
| secco | po; after | LOCKED |
| sei | być; to be | LOCKED |
| sholte | zarzucone | LOCKED co do znaczenia; część mowy i forma podstawowa OPEN |
| signature | podpisywać | LOCKED (zbiorcza akceptacja etapu 9) |
| signaturo | podpis | LOCKED (zbiorcza akceptacja etapu 9) |
| suprimel | najwyższy | KORPUS |
| targo | zdrada polityczna | LOCKED; etymologia: konfederacja targowicka |
| unificcacion | zjednoczenie | KORPUS |
| vie | chcesz | LOCKED; forma osobowa teraźniejsza |
| waer | will; operator czasu przyszłego | LOCKED |

## 6. Korpus źródłowy

### 6.1. Master Canon §10

Motto: `Unificcacion sei destina`.

Maksyma: `Ob Di vie pakto, prepare pro bella` — „Jeśli chcesz pokoju, przygotuj się do wojny”.

Hymn (postać źródłowa):

> Kom sol don sol, kom mar don mar Un populo, un lego, aucco ideal Nauccino waer separe wimeis Unificcacion sei wimo destina!

Nie ustalono jeszcze znaczenia wszystkich słów hymnu, m.in. nauccino, wimeis, wimo, ani roli un. Brak rodzajników nie wyklucza un jako liczebnika; to jednak hipoteza.

### 6.2. Wyrok § a. I P 1/41, 25.07.2041

Transkrypcja warstwy tekstowej oryginalnego PDF; pisownia zachowana, układ przestrzenny uproszczony. Dokument pozostaje niezmieniony.

```text
§ a. I P 1/41
IDIKTEO
IN NAMA DE DEMOCCRATIKEL POPULAREL
REISSPUBLIKA DE NICKONIA
Des de 25.07.2041 j.
Governal suprimel aterio de DPRN
in komposa de:

PK5/K5-1 Nicco A.J. Nhiccaun
K5-2 Domen F. Azely
In kaussa:
Governo de Democcratikel Popularel Reisspubika de Nickonia eno
persono de Laura Margo Nikto (errandel K5-3), in kaussa de targo de
patrio.

Suprimel aterio secco fammilirte ken konfidential kaussa kom des
11.04.2041 j. Deccrete:

I. Hinnatel persone sholte acctes sei:
   a) Targo de patrio
   b) Koup de patrio
   c) Execcution de revolutio
II. Konviccte hinnate Laura Margo Nikto ke penitaro de moren.
III. Don des de execcution, hinntatel persono waer sei in karcero, en
nan kogne datum de execcution.

Rationelion

Rationelion de deccreto sei nan deborte. Kaussa san konfidential en
hinntatel persono nan debore rationelion de idiketo.

Signaturo de PK5:                       Signaturo de alio membro de K5:
```

Potwierdzone błędy: persone → persono; idiketo → idikteo. `Reisspubika` → `Reisspublika` to proponowana normalizacja, nie zatwierdzona wprost. Warianty hinnate/hinnatel/hinntate/hinntatel wymagają rozstrzygnięcia. Nie sporządzono autoryzowanego pełnego przekładu; wcześniejsze przekłady były robocze.

## 7. Rejestr spraw otwartych

1. Czy hinntatel jest rzeczownikiem i przymiotnikiem, czy wyjątkiem od MOR-001? Jaka jest poprawna forma w II punkcie wyroku i znaczenie hinntate?
2. Jak dokładnie utworzyć liczbę mnogą? Czy -es jest ogólne, a jeśli tak, jakie są reguły zastępowania końcówek?
3. Jak odróżniać czasowniki osobowe i bezosobowe? Czy -a i -e wyczerpują regularne formy podstawowe? Jak działa odmiana przez osoby?
4. Jaką częścią mowy jest sholte i jaka jest forma podstawowa?
5. Jak analizować sei nan deborte? Potwierdzono, że nie jest to strona bierna.
6. Czy -al i -el pełnią różne funkcje? Jak traktować alio?
7. Czy penitaro obejmuje każdą karę czy tylko sądową? Jak szerokie są znaczenia membro, deccreto i alio? Zbiorcze odpowiedzi autora nie rozstrzygały wszystkich alternatyw.
8. Szczegóły fonologii, akcentu, ortografii oraz pełnego inwentarza grafemów.
9. Zaimki, liczebniki, przypadki, rodzaje, pytania, zdania podrzędne, tryby, strona bierna, pełny system słowotwórstwa i analiza hymnu.

## 8. Historia zmian

- 0.1.0 — rekonstrukcja zachowanego kanonu i projekt fonologii.
- 0.1.1 — potwierdzenie angielskiego j i au zbliżonego do o.
- 0.2 — punkt kontrolny po pięciu etapach analizy wyroku.
- 0.3.0 — zakończenie dziewięciu etapów, konsolidacja reguł, leksykonu i rejestru niejasności. Oryginał wyroku oraz wcześniejszy plik pozostawiono bez zmian.
