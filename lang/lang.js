/* English and Spanish switch for the drink and prep recipe pages.
   The choice is saved on the tablet, so the next recipe opens in the same language until someone switches back.
   The Spanish wording lives in recipes-es.js. Anything without Spanish yet shows in English. */
(function () {
  var KEY = "psicy-lang";
  var lang = "en";
  try { lang = localStorage.getItem(KEY) === "es" ? "es" : "en"; } catch (e) {}
  var ES = window.PSICY_ES || { text: {}, amt: {} };
  var listeners = [];

  function on() { return lang === "es"; }
  // Recipe text and labels
  function t(s) { if (!on() || s == null) return s; return Object.prototype.hasOwnProperty.call(ES.text, s) ? ES.text[s] : s; }
  // Amounts (kept separate because "Top" as an amount and as a step read differently in Spanish)
  function a(s) { if (!on() || s == null) return s; return Object.prototype.hasOwnProperty.call(ES.amt, s) ? ES.amt[s] : s; }
  // A pair of words for this page: pick(english, spanish)
  function pick(en, es) { return on() ? es : en; }

  function set(next) {
    lang = next === "es" ? "es" : "en";
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    document.documentElement.lang = lang;
    paint();
    listeners.forEach(function (fn) { fn(lang); });
  }

  // Every switch button on the page names the language it switches to, written in that language.
  function paint() {
    document.querySelectorAll("[data-langswitch]").forEach(function (b) {
      b.textContent = on() ? "English" : "Español";
      b.setAttribute("lang", on() ? "en" : "es");
      b.setAttribute("aria-label", on() ? "Show recipes in English" : "Ver las recetas en español");
    });
  }

  function wire() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-langswitch]").forEach(function (b) {
      b.addEventListener("click", function () { set(on() ? "en" : "es"); });
    });
    paint();
  }

  window.PSICY_LANG = { on: on, t: t, a: a, pick: pick, set: set, wire: wire, onChange: function (fn) { listeners.push(fn); } };
})();
