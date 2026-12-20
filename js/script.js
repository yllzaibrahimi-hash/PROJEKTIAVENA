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
