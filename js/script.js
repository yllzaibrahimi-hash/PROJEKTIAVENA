/* =========================================================
   Avena – JavaScript
   Ky skedar ngarkohet në çdo faqe. Ka tri pjesë të ndara:
     A. Kërkimi i produkteve (faqet e departamenteve)
     B. Validimi i formularit (kontakti.html)
     C. Kuizi "Zbuloni llojin e lëkurës" (skincare.html)
   Çdo pjesë fillon vetëm nëse elementet e saj ekzistojnë në faqe.
   ========================================================= */


/* =========================================================
   A. KËRKIMI I PRODUKTEVE
   ========================================================= */

// Marrim elementet që na duhen nga faqja (me id-të e tyre)
const fushaKerkimit = document.getElementById("fusha-kerkimit");
const butoniShfaqTeGjitha = document.getElementById("butoni-shfaq-te-gjitha");
const mesazhiKerkimit = document.getElementById("mesazhi-kerkimit");

// Funksioni kërkon produktet sipas titullit
function kerkoProduktet() {
  // 1. Lexojmë tekstin e shkruar, heqim hapësirat anash dhe e bëjmë me shkronja të vogla
  const teksti = fushaKerkimit.value.trim().toLowerCase();

  // 2. Marrim të gjitha kartelat e produkteve
  const kartelat = document.querySelectorAll(".produkt");

  // 3. Numërojmë sa kartela mbeten të dukshme
  let sasiaEGjetur = 0;

  // 4. Kontrollojmë çdo kartelë një nga një
  kartelat.forEach(function (kartela) {
    const titulli = kartela.querySelector(".produkt-titulli").textContent.toLowerCase();

    if (titulli.includes(teksti)) {
      kartela.hidden = false; // titulli përmban tekstin → e shfaqim
      sasiaEGjetur++;
    } else {
      kartela.hidden = true; // nuk e përmban → e fshehim
    }
  });

  // 5. Nëse nuk u gjet asnjë, shfaqim mesazhin; përndryshe e fshehim
  mesazhiKerkimit.hidden = sasiaEGjetur > 0;
}

// Funksioni pastron kërkimin dhe i kthen të gjitha kartelat
function shfaqTeGjithaProduktet() {
  fushaKerkimit.value = ""; // fshijmë tekstin e kërkimit
  kerkoProduktet();         // me tekst bosh, çdo titull "përputhet"
  fushaKerkimit.focus();    // e kthejmë kursorin te fusha
}

// Lidhim funksionet me ngjarjet, vetëm nëse kjo faqe ka kërkim
if (fushaKerkimit) {
  fushaKerkimit.addEventListener("input", kerkoProduktet); // "input" = sa herë shkruhet një shkronjë
  butoniShfaqTeGjitha.addEventListener("click", shfaqTeGjithaProduktet);
}
/* =========================================================
   C. KUIZI "ZBULONI LLOJIN E LËKURËS"
   ========================================================= */

// 10 pyetjet. "grupi" tregon çfarë mat secila pyetje.
const pyetjet = [
  { teksti: "Sa shpesh ju shkëlqen fytyra (sidomos balli dhe hunda) në mesditë?", grupi: "yndyre" },
  { teksti: "Sa shpesh ju dalin puçrra ose pika të zeza?", grupi: "yndyre" },
  { teksti: "Sa të dukshme janë poret në hundë dhe në faqe?", grupi: "yndyre" },
  { teksti: "Sa shpesh ju duhet ta fshini fytyrën me letër sepse ndihet e yndyrshme?", grupi: "yndyre" },
  { teksti: "Sa shpesh ju skuqet ose ju djeg lëkura pas një produkti të ri?", grupi: "sensitive" },
  { teksti: "Sa shpesh ju kruhet ose ju acarohet lëkura nga era, i ftohti ose dielli?", grupi: "sensitive" },
  { teksti: "Sa shpesh ju shfaqen njolla të kuqe pa ndonjë arsye të qartë?", grupi: "sensitive" },
  { teksti: "Sa shpesh ndiheni lëkurën të tendosur pasi lani fytyrën?", grupi: "thatesi" },
  { teksti: "Sa shpesh ju zhvishet ose ju bën lëkura si krunde?", grupi: "thatesi" },
  { teksti: "Sa shpesh keni nevojë për krem sepse lëkura ndihet e ashpër?", grupi: "thatesi" }
];

// Këtu ruajmë përgjigjet (vetëm në kujtesën e faqes, jo në localStorage)
let pergjigjet = [];
let pyetjaAktuale = 0; // indeksi i pyetjes që shfaqet (0 = e para)

// Elementet e kuizit
const butoniHapKuizin = document.getElementById("butoni-hap-kuizin");
const sfondiKuizit = document.getElementById("sfondi-kuizit");
const butoniMbyllKuizin = document.getElementById("butoni-mbyll-kuizin");
const butoniMbrapa = document.getElementById("butoni-mbrapa");
const butoniVazhdo = document.getElementById("butoni-vazhdo");
const butoniRifillo = document.getElementById("butoni-rifillo");
const pjesaPyetjeve = document.getElementById("pjesa-pyetjeve");
const pjesaRezultatit = document.getElementById("pjesa-rezultatit");
const gabimKuizi = document.getElementById("gabim-kuizi");

// Hap pop-up-in dhe fillon nga pyetja e parë
function hapKuizin() {
  fillojKuizinNgaFillimi();
  sfondiKuizit.hidden = false;
  butoniMbyllKuizin.focus(); // fokusi kalon brenda pop-up-it
}

// Mbyll pop-up-in dhe e kthen fokusin te butoni i madh
function mbyllKuizin() {
  sfondiKuizit.hidden = true;
  butoniHapKuizin.focus();
}

// Fshin përgjigjet dhe shfaq pyetjen 1
function fillojKuizinNgaFillimi() {
  pergjigjet = [];
  pyetjaAktuale = 0;
  pjesaRezultatit.hidden = true;
  pjesaPyetjeve.hidden = false;
  shfaqPyetjen();
}

// Shfaq pyetjen aktuale, numrin e saj dhe shiritin e përparimit
function shfaqPyetjen() {
  const pyetja = pyetjet[pyetjaAktuale];
  document.getElementById("teksti-pyetjes").textContent = pyetja.teksti;
  document.getElementById("numri-pyetjes").textContent =
    "Pyetja " + (pyetjaAktuale + 1) + " nga " + pyetjet.length;

  // Shiriti: p.sh. pyetja 3 nga 10 → 30%
  const perqindja = ((pyetjaAktuale + 1) / pyetjet.length) * 100;
  document.getElementById("shiriti-mbushja").style.width = perqindja + "%";

  // Nëse kjo pyetje është përgjigjur më parë (kur kthehemi Mbrapa), e shënojmë sërish
  const opsionet = document.querySelectorAll('input[name="pergjigja"]');
  opsionet.forEach(function (opsioni) {
    opsioni.checked = Number(opsioni.value) === pergjigjet[pyetjaAktuale];
  });

  gabimKuizi.textContent = "";
  butoniMbrapa.disabled = pyetjaAktuale === 0; // te pyetja e parë s'ka "Mbrapa"
  butoniVazhdo.textContent = pyetjaAktuale === pyetjet.length - 1 ? "Shiko rezultatin" : "Vazhdo";
}

// Kthen vlerën e zgjedhur (1 deri 5), ose null nëse s'është zgjedhur asgjë
function merrPergjigjenEZgjedhur() {
  const eZgjedhura = document.querySelector('input[name="pergjigja"]:checked');
  if (eZgjedhura === null) {
    return null;
  }
  return Number(eZgjedhura.value);
}

// Butoni "Vazhdo": ruan përgjigjen dhe kalon te pyetja tjetër ose te rezultati
function shkoTePyetjaTjeter() {
  const vlera = merrPergjigjenEZgjedhur();
  if (vlera === null) {
    gabimKuizi.textContent = "Zgjidhni një numër nga 1 deri në 5 për të vazhduar.";
    return;
  }

  pergjigjet[pyetjaAktuale] = vlera;

  if (pyetjaAktuale < pyetjet.length - 1) {
    pyetjaAktuale++;
    shfaqPyetjen();
  } else {
    shfaqRezultatin();
  }
}

// Butoni "Mbrapa": kthehet një pyetje pas
function shkoTePyetjaMeParshme() {
  // Ruajmë edhe përgjigjen e pyetjes aktuale, nëse është zgjedhur
  const vlera = merrPergjigjenEZgjedhur();
  if (vlera !== null) {
    pergjigjet[pyetjaAktuale] = vlera;
  }

  if (pyetjaAktuale > 0) {
    pyetjaAktuale--;
    shfaqPyetjen();
  }
}

// Llogarit mesataren e përgjigjeve për një grup (p.sh. "yndyre")
function llogaritMesataren(grupi) {
  let shuma = 0;
  let sasia = 0;
  pyetjet.forEach(function (pyetja, indeksi) {
    if (pyetja.grupi === grupi) {
      shuma = shuma + pergjigjet[indeksi];
      sasia++;
    }
  });
  return shuma / sasia;
}

/*
  SI LLOGARITET REZULTATI
  - Çdo përgjigje ka vlerë nga 1 (aspak) deri 5 (gjithmonë).
  - Për secilin grup gjejmë mesataren:
      yndyra       = (shuma e 4 pyetjeve) / 4
      sensitiviteti = (shuma e 3 pyetjeve) / 3
      thatësia     = (shuma e 3 pyetjeve) / 3
    Mesatarja përdoret sepse grupet kanë numër të ndryshëm pyetjesh;
    kështu të tria krahasohen në të njëjtën shkallë 1–5.
  - Kufiri 3.5 do të thotë "më shumë se ndonjëherë", pra "shpesh".
  - Rendi i kontrollit:
      1. Sensitiviteti ≥ 3.5 → "sensitive" (kontrollohet i pari,
         sepse lëkura sensitive kërkon më shumë kujdes).
      2. Yndyra ≥ 3.5 dhe më e madhe se thatësia → "e yndyrshme".
      3. Thatësia ≥ 3.5 dhe më e madhe se yndyra → "e thatë".
      4. Përndryshe (asnjë grup s'del qartë, ose yndyra dhe thatësia
         janë njësoj) → "normale / e përzier".
*/
function percaktoLlojinELekures() {
  const yndyra = llogaritMesataren("yndyre");
  const sensitiviteti = llogaritMesataren("sensitive");
  const thatesia = llogaritMesataren("thatesi");
  const kufiri = 3.5;

  if (sensitiviteti >= kufiri) {
    return "sensitive";
  }
  if (yndyra >= kufiri && yndyra > thatesia) {
    return "yndyrshme";
  }
  if (thatesia >= kufiri && thatesia > yndyra) {
    return "thate";
  }
  return "normale";
}

// Teksti që shfaqet për çdo lloj lëkure
const pershkrimetELekures = {
  thate: {
    emri: "Lëkurë e thatë",
    pershkrimi: "Lëkura juaj ka nevojë për shumë lagështi. Provoni kremin hidratues me ceramide dhe serumin me acid hialuronik, dhe shmangni ujin shumë të nxehtë."
  },
  normale: {
    emri: "Lëkurë normale / e përzier",
    pershkrimi: "Lëkura juaj është përgjithësisht e balancuar, ndoshta pak më e yndyrshme në ball dhe hundë. Mjafton pastrim i butë, hidratim i lehtë dhe krem dielli çdo ditë."
  },
  yndyrshme: {
    emri: "Lëkurë e yndyrshme",
    pershkrimi: "Lëkura juaj prodhon më shumë yndyrë. Provoni xhelin pastrues për lëkurë të yndyrshme dhe kremra të lehtë që nuk i bllokojnë poret."
  },
  sensitive: {
    emri: "Lëkurë sensitive",
    pershkrimi: "Lëkura juaj acarohet lehtë. Zgjidhni produkte pa parfum, si uji micelar për lëkurë sensitive, dhe provoni çdo produkt të ri në një zonë të vogël."
  }
};

// Fsheh pyetjet dhe shfaq rezultatin
function shfaqRezultatin() {
  const lloji = percaktoLlojinELekures();
  document.getElementById("rezultati-lloji").textContent = pershkrimetELekures[lloji].emri;
  document.getElementById("rezultati-pershkrimi").textContent = pershkrimetELekures[lloji].pershkrimi;

  pjesaPyetjeve.hidden = true;
  pjesaRezultatit.hidden = false;
  butoniRifillo.focus();
}

// Mbyll pop-up-in me tastin Esc
function mbyllMeEsc(ngjarja) {
  if (ngjarja.key === "Escape" && !sfondiKuizit.hidden) {
    mbyllKuizin();
  }
}

// Lidhim ngjarjet vetëm nëse jemi në faqen mirembajtja-e-lekures.html
if (butoniHapKuizin) {
  butoniHapKuizin.addEventListener("click", hapKuizin);
  butoniMbyllKuizin.addEventListener("click", mbyllKuizin);
  butoniVazhdo.addEventListener("click", shkoTePyetjaTjeter);
  butoniMbrapa.addEventListener("click", shkoTePyetjaMeParshme);
  butoniRifillo.addEventListener("click", fillojKuizinNgaFillimi);
  document.addEventListener("keydown", mbyllMeEsc);
}
