(function () {
  document.documentElement.classList.add("js");

  var STORAGE_KEY = "shlokdeep_lang";
  var CHAPTER_COUNTS = [47, 72, 43, 42, 29, 47, 30, 28, 34, 42, 55, 20, 35, 27, 20, 24, 28, 78];

  function readSavedLang() {
    try {
      var v = sessionStorage.getItem(STORAGE_KEY);
      if (v === "en" || v === "hi" || v === "gu") return v;
    } catch (e) {}
    return "en";
  }

  function saveLang(lang) {
    try {
      sessionStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  function initLangSwitcher() {
    var root = document.querySelector("[data-lang-root]");
    if (!root) return;
    var tabs = root.querySelectorAll("[data-lang-tab]");
    var panels = root.querySelectorAll("[data-lang-panel]");

    function select(lang) {
      tabs.forEach(function (t) {
        var on = t.getAttribute("data-lang-tab") === lang;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.setAttribute("tabindex", on ? "0" : "-1");
      });
      panels.forEach(function (p) {
        var on = p.getAttribute("data-lang-panel") === lang;
        p.setAttribute("data-active", on ? "true" : "false");
      });
      saveLang(lang);
    }

    tabs.forEach(function (t) {
      t.addEventListener("click", function () {
        select(t.getAttribute("data-lang-tab"));
      });
    });

    select(readSavedLang());
  }

  function initJumpForm() {
    var form = document.querySelector("[data-gita-jump]");
    if (!form) return;
    var chSelect = form.querySelector("[data-jump-chapter]");
    var vInput = form.querySelector("[data-jump-verse]");

    function syncMax() {
      var c = parseInt(chSelect.value, 10) || 1;
      var max = CHAPTER_COUNTS[c - 1] || 47;
      vInput.max = String(max);
      vInput.placeholder = "1–" + max;
      var cur = parseInt(vInput.value, 10);
      if (cur > max) vInput.value = String(max);
    }

    chSelect.addEventListener("change", syncMax);
    syncMax();

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var c = parseInt(chSelect.value, 10) || 1;
      var max = CHAPTER_COUNTS[c - 1] || 47;
      var raw = parseInt(vInput.value, 10);
      if (!raw || raw < 1) {
        window.location.href = "/gita/chapter-" + c + "/";
        return;
      }
      var v = Math.min(Math.max(raw, 1), max);
      window.location.href = "/gita/chapter-" + c + "/verse-" + v + "/";
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLangSwitcher();
    initJumpForm();
  });
})();
