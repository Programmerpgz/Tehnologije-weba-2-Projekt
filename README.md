# Autoškola – klijentska aplikacija

Jednostranična aplikacija u Reactu za evidenciju kandidata autoškole i njihovih vožnji.
Projektni zadatak iz kolegija Tehnologije weba 2 (ak. god. 2026./2027.).
Aplikacija podatke dohvaća i mijenja preko zadanog REST poslužitelja `autoskola` (port 4100).

**Odabrana domena:** Autoškola (glavni resurs `/candidates`; ostali resursi: `/instructors`, `/lessons`, `/categories`).

## Pokretanje

Potreban je Node.js 20 ili noviji.

1. Pokrenite poslužitelj (iz mape `autoskola` s materijala kolegija):

   ```bash
   cd autoskola
   npm install
   npm run dev
   ```

   Poslužitelj radi na http://localhost:4100.

2. Pokrenite aplikaciju (iz korijena ovog repozitorija):

   ```bash
   cp .env.example .env     # na Windowsu: copy .env.example .env
   npm install
   npm run dev
   ```

   Aplikacija radi na http://localhost:5173. Datoteka `.env` sadrži samo adresu poslužitelja:

   ```
   VITE_API_URL=http://localhost:4100
   ```

Ostale naredbe: `npm run build` (izgradnja u mapu `dist`), `npm run preview` (pokretanje izgrađene aplikacije), `npm test` (ispitivanje čistih funkcija iz mape `logic`).
Datoteku `.env` treba izraditi **prije** `npm run dev` ili `npm run preview`. Izgradnja prolazi i bez nje, ali aplikacija tada javlja da adresa poslužitelja nije postavljena.

## Račun za isprobavanje

Čitanje podataka je javno, a unos, uređivanje i brisanje traže prijavu.

| E-pošta           | Lozinka    | Uloga             |
| ----------------- | ---------- | ----------------- |
| test@autoskola.hr | lozinka123 | korisnik (`user`) |

(Račun `nikolina.radic@autoskola.hr` s istom lozinkom je djelatnik; za ovu aplikaciju razlika nije bitna jer kandidate i vožnje mijenja svaki prijavljeni korisnik.)

## Zasloni i rute

| Zaslon                                                                | Ruta                                   | Pristup                          |
| --------------------------------------------------------------------- | -------------------------------------- | -------------------------------- |
| Popis kandidata (pretraga, filtri, sortiranje, straničenje, brisanje) | `/candidates`                          | javno (izmjene samo prijavljeni) |
| Detalji kandidata s popisom njegovih vožnji                           | `/candidates/:candidateId`             | javno                            |
| Zakazivanje vožnje (ugniježđena ruta unutar detalja)                  | `/candidates/:candidateId/lessons/new` | prijavljeni                      |
| Novi kandidat                                                         | `/candidates/new`                      | prijavljeni                      |
| Uređivanje kandidata                                                  | `/candidates/:candidateId/edit`        | prijavljeni                      |
| Prijava                                                               | `/login`                               | javno                            |
| Nepostojeća adresa                                                    | `*`                                    | javno                            |

Adresa `/` preusmjerava na popis kandidata. Neprijavljeni korisnik na zaštićenoj adresi preusmjerava se na prijavu i nakon nje vraća na traženu adresu.

## Struktura projekta

```
src/
  components/  prikazne komponente (tablica, polja obrasca, straničenje, obrasci, navigacija…)
  pages/       zasloni, po jedan za svaku rutu
  hooks/       vlastiti hookovi
  services/    sav rad s mrežom (http.js je jedino mjesto s fetch pozivom) i spremanje prijave
  store/       Redux Toolkit: auth, candidates, lessons, lookups
  logic/       čiste funkcije bez sporednih učinaka (obrada podataka, provjere unosa, datumi)
tests/         ispitivanja čistih funkcija (node --test), bez iscrtavanja komponenata
```

Tok podataka: `komponenta → hook / thunk (store) → servis → http.js → API`. Komponente nikada ne pozivaju `fetch`.

## Tablica ispunjenosti ishoda

| Ishod | Zahtjev                                                                                                             | Gdje                                                                                                                                                                                                                                                                                          |
| ----- | ------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| I1    | funkcionalna obrada podataka: filter, sort nad kopijom, map, reduce                                                 | `src/logic/tableData.js:17` (pretraga), `:24` (filtriranje), `:30` (sortiranje), `:48` (cijeli postupak); `src/logic/stats.js:7` (reduce), `src/logic/candidates.js:12` (map)                                                                                                                 |
| I1    | nepromjenjivost: sort na kopiji, novi objekti spread operatorom                                                     | `src/logic/tableData.js:33` (`[...rows].sort`), `src/logic/candidates.js:16`, `src/logic/stats.js:9`, `src/hooks/useForm.js:17`                                                                                                                                                               |
| I1    | modularna struktura components / hooks / services / store / logic                                                   | mape `src/components`, `src/hooks`, `src/services`, `src/store`, `src/logic`                                                                                                                                                                                                                  |
| I1    | najmanje dva vlastita hooka, svaki na barem dva mjesta                                                              | `src/hooks/useForm.js:7`, upotreba u `src/pages/LoginPage.jsx:20`, `src/components/CandidateForm.jsx:12` i `src/components/LessonForm.jsx:17`; `src/hooks/useTableControls.js:8`, upotreba u `src/pages/CandidatesPage.jsx:45` i `src/components/CandidateLessons.jsx:45` |
| I1    | čiste funkcije ispitane bez iscrtavanja                                                                             | čiste funkcije u `src/logic/*.js`; testovi u `tests/forms.test.js:86`, `tests/logic.test.js:24` i `tests/tableData.test.js:25` (`npm test`)                                                                                                                                                  |
| I2    | moderni JavaScript: `const`/`let`, arrow funkcije, template literals, destrukturiranje, moduli, deklarativni prikaz | cijeli projekt (nema `var` ni izravnog rada s DOM-om), npr. spread u `src/hooks/useForm.js:17` i destrukturiranje u `src/hooks/useForm.js:7`                                                                                                                                                |
| I2    | servisni sloj: `fetch` samo u `http.js`, bazna adresa iz varijable okoline                                          | `src/services/http.js:34` (`fetch`), `src/services/http.js:9` (`VITE_API_URL`), `.env.example`                                                                                                                                                                                              |
| I2    | GET, POST, PUT, PATCH i DELETE nad stvarnim API-jem                                                                 | `src/services/http.js:58-62`; `src/services/candidatesService.js:5` (GET), `src/services/candidatesService.js:7` (POST), `src/services/candidatesService.js:10` (PUT), `src/services/candidatesService.js:12` (DELETE), `src/services/lessonsService.js:7` (POST), `src/services/lessonsService.js:10` (PATCH) |
| I2    | pet stanja zahtjeva: mirovanje, učitavanje, prazan rezultat, pogreška, uspjeh                                       | `src/components/RequestState.jsx:9` (mirovanje), `src/components/RequestState.jsx:13` (učitavanje), `src/components/RequestState.jsx:22` (pogreška), `src/components/RequestState.jsx:35` (prazan rezultat), `src/components/RequestState.jsx:39` (uspjeh); upotreba u `src/pages/CandidatesPage.jsx:114` i `src/components/CandidateLessons.jsx:104` |
| I2    | obrada pogrešaka: nedostupan poslužitelj, 401, 5xx; razumljiva poruka, tehnički tekst u konzolu                     | `src/services/apiError.js:16` (mreža), `src/services/apiError.js:28` (401), `src/services/apiError.js:35` (5xx); `src/services/http.js:40` i `src/services/http.js:49` (`console.error`)                                                                                                   |
| I3    | najmanje četiri rute, parametrizirana, ugniježđena, zajednički raspored, nepostojeća adresa                         | `src/App.jsx:23` (rute), `src/App.jsx:30` (parametrizirana), `src/App.jsx:33-35` (ugniježđena), `src/App.jsx:39` (nepostojeća adresa); `src/components/Layout.jsx:7` (zajednički raspored), `src/pages/CandidateDetailPage.jsx:76` (`<Outlet />`)                                               |
| I3    | najmanje šest vlastitih komponenata s propsima, jedna s `children`; `key` je `id`                                   | `src/components/Alert.jsx:5`, `src/components/Card.jsx:4`, `src/components/PageHeader.jsx:4` (primaju `children`), `src/components/DataTable.jsx:16`, `src/components/Pagination.jsx:6`, `src/components/FormField.jsx:5`, `src/components/RequestState.jsx:8`; `key={row.id}` u `src/components/DataTable.jsx:52` |
| I3    | obrasci: klijentska validacija, serverske pogreške uz polje i zaštita od dvostruke predaje                          | `src/hooks/useForm.js:26` (klijentska provjera), `src/hooks/useForm.js:37` (serverske pogreške), `src/hooks/useForm.js:13`, `src/hooks/useForm.js:24` i `src/hooks/useForm.js:31` (dvostruka predaja); `src/components/FormField.jsx:49`; `src/components/CandidateForm.jsx:84`; kraj termina `src/logic/lessonForm.js:39-40`, testovi `tests/forms.test.js:90-98`; zaključavanje gumba statusa `src/components/CandidateLessons.jsx:82` |
| I3    | zaštićene rute s povratkom na traženu adresu                                                                        | `src/components/ProtectedRoute.jsx:14`; `src/pages/LoginPage.jsx:27-28` (povratak na `state.from`)                                                                                                                                                                                          |
| I3    | responzivnost (375 px) i pristupačnost: tipkovnica, oznake polja                                                    | `src/styles.css:773` (mobilni raspored), `src/components/FormField.jsx:49` (`label htmlFor`), `src/components/DataTable.jsx:22`, `src/components/DataTable.jsx:31` (tablica i sortiranje), `src/components/Navbar.jsx:31` (mobilni izbornik), `src/components/Layout.jsx:10` (preskoči na sadržaj)    |
| I4    | središnje stanje: Redux Toolkit s četiri slicea                                                                     | `src/store/index.js:9`; sliceovi: `src/store/authSlice.js:23`, `src/store/candidatesSlice.js:35`, `src/store/lessonsSlice.js:27`, `src/store/lookupsSlice.js:26`                                                                                                                            |
| I4    | asinkrone radnje s praćenjem tijeka zahtjeva (u tijeku, uspjeh, neuspjeh)                                           | `src/store/candidatesSlice.js:10`, `src/store/candidatesSlice.js:47`, `src/store/candidatesSlice.js:51`, `src/store/candidatesSlice.js:56` (dohvat i statusi), `src/store/candidatesSlice.js:73-79` (izmjene); `src/store/lessonsSlice.js:8`, `src/store/lessonsSlice.js:40`, `src/store/lessonsSlice.js:48`, `src/store/lessonsSlice.js:55`; `src/store/authSlice.js:21`, `src/store/authSlice.js:35`, `src/store/authSlice.js:38`, `src/store/authSlice.js:44` |
| I4    | perzistencija prijave; istek tokena na jednom mjestu                                                                | `src/store/authSlice.js:10-12` (provjera spremljenog tokena), `src/store/persistSession.js:7`, `src/store/persistSession.js:14` (spremanje), `src/services/http.js:51` i `src/main.jsx:18` (zajednička obrada 401)                                                                          |
| I4    | mehanizam upravljanja podacima: keširanje s poništavanjem nakon izmjene                                             | `src/store/candidatesSlice.js:11-14` (keš), `:66-70` (poništavanje); `src/store/lessonsSlice.js:9`, `:61-65`; `src/store/lookupsSlice.js:19-21`                                                                                                                                                |
| I4    | jedan izvor istine; izvedene vrijednosti se izračunavaju                                                            | `src/pages/CandidatesPage.jsx:44`, `:51`, `:54` (izvedeni podaci), `src/store/authSlice.js:53` (prijavljenost iz tokena), `src/hooks/useTableControls.js:16` (rezultat izračunat)                                                                                                             |

## Navod o upotrebi jezičnih modela

| Upotreba | AI alat | Detaljnije o korištenju |
| :--- | :--- | :--- |
| Pisanje teksta | ChatGPT | Korišten za oblikovanje, stilsku doradu i gramatički ispravak teksta. |
| Dizajn stranice | Claude Code | Korišten za generiranje prijedloga boja, rasporeda elemenata i vizualnog izgleda stranice. |
| Provjera funkcionalnosti | Claude Code | Korišten za provjeru usklađenosti implementiranih funkcionalnosti sa zadanim zahtjevima projekta. |