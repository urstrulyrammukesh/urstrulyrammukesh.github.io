/* Shared book engine for all "Clearly" books on this site.
   Each book folder has a def.js that sets window.BOOK_DEF before this script runs:
     { title: "C, Clearly", letter: "C", key: "c", parts: [...], ready: [...] }
   Pages: <body data-ch="3"> <main class="chapter"> ... with code in
     <figure class="code" data-file="x.py"><script type="text/x-python"> ... </script></figure>
*/
(() => {
  "use strict";
  const DEF = window.BOOK_DEF;
  if (!DEF) return;
  const PARTS = DEF.parts;
  const READY = new Set(DEF.ready);
  const file = n => (typeof n === "number" ? `ch${String(n).padStart(2, "0")}.html` : `app-${String(n).toLowerCase()}.html`);
  window.BOOK = { PARTS, READY, file, DEF };

  const flat = [];
  PARTS.forEach(p => p.ch.forEach(c => flat.push({ n: c[0], t: c[1], d: c[2], part: p })));
  const here = document.body.dataset.ch;
  const cur = flat.find(c => String(c.n) === here);

  /* ---------------- theme ---------------- */
  const root = document.documentElement;
  const savedTheme = (() => { try { return localStorage.getItem("cbook_theme"); } catch { return null; } })();
  if (savedTheme) root.dataset.theme = savedTheme;

  /* ---------------- layout: top bar + sidebar + main ---------------- */
  const main = document.querySelector("main");
  const top = document.createElement("header");
  top.className = "bk-top";
  top.innerHTML = `<button id="sideBtn" aria-label="Contents" aria-expanded="false">☰</button>
    <a class="brand" href="index.html"><i>${DEF.letter}</i>${DEF.title}</a><span class="grow"></span>
    <a class="btn" href="../../index.html#learn">📚 All books</a>
    <a class="btn" href="../../index.html#lab">⌨️ Lab</a>
    <button id="themeBtn" aria-label="Toggle dark mode">🌓</button>
    <button id="printBtn" title="Print or save as PDF">🖨️ PDF</button>`;
  const bar = document.createElement("div"); bar.className = "bk-progress";
  const wrap = document.createElement("div"); wrap.className = "bk-wrap";
  const side = document.createElement("nav"); side.className = "bk-side"; side.setAttribute("aria-label", "Book contents");
  side.innerHTML = `<a href="index.html"><span class="n">⌂</span>Cover &amp; contents</a>` + PARTS.map(p =>
    `<h4>${p.name}</h4>` + p.ch.map(([n, t]) => {
      const ok = READY.has(n);
      return `<a href="${ok ? file(n) : "#"}" class="${String(n) === here ? "on" : ""}${ok ? "" : " soon"}"${ok ? "" : ' aria-disabled="true" tabindex="-1"'}><span class="n">${n}</span>${t}</a>`;
    }).join("")).join("");
  const mainWrap = document.createElement("div"); mainWrap.className = "bk-main";
  main.parentNode.insertBefore(wrap, main);
  wrap.append(side, mainWrap); mainWrap.appendChild(main);
  document.body.prepend(bar, top);

  if (cur) {
    main.style.setProperty("--c1", cur.part.c1); main.style.setProperty("--c2", cur.part.c2);
    const i = flat.indexOf(cur);
    const prev = flat.slice(0, i).reverse().find(c => READY.has(c.n));
    const next = flat.slice(i + 1).find(c => READY.has(c.n));
    const pager = document.createElement("nav"); pager.className = "pager"; pager.setAttribute("aria-label", "Chapter navigation");
    pager.innerHTML = (prev ? `<a class="prev" href="${file(prev.n)}"><small>← Previous</small>${prev.n}. ${prev.t}</a>` : `<a class="prev" href="index.html"><small>← Back</small>Contents</a>`) +
      (next ? `<a class="next" href="${file(next.n)}"><small>Next →</small>${next.n}. ${next.t}</a>` : `<a class="next" href="../../index.html#learn"><small>Finished!</small>More books</a>`);
    main.appendChild(pager);
    document.title = `${cur.n}. ${cur.t} · ${DEF.title}`;
  }

  $("#sideBtn").onclick = () => { const o = document.body.classList.toggle("side-open"); $("#sideBtn").setAttribute("aria-expanded", o); };
  side.addEventListener("click", e => { if (e.target.closest("a")) document.body.classList.remove("side-open"); });
  $("#themeBtn").onclick = () => {
    const t = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = t; try { localStorage.setItem("cbook_theme", t); } catch {}
  };
  $("#printBtn").onclick = () => { document.querySelectorAll("details.ans").forEach(d => (d.open = true)); print(); };
  addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
  }, { passive: true });
  function $(s) { return document.querySelector(s); }

  /* ---------------- section numbers ---------------- */
  if (cur) {
    let k = 0;
    main.querySelectorAll("h2:not(.no-num)").forEach(h => {
      if (h.closest(".summary")) return;
      k++;
      if (!h.id) h.id = "s" + k;
      h.insertAdjacentHTML("afterbegin", `<span class="sn">${cur.n}.${k}</span>`);
    });
  }

  /* ---------------- languages: highlighting + Run in Lab ---------------- */
  const words = s => new Set(s.split(/\s+/).filter(Boolean));
  const C_KW = "auto break case char const continue default do double else enum extern float for goto if inline int long register restrict return short signed sizeof static struct switch typedef union unsigned void volatile while bool true false nullptr constexpr typeof static_assert alignas alignof thread_local _Bool _Generic _Atomic _Noreturn";
  const LANGS = {
    c: { lab: "c", ext: "c", kw: words(C_KW), ty: words("size_t ptrdiff_t int8_t int16_t int32_t int64_t uint8_t uint16_t uint32_t uint64_t intptr_t uintptr_t FILE errno_t wchar_t"),
         line: "//", block: true, pp: true, runnable: c => /\bint\s+main\s*\(/.test(c) },
    cpp: { lab: "cpp", ext: "cpp", kw: words(C_KW + " class public private protected template typename namespace using new delete virtual override final operator friend explicit noexcept try catch throw this mutable consteval constinit concept requires co_await co_return co_yield decltype static_cast dynamic_cast reinterpret_cast const_cast"),
           ty: words("std string vector map unordered_map set unordered_set pair tuple array deque queue stack priority_queue list unique_ptr shared_ptr optional variant string_view size_t int64_t uint64_t cout cin endl"),
           line: "//", block: true, pp: true, runnable: c => /\bint\s+main\s*\(/.test(c) },
    python: { lab: "python", ext: "py", kw: words("and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case None True False"),
              ty: words("int float str list dict set tuple bool len range print input sorted enumerate zip map filter sum min max abs type isinstance open self"),
              line: "#", block: false, pp: false, triple: true, runnable: () => true },
    java: { lab: "java", ext: "java", kw: words("abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for goto if implements import instanceof int interface long native new package private protected public return short static strictfp super switch synchronized this throw throws transient try void volatile while var record sealed permits yield true false null"),
            ty: words("String Integer Long Double Boolean Character Object List ArrayList LinkedList Map HashMap TreeMap Set HashSet TreeSet Deque ArrayDeque Queue PriorityQueue Arrays Collections Math System Scanner StringBuilder Optional Stream"),
            line: "//", block: true, pp: false, runnable: c => /static\s+void\s+main\s*\(/.test(c) },
    js: { lab: "js", ext: "js", kw: words("async await break case catch class const continue debugger default delete do else export extends finally for function if import in instanceof let new of return static super switch this throw try typeof var void while yield null undefined true false NaN Infinity"),
          ty: words("console Math JSON Array Object String Number Map Set Promise Date RegExp Symbol BigInt Error"),
          line: "//", block: true, pp: false, backtick: true, runnable: () => true },
  };
  const esc = s => s.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const reCache = {};
  function tokenRe(L) {
    const parts = [];
    const comments = [];
    if (L.block) comments.push("\\/\\*[\\s\\S]*?\\*\\/");
    comments.push(L.line === "#" ? "#[^\\n]*" : "\\/\\/[^\\n]*");
    parts.push(`(${comments.join("|")})`);
    const strs = [];
    if (L.triple) strs.push('"""[\\s\\S]*?"""', "'''[\\s\\S]*?'''");
    if (L.backtick) strs.push("`(?:\\\\.|[^`\\\\])*`");
    strs.push('"(?:\\\\.|[^"\\\\\\n])*"', "'(?:\\\\.|[^'\\\\\\n])*'");
    parts.push(`(${strs.join("|")})`);
    parts.push(L.pp ? "(^[ \\t]*#[ \\t]*\\w+)" : "(@\\w+)");          // preprocessor, or Python/Java decorators
    parts.push("(\\b\\d[\\w.]*\\b)");
    parts.push("(\\b[A-Za-z_$][\\w$]*\\b)(\\s*\\()?");
    return new RegExp(parts.join("|"), "gm");
  }
  function highlight(src, L) {
    const re = reCache[L.ext] = reCache[L.ext] || tokenRe(L);
    re.lastIndex = 0;
    let out = "", last = 0, m;
    while ((m = re.exec(src))) {
      if (m[0] === "") { re.lastIndex++; continue; }
      out += esc(src.slice(last, m.index));
      if (m[1]) out += `<span class="tok-c">${esc(m[1])}</span>`;
      else if (m[2]) out += `<span class="tok-s">${esc(m[2])}</span>`;
      else if (m[3]) out += `<span class="tok-p">${esc(m[3])}</span>`;
      else if (m[4]) out += `<span class="tok-n">${esc(m[4])}</span>`;
      else {
        const w = m[5];
        out += L.kw.has(w) ? `<span class="tok-k">${w}</span>` : L.ty.has(w) ? `<span class="tok-t">${w}</span>` : m[6] ? `<span class="tok-f">${w}</span>` : w;
        if (m[6]) out += esc(m[6]);
      }
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }
  document.querySelectorAll("figure.code").forEach(fig => {
    const s = fig.querySelector('script[type^="text/x-"]');
    if (!s) return;
    const key = s.type.slice("text/x-".length);
    const L = LANGS[key] || LANGS.c;
    const code = s.textContent.replace(/^\n/, "").replace(/\s+$/, "") + "\n";
    const name = fig.dataset.file || "snippet." + L.ext;
    const runnable = fig.dataset.check !== "none" && fig.dataset.expect !== "compile-error" && L.runnable(code);
    fig.innerHTML = `<div class="bar"><span class="dots"><i></i><i></i><i></i></span><span>${esc(name)}</span><span class="grow"></span>
      <button type="button" data-copy>Copy</button>${runnable ? '<button type="button" data-run>▶ Run in Lab</button>' : ""}</div>
      <pre><code>${highlight(code, L).split("\n").slice(0, -1).map((l, i) => `<span class="ln">${i + 1}</span>${l}`).join("\n")}</code></pre>`;
    fig.querySelector("[data-copy]").onclick = e => {
      navigator.clipboard?.writeText(code).then(() => { e.target.textContent = "Copied ✓"; setTimeout(() => (e.target.textContent = "Copy"), 1500); });
    };
    const run = fig.querySelector("[data-run]");
    if (run) run.onclick = () => openInLab(name, code, L.lab, fig.dataset.stdin || "");
  });

  /* Hand the code to the portfolio's Coding Lab (same site, same localStorage) and open it. */
  function openInLab(name, code, lang, stdin) {
    try {
      const files = JSON.parse(localStorage.getItem("rm_lab_files") || "null") || [];
      let f = files.find(x => x.name === name);
      if (f) { f.code = code; f.lang = lang; }
      else {
        f = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name, lang, code };
        if (files.length >= 40) files.shift();
        files.push(f);
      }
      localStorage.setItem("rm_lab_files", JSON.stringify(files));
      localStorage.setItem("rm_lab_activeFile", JSON.stringify(f.id));
      localStorage.setItem("rm_lab_tab", JSON.stringify("compiler"));
      localStorage.setItem("rm_lab_stdin", JSON.stringify(stdin.replace(/\\n/g, "\n")));
    } catch {}
    location.href = "../../index.html#lab";
  }
})();
