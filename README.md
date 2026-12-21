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

- Lënda: Programim ne WWWW · Profesori: Korab Rrmoku · Asistent: Dardan Shabani · Viti akademik: 2026/2027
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

## Tri funksionet e JavaScript-it

Të gjitha janë në `js/script.js`. Ngjarjet lidhen me `addEventListener` (pa `onclick` në HTML).
Çdo pjesë fillon vetëm nëse elementet e saj ekzistojnë në faqen e hapur.

### A. Kërkimi i produkteve (4 faqet e departamenteve)

- Gjatë shkrimit (ngjarja `input`) krahasohet teksti me titullin e çdo kartele
  (`toLowerCase()` + `includes()`), dhe kartelat që nuk përputhen fshihen me `hidden`.
- Kur nuk mbetet asnjë kartelë, shfaqet mesazhi **"Nuk u gjet asnjë produkt"**.
- Butoni **"Shfaq të gjitha"** e pastron fushën dhe i kthen të 24 kartelat.
- Funksionet: `kerkoProduktet()`, `shfaqTeGjithaProduktet()`.

### B. Validimi i formularit (kontakti.html)

- `preventDefault()` thirret gjithmonë, pra faqja nuk rifreskohet dhe asgjë nuk dërgohet.
- Rregullat:
  - Emri: të paktën 3 karaktere pas `trim()` dhe pa numra.
  - Email: format `emri@domeni.ext` (shprehje e rregullt).
  - Departamenti: jo opsioni bosh "Zgjidhni".
  - Telefoni: vetëm shifra, nga 8 deri në 12.
  - Mesazhi: opsional, por nëse shkruhet, të paktën 10 karaktere.
- Gabimi shfaqet poshtë fushës përkatëse. Kur gjithçka është në rregull, shfaqet përmbledhja e
  të dhënave dhe teksti: *"Kjo është vetëm demonstrim: asgjë nuk u dërgua dhe nuk u ruajt."*
- Funksionet: `validoEmrin()`, `validoEmailin()`, `validoDepartamentin()`, `validoTelefonin()`,
  `validoMesazhin()`, `shfaqGabim()`, `pastroGabim()`, `shfaqPermbledhjen()`, `kontrolloFormularin()`.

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

## Ndarja e punës

| Anëtari | Detyrat |
|---|---|
| [Emri 1] | [p.sh. HTML i faqeve, kartelat e produkteve] |
| [Emri 2] | [p.sh. CSS, responsive, kuizi] |

## Commit-et

[Shtoni këtu lidhjen e repository-t dhe listën e commit-eve kryesore, p.sh.:]

- `[hash]` [Struktura fillestare e faqeve] – [Emri]
- `[hash]` [Stili dhe menuja] – [Emri]
- `[hash]` [Kërkimi, validimi dhe kuizi] – [Emri]

## Burimet dhe licencat

### Imazhet

| Skedari | Burimi | Licenca |
|---|---|---|
| `images/banner.jpg` | Wikimedia Commons, "Interior of a CVS pharmacy store in Clayton, Georgia" | CC BY 4.0 |
| `images/produkte/*.png` | Ilustrime në stil studioje, të krijuara me AI (Claude) për këtë projekt | pa kufizime nga palë të treta |
| `images/familja.jpg` | [PLACEHOLDER: si më sipër] | [ ] |

Fotot e gjeneruara me AI shënohen qartë si **"e gjeneruar me AI"**, me emrin e mjetit.
Nuk përdoren logo ose foto nga faqet e markave.

### Fontet

- **Fraunces** – Undercase Type, SIL Open Font License 1.1 (Google Fonts).
- **DM Sans** – Colophon Foundry / Google, SIL Open Font License 1.1 (Google Fonts).

### Burime të tjera

- [MDN Web Docs](https://developer.mozilla.org/) – referencë për HTML, CSS dhe JavaScript.
- [Shtoni burime të tjera që keni përdorur]

## Deklarimi i përdorimit të AI-së

> Plotësojeni me të vërtetën.

- **Mjeti/mjetet e përdorura:** [p.sh. emri i mjetit dhe versioni]
- **Ku është përdorur:** [p.sh. struktura fillestare e HTML-së, CSS, funksionet JS, README, tekstet e produkteve]
- **Çfarë kemi ndryshuar vetë:** [ ]
- **Çfarë kemi verifikuar:** [p.sh. kemi testuar çdo funksion në shfletues, në 360 px dhe 1000 px, me tastierë (Tab/Esc), dhe kemi kontrolluar kodin rresht për rresht]
- **Si e kuptojmë kodin:** [p.sh. mund ta shpjegojmë çdo funksion dhe ta ndryshojmë live]
