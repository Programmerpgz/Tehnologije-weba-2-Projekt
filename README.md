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
| nikolina.radic@autoskola.hr| lozinka123 | djelatnik(`staff`)|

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
  components/  prikazne komponente (tablica, obrasci, navigacija i ErrorBoundary)
  pages/       zasloni, po jedan za svaku rutu
  hooks/       vlastiti hookovi
  services/    sav rad s mrežom (http.js je jedino mjesto s fetch pozivom) i spremanje prijave
  store/       Redux Toolkit: auth, candidates, lessons, lookups
  logic/       čiste funkcije bez sporednih učinaka (obrada podataka, provjere unosa, datumi)
tests/         ispitivanja čistih funkcija (node --test), bez iscrtavanja komponenata
```

Tok podataka: `komponenta → hook / thunk (store) → servis → http.js → API`. Komponente nikada ne pozivaju `fetch`.

## Tablica ispunjenosti ishoda

| Ishod | Zahtjev | Gdje |
| ----- | ------- | ---- |
| I1 | funkcionalna obrada: pretraga, filtriranje, sortiranje i obrada popisa | `src/logic/tableData.js:15-46`; `src/logic/stats.js:5-10`; `src/logic/candidates.js:10` |
| I1 | nepromjenjivost: sortiranje kopije i stvaranje novih vrijednosti | `src/logic/tableData.js:31`; `src/logic/candidates.js:10`; `src/logic/stats.js:7`; `src/hooks/useForm.js:15` |
| I1 | modularnost: odvojeni components, hooks, services, store i logic | `src/components/Alert.jsx:3`; `src/hooks/useForm.js:5`; `src/services/http.js:32`; `src/store/index.js:7`; `src/logic/tableData.js:46` |
| I1 | dva hooka ponovno upotrijebljena na više mjesta | `src/hooks/useForm.js:5`, upotreba: `src/components/CandidateForm.jsx:10`, `src/components/LessonForm.jsx:15`, `src/pages/LoginPage.jsx:18`; `src/hooks/useTableControls.js:6`, upotreba: `src/pages/CandidatesPage.jsx:43`, `src/components/CandidateLessons.jsx:43` |
| I1 | čiste funkcije bez iscrtavanja komponenti | `src/logic/tableData.js:15-46` |
| I2 | moderni JavaScript i deklarativni React prikaz | `src/main.jsx:1-14`; `src/hooks/useForm.js:5-15`; `src/App.jsx:21-38` |
| I2 | servisni sloj: `fetch` izvan komponenti i bazna adresa iz okoline | `src/services/http.js:7`, `src/services/http.js:32`; `.env.example:1` |
| I2 | REST metode GET, POST, PUT, PATCH i DELETE | `src/services/http.js:56-60`; `src/services/candidatesService.js:3-10`; `src/services/lessonsService.js:5-8` |
| I2 | mirovanje, učitavanje, prazan rezultat, pogreška i uspjeh | `src/components/RequestState.jsx:7-37`; `src/pages/CandidatesPage.jsx:109-121` |
| I2 | obrada mrežne pogreške, 401, 5xx i prikaz tehničkih detalja u konzoli | `src/services/apiError.js:14-18`, `src/services/apiError.js:26-43`; `src/services/http.js:38`, `src/services/http.js:47` |
| Dodatno | fallback za neočekivane React greške pri iscrtavanju | `src/components/ErrorBoundary.jsx:6-11`, `src/components/ErrorBoundary.jsx:14-30`; postavljanje u `src/main.jsx:23-26` |
| I3 | rute, parametrizirana i ugniježđena ruta, zajednički raspored i 404 | `src/App.jsx:21-38`; `src/components/Layout.jsx:5-13`; `src/pages/CandidateDetailPage.jsx:74` |
| I3 | vlastite komponente s propsima, `children` i stabilni `key` | `src/components/Alert.jsx:3-7`; `src/components/Card.jsx:2-7`; `src/components/PageHeader.jsx:2-10`; `src/components/DataTable.jsx:15-16`, `src/components/DataTable.jsx:51`; `src/components/Pagination.jsx:4`; `src/components/FormField.jsx:3` |
| I3 | klijentska validacija, serverske pogreške uz polje i zaštita od dvostruke predaje | `src/hooks/useForm.js:11-40`; `src/components/FormField.jsx:35`, `src/components/FormField.jsx:47`; `src/logic/lessonForm.js:45` |
| I3 | zaštićene rute i povratak na traženu adresu nakon prijave | `src/components/ProtectedRoute.jsx:9-14`; `src/pages/LoginPage.jsx:25-29` |
| I3 | responzivni stilovi, tipkovničko sortiranje i oznake polja | `src/styles.css:301-365`; `src/components/DataTable.jsx:36-39`; `src/components/FormField.jsx:35`, `src/components/FormField.jsx:47`; `src/components/Navbar.jsx:30-32` |
| I4 | središnje stanje s Redux Toolkitom i četiri slicea | `src/store/index.js:7-12`; `src/store/authSlice.js:21`, `src/store/candidatesSlice.js:33`, `src/store/lessonsSlice.js:26`, `src/store/lookupsSlice.js:24` |
| I4 | asinkrone radnje i stanja učitavanja, uspjeha i pogreške | `src/store/candidatesSlice.js:45-56`; `src/store/lessonsSlice.js:39-56`; `src/store/authSlice.js:32-43` |
| I4 | perzistencija prijave i centralna obrada isteka tokena | `src/store/authSlice.js:6-12`; `src/store/persistSession.js:8-14`; `src/services/http.js:47-50`; `src/main.jsx:17` |
| I4 | cache i poništavanje nakon izmjene | `src/store/candidatesSlice.js:8-12`, `src/store/candidatesSlice.js:58-68`; `src/store/lessonsSlice.js:7-12`, `src/store/lessonsSlice.js:59-64` |
| I4 | jedan izvor istine i izračun izvedenih vrijednosti | `src/pages/CandidatesPage.jsx:42-49`; `src/hooks/useTableControls.js:14-18`; `src/store/authSlice.js:51` |

## Navod o upotrebi jezičnih modela

| Upotreba | AI alat | Detaljnije o korištenju |
| :--- | :--- | :--- |
| Pisanje teksta | ChatGPT | Korišten za oblikovanje, stilsku doradu i gramatički ispravak teksta. |
| Dizajn stranice | Claude Code | Korišten za generiranje prijedloga boja, rasporeda elemenata i vizualnog izgleda stranice. |
| Provjera funkcionalnosti | Claude Code | Korišten za provjeru usklađenosti implementiranih funkcionalnosti sa zadanim zahtjevima projekta. |
| Ispravak pogrešaka | Claude Code | Pronalaženje i ispravak pogrešaka, npr. neprosljeđeni onDeleted u useDeleteCandidate |