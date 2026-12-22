/* Crossroads: flash aan de muur en een aanvraag met plaats, grootte en stijl */
(function () {
  "use strict";
  var K = window.Kit, $ = K.$, $$ = K.$$, inkt = [];

  /* laadscherm: twee lijnen inkt van hoek tot hoek */
  Laad({ duur: 1500, weg: 920,
    begin: function (b) { var s = $("[data-kruis]", b), W = innerWidth, H = innerHeight, d = Math.min(26, W / 24); s.setAttribute("viewBox", "0 0 " + W + " " + H); s.innerHTML = [[0, 0, W, H], [W, 0, 0, H]].map(function (l) { return '<path pathLength="1" d="M' + l[0] + " " + l[1] + "L" + l[2] + " " + l[3] + '" stroke="#141210" stroke-width="' + d + '" stroke-dasharray="1 1.1" stroke-dashoffset="1" fill="none"/>'; }).join("") + '<circle cx="' + W / 2 + '" cy="' + H / 2 + '" r="0" fill="#c4221c"/>'; inkt = $$("path", s); inkt.push($("circle", s)); },
    teken: function (v) { var a = Laad.deel(v, .03, .42), c = Laad.deel(v, .42, .8), r = Laad.zacht(Laad.deel(v, .8, .95)); inkt[0].style.strokeDashoffset = 1 - a * a * (3 - 2 * a); inkt[1].style.strokeDashoffset = 1 - c * c * (3 - 2 * c); inkt[1].style.opacity = c > 0 ? 1 : 0; inkt[0].style.opacity = a > 0 ? 1 : 0; inkt[2].setAttribute("r", r * Math.min(innerWidth, innerHeight) * .07); } });

  /* flash kiezen */
  var mooi = {}, plek = {}, stijl = "", cm = 9, f = $("[data-form]"), fotos = K.fotos($("[data-fotos]"), $("[data-fotorij]"), 5);
  $("[data-muur]").addEventListener("click", function (e) { var b = e.target.closest("[data-flash]"); if (!b) return; var k = b.dataset.naam; if (mooi[k]) delete mooi[k]; else mooi[k] = 1; b.setAttribute("aria-pressed", !!mooi[k]); });

  /* plaats */
  function lichaam(p) { var n = p.dataset.plek; if (plek[n]) delete plek[n]; else plek[n] = 1; $$('[data-plek="' + n + '"]').forEach(function (x) { x.classList.toggle("aan", !!plek[n]); }); var l = Object.keys(plek); $("[data-plekken]").textContent = l.length ? K.lijst(l.map(function (x, i) { return i ? x.toLowerCase() : x; })) : "Tik op de plek"; }
  $("[data-lijf]").addEventListener("click", function (e) { var p = e.target.closest("[data-plek]"); if (p) lichaam(p); });
  $("[data-lijf]").addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { var p = e.target.closest("[data-plek]"); if (p) { e.preventDefault(); lichaam(p); } } });

  /* grootte naast een bankkaart van 8,56 cm */
  $("[data-maat]").addEventListener("input", function () { cm = +this.value; $("[data-cm]").textContent = cm; $("[data-schaal]").style.setProperty("--cm", cm); });
  K.keuze($("[data-stijlen]"), function (v) { stijl = v; });

  f.addEventListener("submit", function (e) {
    e.preventDefault(); var q = function (n) { return f.elements[n].value.trim(); }, l = Object.keys(plek), m = Object.keys(mooi), mis = []; if (!l.length) mis.push("tik aan waar je hem wil"); if (!stijl) mis.push("kies een stijl"); if (!q("naam")) mis.push("vul je naam in"); if (!q("gsm")) mis.push("vul je nummer in");
    $("[data-fout]").textContent = mis.length ? "Nog even: " + K.lijst(mis) + "." : ""; if (mis.length) return;
    K.bericht({ kop: "Je aanvraag voor Crossroads", naar: "Crossroads, 0473 45 06 56", via: "whatsapp", fotos: fotos, tekst: "Dag Crossroads,\n\nIk wil graag een tattoo laten zetten.\nPlaats: " + K.lijst(l).toLowerCase() + "\nHoogte: ongeveer " + cm + " cm\nStijl: " + stijl.toLowerCase().replace("japans", "Japans").replace("amerikaans", "Amerikaans") + (m.length ? "\nMooi aan jullie muur: " + K.lijst(m).toLowerCase() : "") + (q("idee") ? "\n\n" + q("idee") : "") + (fotos.length ? "\n\nIk stuur " + (fotos.length === 1 ? "een voorbeeld" : fotos.length + " voorbeelden") + " mee." : "") + "\n\nWanneer kan ik langskomen?\n" + q("naam") + ", " + q("gsm") });
  });
})();
