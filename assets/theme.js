/* Day / night theme for every page of the portfolio.
   Loaded in <head> (not deferred) so the saved theme applies before the first paint.
   Dark is the default look; the choice is remembered in this browser. */
(() => {
  const KEY = "ram-theme";
  const root = document.documentElement;
  let theme = "dark";
  try { theme = localStorage.getItem(KEY) === "light" ? "light" : "dark"; } catch (e) { /* storage blocked: stay dark */ }
  root.dataset.theme = theme;

  const css = `
html[data-theme="light"] {
  --bg: #f5f7fa; --bg-2: #eef2f6; --card: #ffffff; --line: #d6dee8; --text: #111827; --muted: #4b5563;
  --accent-text: hsl(var(--h) 85% 28%); --accent-dim: hsla(var(--h), 85%, 40%, .12); --accent-line: hsla(var(--h), 85%, 35%, .45);
  --blue: hsl(calc(var(--h) + 125) 80% 38%); color-scheme: light;
}
html[data-theme="light"] body { background: var(--bg); color: var(--text); }
html[data-theme="light"] nav { background: rgba(255, 255, 255, .86) !important; }
html[data-theme="light"] #fxPanel { background: rgba(255, 255, 255, .98) !important; box-shadow: 0 24px 60px -12px rgba(15, 23, 42, .25) !important; }
html[data-theme="light"] .btn:not(.primary) { background: rgba(255, 255, 255, .85); color: var(--text); }
html[data-theme="light"] .card.featured { background: linear-gradient(135deg, #ffffff 0%, hsla(var(--h), 70%, 93%, 1) 100%); }
html[data-theme="light"] .skill-box .chip { background: #eef2f6; }
html[data-theme="light"] .sw { background: #cbd5e1; }
html[data-theme="light"] .card, html[data-theme="light"] .facts li, html[data-theme="light"] .skill-box, html[data-theme="light"] .step, html[data-theme="light"] .stat { box-shadow: 0 8px 24px -16px rgba(15, 23, 42, .25); }
html[data-theme="light"] #ambient, html[data-theme="light"] #grid { opacity: .55; }
html[data-theme="light"] .res, html[data-theme="light"] .tool, html[data-theme="light"] .it:hover { background: #f1f5f9; }
html[data-theme="light"] .pbar { background: #e5eaf0; }
html[data-theme="light"] .tabs { background: var(--bg); }
html[data-theme="light"] ul.pts li, html[data-theme="light"] .qa p { color: #1f2937; }
html[data-theme="light"] .warn { background: rgba(255, 200, 87, .16); }
html[data-theme="light"] .bar { background: rgba(255, 255, 255, .9) !important; border-bottom-color: var(--line) !important; }
html[data-theme="light"] .bar button { color: #111827 !important; border-color: #d6dee8 !important; }
html[data-theme="light"] .bar a:not(.dl) { color: #374151 !important; }
html[data-theme="light"] .page { box-shadow: 0 20px 60px -30px rgba(15, 23, 42, .35) !important; }
#themeBtn { position: fixed; z-index: 60; width: 46px; height: 46px; border-radius: 50%;
  left: calc(16px + env(safe-area-inset-left, 0px)); bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  display: grid; place-items: center; font-size: 20px; line-height: 1; cursor: pointer;
  border: 1px solid var(--line, #1f2a36); background: var(--card, #131b24); color: var(--text, #e6edf3);
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, .45); transition: transform .2s, border-color .2s; }
#themeBtn:hover { transform: translateY(-2px) rotate(-12deg); border-color: var(--accent, #9fef00); }
#themeBtn:focus-visible { outline: 2px solid var(--accent, #9fef00); outline-offset: 3px; }
html.theme-anim, html.theme-anim * { transition: background-color .35s ease, color .35s ease, border-color .35s ease !important; }
@media print { #themeBtn { display: none; } }
`;
  const style = document.createElement("style");
  style.id = "themeStyles";
  style.textContent = css;
  document.head.appendChild(style);

  const meta = () => document.querySelector('meta[name="theme-color"]');
  const label = (t) => (t === "light" ? "Switch to night mode" : "Switch to day mode");

  function apply(t, animate) {
    theme = t;
    if (animate) { root.classList.add("theme-anim"); setTimeout(() => root.classList.remove("theme-anim"), 400); }
    root.dataset.theme = t;
    try { localStorage.setItem(KEY, t); } catch (e) { /* not saved, still works for this visit */ }
    const m = meta(); if (m) m.setAttribute("content", t === "light" ? "#f5f7fa" : "#0b0f14");
    const b = document.getElementById("themeBtn");
    if (b) { b.textContent = t === "light" ? "🌙" : "☀️"; b.setAttribute("aria-label", label(t)); b.title = label(t); }
  }

  function addButton() {
    if (document.getElementById("themeBtn")) return;
    const b = document.createElement("button");
    b.id = "themeBtn"; b.type = "button";
    b.addEventListener("click", () => apply(theme === "light" ? "dark" : "light", true));
    document.body.appendChild(b);
    apply(theme, false);
  }
  window.rmTheme = { get: () => theme, set: (t, animate) => apply(t === "light" ? "light" : "dark", animate) };
  // The home page has the settings panel with a Day/Night switch inside it, so no extra floating button there.
  const start = () => { if (!document.getElementById("fxPanel")) addButton(); };
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
