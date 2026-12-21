# Avena – faqe e vogël për një farmaci (projekt shkollor)

## Tema dhe qëllimi

**Avena** është faqe interneti për një farmaci të imagjinuar të lagjes. Ka katër departamente
(Farmaci, Mirëmbajtja e lëkurës, Vitamina, Suplemente fitnesi) dhe një faqe profili.

Qëllimi i projektit është të tregojë përdorimin e **HTML-së semantike**, **CSS-së responsive**
(Flexbox dhe Grid) dhe **JavaScript-it të pastër** për ndërveprim në faqe: kërkim, validim
formulari (profili) dhe një kuiz në pop-up.

Projekti **nuk** ka backend, databazë, API, login, pagesa, React, librari të jashtme.
Asnjë e dhënë nuk dërgohet; profili i klientit ruhet në shfletues (`localStorage`), kurse shporta
(vetëm demonstrim, pa pagesë) ruhet me `sessionStorage` dhe zbrazet kur bëhet refresh.
Çmimet janë vetëm shembuj dhe emrat e markave përmenden vetëm si tekst.

## Autorët

- Yllza Ibrahimi
- Elmond Vishi
- Rinora Visoka

- Lënda: Programim në WWW · Profesori: Korab Rrmoku · Asistent: Dardan Shabani · Viti akademik: 2026/2027
## Si hapet projekti

1. Shkarkoni ose klononi dosjen e projektit.
2. Hapni skedarin `index.html` me dy klikime në çdo shfletues modern (Chrome, Firefox, Edge, Safari).
3. Nuk nevojitet instalim, server ose internet: fontet dhe fotot janë brenda dosjes.

Opsionale: në VS Code mund të përdoret shtesa "Live Server" (klik i djathtë mbi `index.html` → *Open with Live Server*).

## Struktura e skedarëve

```
index.html          Ballina: baner, 4 departamentet (2x2), "Pse Avena"
farmaci.html        24 produkte + kërkim
mirembajtja-e-lekures.html       24 produkte + kërkim + kuizi "Zbuloni llojin e lëkurës"
vitamina.html       24 produkte + kërkim
suplemente.html     24 produkte + kërkim
profil.html         Profili i klientit (ruhet me localStorage, pa fjalëkalim)
css/style.css       I gjithë stili (skedar i jashtëm)
js/script.js        I gjithë JavaScript-i (skedar i jashtëm)
images/             banner.jpg, familja.jpg
fonts/              Fraunces dhe DM Sans (skedarë .woff2 lokalë)
README.md           Ky skedar
```

## Funksionet e JavaScript-it

Të gjitha janë në `js/script.js`. Ngjarjet lidhen me `addEventListener` (pa `onclick` në HTML).
Çdo pjesë fillon vetëm nëse elementet e saj ekzistojnë në faqen e hapur.
Tri funksionalitetet kryesore janë **A** (kërkimi), **B** (validimi i formularit) dhe **C** (kuizi);
**D** (profili) dhe **E** (shporta) janë shtesa.

### A. Kërkimi i produkteve (4 faqet e departamenteve)

- Gjatë shkrimit (ngjarja `input`) krahasohet teksti me titullin e çdo kartele
  (`toLowerCase()` + `includes()`), dhe kartelat që nuk përputhen fshihen me `hidden`.
- Kur nuk mbetet asnjë kartelë, shfaqet mesazhi **"Nuk u gjet asnjë produkt"**.
- Butoni **"Shfaq të gjitha"** e pastron fushën dhe i kthen të 24 kartelat.
- Funksionet: `kerkoProduktet()`, `shfaqTeGjithaProduktet()`.

### B. Validimi i formularit (profil.html)

- `preventDefault()` e ndalon rifreskimin e faqes; asgjë nuk dërgohet.
- Rregullat:
  - Emri: të paktën 3 karaktere pas `trim()` dhe pa numra.
  - Email: format `emri@domeni.ext` (shprehje e rregullt).
  - Telefoni: vetëm shifra, nga 8 deri në 12.
  - Departamenti i preferuar: fushë `select`, nuk lejohet opsioni bosh "Zgjidhni".
  - Adresa: të paktën 5 karaktere, me të paktën një shkronjë.
- Gabimi shfaqet poshtë fushës përkatëse. Kur gjithçka është në rregull, profili ruhet në
  shfletues (`localStorage`).
- Funksionet: `validoEmrin()`, `validoEmailin()`, `validoTelefonin()`, `validoDepartamentin()`, `validoAdresen()`,
  `shfaqGabim()`, `pastroGabim()`, `ruajProfilin()`.

### C. Kuizi "Zbuloni llojin e lëkurës" (mirembajtja-e-lekures.html)

- Butoni i madh hap një pop-up në mes të faqes mbi një prapavijë të bardhë të zbehtë.
  Mbyllet me **×** ose me tastin **Esc**.
- 10 pyetje, një nga një, me shkallë 1 deri 5: 4 për yndyrën, 3 për sensitivitetin, 3 për thatësinë.
  Butonat **Mbrapa / Vazhdo** dhe shirit përparimi.
- Rezultati llogaritet me **mesataren** e secilit grup (kufiri 3.5) dhe del: lëkurë e thatë,
  normale/e përzier, e yndyrshme ose sensitive. Llogaritja është e shpjeguar me koment në kod.
- Në rezultat shfaqet: *"Kjo analizë nuk është gjithmonë e saktë. Këshillohet të flisni me mjekun."*
  dhe butoni **"Rifillo kuizin"**.
- Funksionet: `hapKuizin()`, `mbyllKuizin()`, `fillojKuizinNgaFillimi()`, `shfaqPyetjen()`,
  `merrPergjigjenEZgjedhur()`, `shkoTePyetjaTjeter()`, `shkoTePyetjaMeParshme()`,
  `llogaritMesataren()`, `percaktoLlojinELekures()`, `shfaqRezultatin()`, `mbyllMeEsc()`.

### D. Profili i klientit (profil.html)

- Formulari ka pesë fusha: emri, email, telefoni, departamenti i preferuar dhe adresa. Validohet me
  funksionet e pjesës B.
- Kur të dhënat janë të sakta, profili ruhet si JSON në `localStorage` (çelësi `avena-profili`) dhe
  shfaqet mesazhi i konfirmimit. Kur faqja hapet përsëri, fushat mbushen automatikisht.
- Butoni **"Fshij profilin"** e fshin profilin dhe e pastron formularin.
- Të gjitha mesazhet tregojnë se është vetëm demonstrim: të dhënat ruhen vetëm në këtë shfletues dhe
  nuk dërgohen askund.
- Funksionet: `ngarkoProfilin()`, `ruajProfilin()`, `fshijProfilin()`, `shfaqMesazhinEProfilit()`.

### E. Shporta (të gjitha faqet)

- Çdo produkt ka butonin **"Shto në shportë"**. Butoni **"Shporta (n)"** në meny hap një pop-up me
  produktet, sasinë (− / +), çmimin për rresht, totalin dhe butonat "Blej tani" e "Zbraz shportën".
  "Blej tani" e zbraz shportën dhe shfaq mesazhin "Blerja u krye me sukses" (vetëm demonstrim, pa pagesë).
- Ruhet me `sessionStorage`: mbetet kur kalohet nga një departament në tjetrin, por zbrazet kur
  faqja rifreskohet (kontrollohet me `performance.getEntriesByType("navigation")`) ose kur mbyllet tabi.
- Funksionet: `lexoShporten()`, `ruajShporten()`, `shtoNeShporte()`, `ndryshoSasine()`,
  `hiqNgaShporta()`, `kryejBlerjen()`, `shfaqShporten()`, `hapShporten()`, `mbyllShporten()`, `zbrazShporten()`.

## Ndarja e punës

| Anëtari | Faqet | JavaScript | CSS |
|---|---|---|---|
| Rinora Visoka | `index.html`, `farmaci.html` | A. Kërkimi i produkteve; E. Shporta | fontet, ngjyrat, header, menuja, baneri, "Pse Avena", footer |
| Yllza Ibrahimi | `mirembajtja-e-lekures.html`, `vitamina.html` | C. Kuizi i lëkurës | kartelat, rrjeta e produkteve, fusha e kërkimit, pop-up-i i kuizit |
| Elmond Vishi | `suplemente.html`, `profil.html` | B. Validimi i formularit; D. Profili | butonat, formulari, gabimet, pop-up-i i shportës, responsive, `:focus-visible` |

`README.md`: secili anëtar shkruan pjesën e vet (për faqet, JavaScript-in dhe CSS-in që i ka). Punë e
përbashkët: ideja dhe emri "Avena", zgjedhja e produkteve dhe e fotove, testimi i faqeve.

## Commit-et

Repository: https://github.com/yllzaibrahimi-hash/PROJEKTIAVENA (lista e plotë: [commits](https://github.com/yllzaibrahimi-hash/PROJEKTIAVENA/commits/main)).

**Rinora Visoka**
- `bf47299` Kërkimi i produkteve në `script.js` (A)
- `7f1d404` `index.html`
- `9276775` `farmaci.html`
- `40c501a` Stilet e përbashkëta (fontet, ngjyrat, header, footer)
- `d4f6840` Produkte të reja te `farmaci.html`
- `cd2e1fd` Butonat e shportës te `farmaci.html`
- `282e759` `script.js` (shporta)

**Yllza Ibrahimi**
- `be909f0` Commit-i fillestar i repository-t
- `0cbb400` `mirembajtja-e-lekures.html`
- `3408381` `vitamina.html`
- `710c9fc` Kuizi i llojit të lëkurës (C)
- `f0e1eac` Teksti i footerit
- `7d490fc`, `a8ad641` Butonat "Shto në shportë" te produktet
- `d4e1d54` Stilet për titujt dhe shportën
- `f8f66f4` Heqja e faqes së kontaktit

**Elmond Vishi**
- `95284dd` `suplemente.html`
- `6d7dc5a` `profil.html`
- `c38e56f`, `cde5893` Validimi dhe profili në `script.js` (B, D)
- `fafde40` Stilet e profilit
- `266e6f4` 24 produkte dhe shporta te `suplemente.html`
- `8845aad` Departamenti dhe adresa te `profil.html`
- `1b32fc1` Validimi i departamentit dhe adresës
- `f377fa0` Mesazhet "demonstrim" te profili

## Burimet dhe licencat

### Imazhet

| Skedari | Burimi | Licenca |
|---|---|---|
| `images/produkte/*.png` | Ilustrime në stil studioje, të krijuara me AI (Claude) për këtë projekt | pa kufizime nga palë të treta |

Fotot e gjeneruara me AI shënohen qartë si **"e gjeneruar me AI"**, me emrin e mjetit.
Nuk përdoren logo ose foto nga faqet e markave.

### Fontet

- **Fraunces** – Undercase Type, SIL Open Font License 1.1 (Google Fonts).
- **DM Sans** – Colophon Foundry / Google, SIL Open Font License 1.1 (Google Fonts).

### Burime të tjera

- [MDN Web Docs](https://developer.mozilla.org/) – referencë për HTML, CSS dhe JavaScript.


## Deklarimi i përdorimit të AI-së


- Ku është përdorur: në strukturën e HTML-së, CSS, funksionet JavaScript (kërkimi, validimi, kuizi), tekstet dhe fotot e produkteve, README dhe testimin.
- Çfarë kemi vendosur dhe ndryshuar vetë: temën dhe emrin "Avena", departamentet, idenë e kuizit, zgjedhjen e produkteve dhe të fotove, si dhe rregullimet pas versionit të parë. Njohuritë nga ligjëratat na ndihmuan të vendosim çfarë të marrim nga propozimet e AI-së dhe çfarë jo, p.sh. kemi përdorur vetëm HTML, CSS dhe JavaScript të pastër, pa librari.
- Çfarë kemi verifikuar: i kemi hapur të gjitha faqet në shfletues dhe kemi provuar menunë, kërkimin, formularin dhe kuizin, edhe në 360 px dhe 1000 px.
- Si e kuptojmë kodin: e kemi lexuar kodin bashkë me shpjegimin e tij, dhe mund t'i shpjegojmë funksionet kryesore e të bëjmë ndryshime të vogla live.
