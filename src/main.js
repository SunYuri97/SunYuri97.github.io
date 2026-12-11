// Yulin Sun — academic homepage: language toggle + image lightbox
(function () {
  "use strict";

  /* ---------- bilingual toggle ---------- */
  var btn = document.getElementById("langToggle");
  var KEY = "syl-lang";

  function applyLang(lang) {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-en]").forEach(function (el) {
      var v = el.getAttribute(lang === "zh" ? "data-zh" : "data-en");
      if (v !== null) el.innerHTML = v;
    });
    btn.textContent = lang === "zh" ? "EN" : "中文";
    document.querySelectorAll("[data-href-en]").forEach(function (el) {
      el.setAttribute("href", el.getAttribute(lang === "zh" ? "data-href-zh" : "data-href-en"));
    });
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  var lang = "en";
  try { lang = localStorage.getItem(KEY) || "en"; } catch (e) {}
  var q = /[?&]lang=(zh|en)/.exec(location.search);
  if (q) lang = q[1];
  applyLang(lang);

  btn.addEventListener("click", function () {
    lang = lang === "en" ? "zh" : "en";
    applyLang(lang);
  });

  /* ---------- image lightbox ---------- */
  var dlg = document.getElementById("lb");
  var lbImg = document.getElementById("lbImg");
  var lbCap = document.getElementById("lbCap");
  var closeBtn = dlg.querySelector(".lb-close");
  if (!dlg || !lbImg) return;

  function open(img) {
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt || "";
    var cap = img.closest("figure, article, .card-w, .card");
    var h = cap ? cap.querySelector("figcaption b, h3") : null;
    lbCap.textContent = h ? h.textContent : (img.alt || "");
    dlg.showModal();
    document.body.style.overflow = "hidden";
  }
  function close() {
    dlg.close();
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".thumb img, .mini img, .cert img, .shot img").forEach(function (img) {
    img.addEventListener("click", function () { open(img); });
  });
  closeBtn.addEventListener("click", close);
  dlg.addEventListener("click", function (e) { if (e.target === dlg) close(); });
  dlg.addEventListener("cancel", function () { document.body.style.overflow = ""; });
})();
