/* Coding Library + Practice Lab
   - Books: links to official free / openly licensed sources only (nothing re-hosted).
   - Code runs on public sandboxes, never on this site's server:
       Compiler Explorer (godbolt.org) first, Wandbox (wandbox.org) as a fallback.
       JavaScript runs in a Web Worker in the visitor's own browser, with a time limit.
*/
(() => {
  "use strict";
  const lab = document.getElementById("lab");
  if (!lab) return;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem("rm_lab_" + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem("rm_lab_" + k, JSON.stringify(v)); } catch {} },
  };

  /* ===================================================================== */
  /*  1. LIBRARY                                                           */
  /* ===================================================================== */
  const BOOKS = [
    ["C", "C, Clearly (my book)", "Ram Mukesh Yadav", "My own colourful C book: 28 chapters + 4 appendices, diagrams, runnable examples and exercises.", "Free · original", "books/c/index.html"],
    ["C", "Beej's Guide to C Programming", "Brian “Beej” Hall", "Friendly, practical C from zero: pointers, memory, files, the standard library.", "Free online + PDF · CC BY-NC-ND", "https://beej.us/guide/bgc/"],
    ["C", "Modern C", "Jens Gustedt", "C the modern way (C17/C23). The author offers a free PDF edition.", "Free PDF from the author", "https://gustedt.gitlabpages.inria.fr/modern-c/"],
    ["C", "C Programming (Wikibooks)", "Wikibooks contributors", "Open textbook covering the whole language with examples.", "CC BY-SA", "https://en.wikibooks.org/wiki/C_Programming"],
    ["C++", "C++, Clearly (my book)", "Ram Mukesh Yadav", "My modern C++20 book: references, RAII, STL, lambdas, templates, smart pointers and competitive programming.", "Free · original", "books/cpp/index.html"],
    ["C++", "LearnCpp.com", "Alex & contributors", "The best free step-by-step C++ course on the web, kept up to date.", "Free online", "https://www.learncpp.com/"],
    ["C++", "C++ Core Guidelines", "Stroustrup & Sutter (eds.)", "How to write safe, modern C++. Great once you know the basics.", "Open · MIT-style licence", "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"],
    ["Python", "Python, Clearly (my book)", "Ram Mukesh Yadav", "My Python book: 10 chapters from first program to classes and interview DSA patterns.", "Free · original", "books/python/index.html"],
    ["Python", "Think Python, 3rd ed.", "Allen B. Downey", "Learn to think like a programmer, using Python. Short chapters, many exercises.", "CC BY-NC-SA 4.0", "https://allendowney.github.io/ThinkPython/"],
    ["Python", "Automate the Boring Stuff with Python", "Al Sweigart", "Practical Python: files, web scraping, Excel, PDFs, automation.", "Free online · CC BY-NC-SA", "https://automatetheboringstuff.com/"],
    ["Python", "The Python Tutorial", "Python Software Foundation", "The official tutorial from python.org.", "PSF licence", "https://docs.python.org/3/tutorial/"],
    ["Rust", "The Rust Programming Language", "Klabnik, Nichols & community", "“The Book”: the official guide to Rust, ownership and borrowing.", "MIT / Apache-2.0", "https://doc.rust-lang.org/book/"],
    ["Rust", "Rust by Example", "Rust community", "Learn Rust through runnable examples.", "MIT / Apache-2.0", "https://doc.rust-lang.org/rust-by-example/"],
    ["Rust", "Rustlings", "Rust community", "Small exercises that get you reading and writing Rust.", "MIT", "https://github.com/rust-lang/rustlings"],
    ["JavaScript", "JavaScript, Clearly (my book)", "Ram Mukesh Yadav", "My JavaScript book: functions, objects, closures, classes, promises and async/await.", "Free · original", "books/js/index.html"],
    ["JavaScript", "Eloquent JavaScript, 4th ed.", "Marijn Haverbeke", "Modern JavaScript and programming in general, with an in-page sandbox.", "Free online · CC BY-NC 3.0", "https://eloquentjavascript.net/"],
    ["JavaScript", "MDN JavaScript Guide", "Mozilla & contributors", "The reference guide every web developer uses.", "CC BY-SA 2.5", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide"],
    ["JavaScript", "You Don't Know JS Yet", "Kyle Simpson", "Deep dive into how JavaScript really works.", "Free on GitHub · CC BY-NC-ND", "https://github.com/getify/You-Dont-Know-JS"],
    ["Java", "Java, Clearly (my book)", "Ram Mukesh Yadav", "My Java book: classes, interfaces, collections, generics, streams and DSA.", "Free · original", "books/java/index.html"],
    ["Java", "Think Java, 2nd ed.", "Downey & Mayfield", "Beginner-friendly Java, the same style as Think Python.", "CC BY-NC-SA 4.0", "https://greenteapress.com/wp/think-java-2e/"],
    ["Java", "Introduction to Programming Using Java", "David J. Eck", "A full university-level Java textbook.", "CC BY-NC-SA 4.0", "https://math.hws.edu/javanotes/"],
    ["Go", "A Tour of Go", "The Go team", "The official interactive Go tutorial.", "BSD-style licence", "https://go.dev/tour/"],
    ["Go", "Go by Example", "Mark McGranaghan & Eli Bendersky", "Go explained through short annotated programs.", "CC BY 3.0", "https://gobyexample.com/"],
    ["DSA", "Open Data Structures", "Pat Morin", "Lists, trees, heaps, hashing and graphs, with C++/Java/Python code.", "CC BY 2.5", "https://opendatastructures.org/"],
    ["DSA", "Algorithms", "Jeff Erickson", "University algorithms textbook (recursion, DP, graphs).", "CC BY 4.0", "https://jeffe.cs.illinois.edu/teaching/algorithms/"],
    ["DSA", "Competitive Programmer's Handbook", "Antti Laaksonen", "The classic CP book. Pair it with the CSES problem set.", "Free PDF from the author", "https://cses.fi/book/book.pdf"],
    ["DSA", "cp-algorithms", "e-maxx & community", "Huge collection of algorithms explained with C++ code.", "CC BY-SA 4.0", "https://cp-algorithms.com/"],
    ["DSA", "CSES Problem Set", "CSES", "300+ graded practice problems with an online judge.", "Free", "https://cses.fi/problemset/"],
    ["Security", "OWASP Top 10", "OWASP Foundation", "The 10 most critical web application security risks.", "CC BY-SA 4.0", "https://owasp.org/Top10/"],
    ["Security", "OWASP Web Security Testing Guide", "OWASP Foundation", "How web apps are tested, step by step.", "CC BY-SA 4.0", "https://owasp.org/www-project-web-security-testing-guide/"],
    ["Security", "OWASP Cheat Sheet Series", "OWASP Foundation", "Short, practical guides for building secure apps.", "CC BY-SA 4.0", "https://cheatsheetseries.owasp.org/"],
    ["Security", "picoCTF Primer", "picoCTF (Carnegie Mellon)", "Beginner's guide to CTFs: Linux, crypto, web, forensics.", "Free online", "https://primer.picoctf.org/"],
    ["Security", "OverTheWire: Bandit", "OverTheWire", "Learn Linux and security basics by playing a legal wargame.", "Free", "https://overthewire.org/wargames/bandit/"],
    ["Security", "Security Engineering, 3rd ed.", "Ross Anderson", "The classic security textbook. Chapters are free on the author's site.", "Free chapters from the author", "https://www.cl.cam.ac.uk/~rja14/book.html"],
    ["Security", "Beej's Guide to Network Programming", "Brian “Beej” Hall", "Sockets and networking in C: how the internet really talks.", "Free online + PDF · CC BY-NC-ND", "https://beej.us/guide/bgnet/"],
  ];
  const TOPICS = ["All", "C", "C++", "Python", "Rust", "JavaScript", "Java", "Go", "DSA", "Security"];
  function renderBooks(topic) {
    $("#libFilter").innerHTML = TOPICS.map(t => `<button type="button" data-t="${esc(t)}" class="${t === topic ? "on" : ""}" aria-pressed="${t === topic}">${esc(t)}</button>`).join("");
    $("#books").innerHTML = BOOKS.filter(b => topic === "All" || b[0] === topic).map(([lang, title, by, desc, lic, url]) => `
      <article class="book">
        <span class="bk-lang">${esc(lang)}</span>
        <h3>${esc(title)}</h3>
        <p><span style="color:var(--text)">${esc(by)}</span> · ${esc(desc)}</p>
        <span class="bk-lic">✓ ${esc(lic)}</span>
        <a class="bk-open" href="${esc(url)}" target="_blank" rel="noopener">Open ↗</a>
      </article>`).join("");
  }
  $("#libFilter").addEventListener("click", e => { const b = e.target.closest("button"); if (b) renderBooks(b.dataset.t); });
  renderBooks("All");

  /* ===================================================================== */
  /*  2. RUNNER                                                            */
  /* ===================================================================== */
  const LANGS = {
    c:      { label: "C (gcc 13)",            gb: "cg132",     gbArgs: "-O2 -lm",                         wb: "gcc-13.2.0-c",     wbArgs: "-O2\n-lm" },
    cpp:    { label: "C++17 (g++ 13)",        gb: "g132",      gbArgs: "-O2 -std=c++17",                  wb: "gcc-13.2.0",       wbArgs: "-O2\n-std=c++17" },
    python: { label: "Python 3.12",           gb: "python312", gbArgs: "",                                wb: "cpython-3.12.16",  wbArgs: "" },
    rust:   { label: "Rust 1.82",             gb: "r1820",     gbArgs: "-C opt-level=1 --edition=2021",   wb: "rust-1.82.0",      wbArgs: "--edition=2021" },
    java:   { label: "Java 21",               gb: "java2101",  gbArgs: "",                                wb: "openjdk-jdk-21+35", wbArgs: "" },
    go:     { label: "Go 1.23",               gb: "gl1238",    gbArgs: "",                                wb: "go-1.23.12",       wbArgs: "" },
    js:     { label: "JavaScript (browser)",  local: true },
  };
  const MAX_CODE = 60000, MAX_STDIN = 50000, MAX_OUT = 30000;
  const stripAnsi = s => String(s || "").replace(/\x1b\[[0-9;]*[A-Za-z]/g, "").replace(/\/app\/output\.s|<source>/g, "main");
  const joinText = arr => (arr || []).map(x => x.text).join("\n");
  // The sandboxes save Java as prog.java / example.java, so a top-level "public class" would not compile.
  const prepJava = code => code.replace(/^(\s*)public\s+((?:final\s+|abstract\s+)*class\s)/gm, "$1$2");

  class NetErr extends Error {}
  async function postJSON(url, body, ms) {
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), ms);
    try {
      const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body), signal: ac.signal });
      if (!r.ok) throw new NetErr("HTTP " + r.status);
      return await r.json();
    } catch (e) {
      throw e instanceof NetErr ? e : new NetErr(e.name === "AbortError" ? "timed out" : "network error");
    } finally { clearTimeout(timer); }
  }

  async function viaGodbolt(L, code, stdin) {
    const d = await postJSON(`https://godbolt.org/api/compiler/${L.gb}/compile`, {
      source: code,
      options: { userArguments: L.gbArgs, executeParameters: { args: [], stdin }, compilerOptions: { executorRequest: true },
                 filters: { execute: true }, tools: [], libraries: [] },
      allowStoreCodeDebug: false,
    }, 45000);
    if (!d || d.error) throw new NetErr(d && d.error || "bad reply");
    const b = d.buildResult || {};
    if (!d.didExecute) {
      const msg = stripAnsi(joinText(b.stderr) || joinText(d.stderr) || joinText(b.stdout)) || "Build failed.";
      if (/compiler-explorer|execution.*(disabled|unavailable)|queue/i.test(msg) && !/error/i.test(msg)) throw new NetErr(msg);
      return { compileErr: msg, stdout: "", stderr: "", exit: b.code ?? 1, backend: "Compiler Explorer" };
    }
    return { compileErr: "", stdout: stripAnsi(joinText(d.stdout) + (d.stdout && d.stdout.length ? "\n" : "")), stderr: stripAnsi(joinText(d.stderr)),
             exit: d.code, timedOut: !!d.timedOut, truncated: !!d.truncated, backend: "Compiler Explorer" };
  }
  async function viaWandbox(L, code, stdin) {
    const d = await postJSON("https://wandbox.org/api/compile.json", { compiler: L.wb, code, stdin, "compiler-option-raw": L.wbArgs, save: false }, 90000);
    if (!d || d.status === undefined) throw new NetErr("bad reply");
    const ce = stripAnsi(d.compiler_error);
    const ran = d.program_output !== undefined || d.program_error !== undefined;
    if (ce && !ran && String(d.status) !== "0") return { compileErr: ce, stdout: "", stderr: "", exit: +d.status, backend: "Wandbox" };
    return { compileErr: "", stdout: d.program_output || "", stderr: stripAnsi(d.program_error || ""), exit: +d.status,
             timedOut: String(d.status) === "137" || /Killed|SIGKILL/.test(d.signal || ""), signal: d.signal, backend: "Wandbox" };
  }

  /* JavaScript: a throwaway Web Worker in the visitor's browser, killed after 5 s. */
  const JS_WORKER = `
    self.onmessage = (e) => {
      const { code, stdin } = e.data; const out = []; let size = 0;
      const show = (v) => { if (typeof v === "string") return v; try { return typeof v === "object" ? JSON.stringify(v) : String(v); } catch (_) { return String(v); } };
      const push = (k, a) => { if (size > 30000) return; const s = a.map(show).join(" "); size += s.length; out.push([k, s]); };
      const con = { log: (...a) => push("o", a), info: (...a) => push("o", a), debug: (...a) => push("o", a), warn: (...a) => push("e", a), error: (...a) => push("e", a), table: (...a) => push("o", a) };
      const lines = stdin.split("\\n"); let li = 0;
      const readline = () => (li < lines.length ? lines[li++] : null);
      let exit = 0;
      // Track timers so async programs (setTimeout, promises that wait on timers) finish before we report.
      const realST = self.setTimeout.bind(self), realCT = self.clearTimeout.bind(self);
      const realSI = self.setInterval.bind(self), realCI = self.clearInterval.bind(self);
      const pending = new Set();
      const guard = (fn, args) => { try { fn(...args); } catch (err) { push("e", [String(err)]); exit = 1; } };
      const st = (fn, ms, ...args) => { const id = realST(() => { pending.delete(id); guard(fn, args); }, ms); pending.add(id); return id; };
      const ct = (id) => { pending.delete(id); realCT(id); };
      const si = (fn, ms, ...args) => { const id = realSI(() => guard(fn, args), ms); pending.add(id); return id; };
      const ci = (id) => { pending.delete(id); realCI(id); };
      self.onunhandledrejection = (ev) => { push("e", ["Uncaught (in promise) " + String(ev.reason)]); exit = 1; };
      try { const r = new Function("console", "input", "readline", "prompt", "setTimeout", "clearTimeout", "setInterval", "clearInterval", code)
                    (con, stdin, readline, readline, st, ct, si, ci);
            if (r && typeof r.then === "function") r.catch((err) => { push("e", [String(err)]); exit = 1; }); }
      catch (err) { push("e", [String(err)]); exit = 1; }
      const finish = () => { if (pending.size === 0) self.postMessage({ out, exit }); else realST(finish, 10); };
      realST(finish, 0);                      // microtasks run first, then we wait for pending timers
    };`;
  let jsWorkerURL = null;
  function runLocalJS(code, stdin) {
    return new Promise(resolve => {
      if (typeof Worker === "undefined") return resolve({ compileErr: "", stdout: "", stderr: "Web Workers are not available in this browser.", exit: 1, backend: "browser" });
      jsWorkerURL = jsWorkerURL || URL.createObjectURL(new Blob([JS_WORKER], { type: "text/javascript" }));
      const w = new Worker(jsWorkerURL);
      const kill = setTimeout(() => { w.terminate(); resolve({ compileErr: "", stdout: "", stderr: "", exit: 124, timedOut: true, backend: "browser" }); }, 5000);
      w.onmessage = e => {
        clearTimeout(kill); w.terminate();
        const o = e.data.out;
        resolve({ compileErr: "", stdout: o.filter(x => x[0] === "o").map(x => x[1] + "\n").join(""), stderr: o.filter(x => x[0] === "e").map(x => x[1]).join("\n"), exit: e.data.exit, backend: "browser" });
      };
      w.onerror = e => { e.preventDefault(); clearTimeout(kill); w.terminate(); resolve({ compileErr: String(e.message || "Syntax error"), stdout: "", stderr: "", exit: 1, backend: "browser" }); };
      w.postMessage({ code, stdin });
    });
  }

  // One remote request at a time from this page, to be fair to the free sandboxes.
  let queue = Promise.resolve();
  function run(lang, code, stdin = "") {
    const L = LANGS[lang];
    if (code.length > MAX_CODE) return Promise.resolve({ compileErr: `Code is too long (max ${MAX_CODE / 1000}k characters).`, exit: 1 });
    if (stdin.length > MAX_STDIN) return Promise.resolve({ compileErr: `Input is too long (max ${MAX_STDIN / 1000}k characters).`, exit: 1 });
    if (L.local) return runLocalJS(code, stdin);
    if (lang === "java") code = prepJava(code);
    const job = queue.then(async () => {
      try { return await viaGodbolt(L, code, stdin); }
      catch (e1) {
        try { const r = await viaWandbox(L, code, stdin); r.note = `Compiler Explorer ${e1.message}, used Wandbox instead.`; return r; }
        catch (e2) { return { netErr: `Could not reach the online sandboxes (Compiler Explorer: ${e1.message}; Wandbox: ${e2.message}). Check your internet and try again in a minute.` }; }
      }
    });
    queue = job.catch(() => {});
    return job;
  }

  function renderResult(pre, r, ms) {
    const cut = s => (s.length > MAX_OUT ? s.slice(0, MAX_OUT) + "\n… output cut off …" : s);
    let h = "";
    if (r.netErr) h = `<span class="e">✖ ${esc(r.netErr)}</span>`;
    else if (r.compileErr) h = `<span class="e">✖ Compile error\n\n${esc(cut(r.compileErr))}</span>`;
    else {
      h = r.stdout ? esc(cut(r.stdout)) : `<span class="s">(no output)</span>\n`;
      if (r.stderr) h += `\n<span class="w">${esc(cut(r.stderr))}</span>\n`;
      if (r.timedOut) h += `\n<span class="e">⏱ Time limit exceeded: the program ran too long (infinite loop?) and was stopped.</span>`;
      else if (r.exit && r.exit !== 0) h += `\n<span class="e">Process exited with code ${esc(r.exit)}</span>`;
      else h += `\n<span class="ok">✔ Exited normally</span>`;
    }
    if (r.note) h += `\n<span class="s">ℹ ${esc(r.note)}</span>`;
    pre.innerHTML = h;
    return `${r.backend ? "ran on " + r.backend : ""}${ms ? ` · ${(ms / 1000).toFixed(1)}s` : ""}`;
  }

  /* ===================================================================== */
  /*  3. EDITOR (textarea + line numbers, Tab indents, Ctrl/⌘+Enter runs)  */
  /* ===================================================================== */
  function makeEditor(host, onRun) {
    host.innerHTML = '<div class="gut" aria-hidden="true">1</div><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Code editor. Press Escape then Tab to move focus out."></textarea>';
    const gut = host.firstChild, ta = host.lastChild;
    let n = 0, escaped = false, onChange = () => {};
    const sync = () => {
      const c = ta.value.split("\n").length;
      if (c !== n) { n = c; gut.textContent = Array.from({ length: c }, (_, i) => i + 1).join("\n") + "\n\n"; }
      gut.scrollTop = ta.scrollTop;
    };
    const insert = s => { ta.focus(); if (!document.execCommand || !document.execCommand("insertText", false, s)) ta.setRangeText(s, ta.selectionStart, ta.selectionEnd, "end"); sync(); onChange(); };
    ta.addEventListener("input", () => { sync(); onChange(); });
    ta.addEventListener("scroll", () => { gut.scrollTop = ta.scrollTop; });
    ta.addEventListener("keydown", e => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); onRun(); return; }
      if (e.key === "Escape") { escaped = true; return; }
      if (e.key === "Tab" && !escaped && !e.shiftKey) { e.preventDefault(); insert("    "); return; }
      escaped = false;
      if (e.key === "Enter" && !e.shiftKey) {
        const before = ta.value.slice(0, ta.selectionStart);
        const line = before.slice(before.lastIndexOf("\n") + 1);
        let ind = (line.match(/^[ \t]*/) || [""])[0];
        if (/[{:([]\s*$/.test(line)) ind += "    ";
        e.preventDefault(); insert("\n" + ind);
      }
    });
    return {
      get value() { return ta.value; },
      set value(v) { ta.value = v; ta.scrollTop = 0; sync(); },
      set onChange(f) { onChange = f; },
      ta,
    };
  }

  /* ===================================================================== */
  /*  4. COMPILER TAB                                                      */
  /* ===================================================================== */
  const HELLO = {
    c: `#include <stdio.h>

int main(void) {
    char name[64];
    printf("Enter your name: ");
    if (scanf("%63s", name) != 1) return 0;
    printf("\\nHello, %s! Welcome to the lab.\\n", name);
    for (int i = 1; i <= 5; i++)
        printf("%d^2 = %d\\n", i, i * i);
    return 0;
}
`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string name;
    cout << "Enter your name: ";
    cin >> name;
    cout << "\\nHello, " << name << "! Welcome to the lab.\\n";
    vector<int> v = {5, 2, 9, 1, 7};
    sort(v.begin(), v.end());
    for (int x : v) cout << x << ' ';
    cout << '\\n';
}
`,
    python: `name = input("Enter your name: ")
print(f"\\nHello, {name}! Welcome to the lab.")

squares = [i * i for i in range(1, 6)]
print("squares:", squares)
print("binary of 42:", bin(42))
`,
    rust: `use std::io::{self, BufRead};

fn main() {
    println!("Enter your name: ");
    let name = io::stdin().lock().lines().next()
        .and_then(|l| l.ok()).unwrap_or_default();
    println!("Hello, {}! Welcome to the lab.", name.trim());

    let v: Vec<u64> = (1..=5).map(|i| i * i).collect();
    println!("squares: {:?}", v);
}
`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter your name: ");
        String name = sc.hasNext() ? sc.next() : "friend";
        System.out.println("\\nHello, " + name + "! Welcome to the lab.");
        int[] a = {5, 2, 9, 1, 7};
        Arrays.sort(a);
        System.out.println(Arrays.toString(a));
    }
}
`,
    go: `package main

import "fmt"

func main() {
	var name string
	fmt.Print("Enter your name: ")
	fmt.Scan(&name)
	fmt.Printf("\\nHello, %s! Welcome to the lab.\\n", name)
	for i := 1; i <= 5; i++ {
		fmt.Printf("%d^2 = %d\\n", i, i*i)
	}
}
`,
    js: `// stdin is in the variable \`input\`; readline() gives one line at a time.
const name = readline() || "friend";
console.log("Hello, " + name + "! Welcome to the lab.");

const squares = [1, 2, 3, 4, 5].map(x => x * x);
console.log("squares:", squares);
console.log("42 in binary:", (42).toString(2));
`,
  };
  const langOptions = Object.entries(LANGS).map(([k, v]) => `<option value="${k}">${esc(v.label)}</option>`).join("");
  const cLang = $("#cLang"), cRun = $("#cRun"), cOut = $("#cOut"), cStatus = $("#cStatus"), cIn = $("#cIn");
  cLang.innerHTML = langOptions;
  const cEd = makeEditor($("#cEd"), () => compileRun());

  /* ---- My files: many named files, saved in this browser (localStorage) ---- */
  const EXT = { c: "c", cpp: "cpp", python: "py", rust: "rs", java: "java", go: "go", js: "js" };
  const EXT2LANG = { c: "c", h: "c", cpp: "cpp", cc: "cpp", cxx: "cpp", hpp: "cpp", py: "python", rs: "rust", java: "java", go: "go", js: "js", mjs: "js" };
  const MAX_FILES = 40, NAME_RE = /^[A-Za-z0-9][A-Za-z0-9 _.-]{0,39}$/;
  const extOf = n => (n.match(/\.([A-Za-z0-9]+)$/) || [])[1]?.toLowerCase() || "";
  const withExt = (n, lang) => n.replace(/\.[A-Za-z0-9]+$/, "") + "." + EXT[lang];
  let files = store.get("files", null);
  if (!Array.isArray(files) || !files.length) {
    // first visit (or upgrade from the old one-file-per-language version)
    const l0 = LANGS[store.get("lang")] ? store.get("lang") : "cpp";
    files = [{ id: Date.now().toString(36), name: l0 === "java" ? "Main.java" : "main." + EXT[l0], lang: l0, code: store.get("code_" + l0, HELLO[l0]) }];
  }
  let activeId = store.get("activeFile", files[0].id);
  if (!files.some(f => f.id === activeId)) activeId = files[0].id;
  const active = () => files.find(f => f.id === activeId);
  let saveT;
  const saveFiles = (now) => { clearTimeout(saveT); const go = () => { store.set("files", files); store.set("activeFile", activeId); }; now ? go() : (saveT = setTimeout(go, 300)); };
  const uniqueName = (base, skipId) => {
    if (!files.some(f => f.id !== skipId && f.name.toLowerCase() === base.toLowerCase())) return base;
    const m = base.match(/^(.*?)(\.[^.]+)?$/);
    for (let i = 2; ; i++) { const n = `${m[1]}-${i}${m[2] || ""}`; if (!files.some(f => f.id !== skipId && f.name.toLowerCase() === n.toLowerCase())) return n; }
  };
  const fileTabs = $("#fileTabs"), fNote = $("#fileNote");
  const note = (msg, bad) => { fNote.textContent = msg; fNote.style.color = bad ? "var(--t-red)" : ""; clearTimeout(note.t); note.t = setTimeout(() => (fNote.textContent = ""), 3500); };

  function renderFiles() {
    fileTabs.innerHTML = files.map(f => `<div class="ftab${f.id === activeId ? " on" : ""}" role="tab" aria-selected="${f.id === activeId}" data-id="${f.id}">
        <button type="button" class="fname" data-act="open" title="Open ${esc(f.name)} · double-click to rename">${esc(f.name)}</button>
        ${f.id === activeId ? `<button type="button" class="fico" data-act="rename" title="Rename" aria-label="Rename ${esc(f.name)}">✎</button>` : ""}
        <button type="button" class="fico" data-act="del" title="Delete" aria-label="Delete ${esc(f.name)}">×</button></div>`).join("");
    const f = active();
    $("#cFile").textContent = f.name;
    cLang.value = f.lang;
  }
  function openFile(id) {
    const f = files.find(x => x.id === id); if (!f) return;
    activeId = id; cEd.value = f.code; renderFiles(); saveFiles(true);
  }
  function newFile(lang = cLang.value, code = HELLO[lang], name) {
    if (files.length >= MAX_FILES) { note(`You can keep up to ${MAX_FILES} files. Delete one first.`, true); return null; }
    const f = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), lang, code,
                name: uniqueName(name || (lang === "java" ? "Main.java" : `untitled.${EXT[lang]}`)) };
    files.push(f); openFile(f.id);
    return f;
  }
  function renameFile(id) {
    const f = files.find(x => x.id === id); if (!f) return;
    const tab = fileTabs.querySelector(`[data-id="${id}"]`);
    const inp = document.createElement("input");
    inp.className = "frename"; inp.value = f.name; inp.maxLength = 40; inp.setAttribute("aria-label", "New file name");
    tab.querySelector(".fname").replaceWith(inp);
    inp.focus(); inp.setSelectionRange(0, f.name.lastIndexOf(".") > 0 ? f.name.lastIndexOf(".") : f.name.length);
    let done = false;
    const finish = (save) => {
      if (done) return; done = true;
      let n = inp.value.trim();
      if (save && n && n !== f.name) {
        if (!extOf(n)) n += "." + EXT[f.lang];
        if (!NAME_RE.test(n)) { note("Use letters, numbers, space, _ - . (max 40 characters).", true); }
        else if (files.some(x => x.id !== id && x.name.toLowerCase() === n.toLowerCase())) { note(`A file named ${n} already exists.`, true); }
        else {
          f.name = n;
          const l = EXT2LANG[extOf(n)];
          if (l && l !== f.lang) { f.lang = l; note(`Language switched to ${LANGS[l].label}.`); } else note(`Renamed to ${n}`);
          saveFiles(true);
        }
      }
      renderFiles();
    };
    inp.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); finish(true); } if (e.key === "Escape") { e.preventDefault(); finish(false); } });
    inp.addEventListener("blur", () => finish(true));
  }
  function deleteFile(id) {
    const f = files.find(x => x.id === id); if (!f) return;
    if (!confirm(`Delete ${f.name}? This cannot be undone.`)) return;
    files = files.filter(x => x.id !== id);
    if (!files.length) files.push({ id: Date.now().toString(36), name: "main.cpp", lang: "cpp", code: HELLO.cpp });
    if (activeId === id) activeId = files[Math.max(0, files.length - 1)].id;
    openFile(activeId); note(`Deleted ${f.name}`);
  }
  fileTabs.addEventListener("click", e => {
    const b = e.target.closest("button[data-act]"); if (!b) return;
    const id = b.closest(".ftab").dataset.id;
    if (b.dataset.act === "open") openFile(id);
    else if (b.dataset.act === "rename") renameFile(id);
    else if (b.dataset.act === "del") deleteFile(id);
  });
  fileTabs.addEventListener("dblclick", e => { const t = e.target.closest(".ftab"); if (t && !e.target.closest("input")) renameFile(t.dataset.id); });
  $("#fileNew").onclick = () => { const f = newFile(); if (f) { renameFile(f.id); } };
  $("#fileRename").onclick = () => renameFile(activeId);
  $("#fileDown").onclick = () => {
    const f = active();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([f.code], { type: "text/plain" }));
    a.download = f.name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
  const upl = $("#fileUpload");
  $("#fileOpen").onclick = () => upl.click();
  upl.onchange = () => {
    const file = upl.files && upl.files[0]; upl.value = "";
    if (!file) return;
    const l = EXT2LANG[extOf(file.name)];
    if (!l) { note("Only .c .cpp .py .rs .java .go .js files can be opened.", true); return; }
    if (file.size > MAX_CODE) { note(`That file is too big (max ${MAX_CODE / 1000} KB).`, true); return; }
    file.text().then(t => {
      const n = NAME_RE.test(file.name) ? file.name : withExt("imported", l);
      if (newFile(l, t, n)) note(`Opened ${file.name}`);
    }).catch(() => note("Could not read that file.", true));
  };

  cEd.onChange = () => { const f = active(); f.code = cEd.value; saveFiles(); };
  cLang.onchange = () => {
    // changing the language of the open file also fixes its extension
    const f = active(), l = cLang.value;
    const blank = !f.code.trim() || Object.values(HELLO).includes(f.code);
    f.lang = l; f.name = uniqueName(l === "java" && /^main\.\w+$/i.test(f.name) ? "Main.java" : withExt(f.name, l), f.id);
    if (blank) { f.code = HELLO[l]; cEd.value = f.code; }
    renderFiles(); saveFiles(true);
  };
  $("#cReset").onclick = () => {
    const f = active();
    if (f.code !== HELLO[f.lang] && !confirm(`Replace the code in ${f.name} with the example?`)) return;
    f.code = HELLO[f.lang]; cEd.value = f.code; saveFiles(true);
  };
  cIn.value = store.get("stdin", "Ram");
  cIn.oninput = () => store.set("stdin", cIn.value);
  openFile(activeId);

  let busy = false, lastRun = 0;
  async function compileRun() {
    if (busy) return;
    const wait = 1500 - (Date.now() - lastRun);
    if (wait > 0) { cStatus.textContent = "slow down a little…"; return; }
    busy = true; lastRun = Date.now(); cRun.disabled = true;
    const f = active();
    f.code = cEd.value; saveFiles(true);
    cStatus.className = "lab-status busy"; cStatus.textContent = LANGS[f.lang].local ? "running in your browser" : "compiling & running in a remote sandbox";
    cOut.innerHTML = `<span class="s">$ run ${esc(f.name)}</span>\n`;
    const t0 = performance.now();
    const r = await run(f.lang, f.code, cIn.value);
    cStatus.className = "lab-status";
    cStatus.textContent = renderResult(cOut, r, performance.now() - t0);
    busy = false; cRun.disabled = false;
  }
  cRun.onclick = compileRun;

  /* ===================================================================== */
  /*  5. DSA PRACTICE                                                      */
  /* ===================================================================== */
  // Starter code by input shape: str = one line; arr = n, then n numbers; arrk = n k, then n numbers; int = one number.
  const STARTER = {
    c: {
      str: `#include <stdio.h>\n#include <string.h>\n\nchar s[200005];\n\nint main(void) {\n    if (!fgets(s, sizeof s, stdin)) return 0;\n    s[strcspn(s, "\\r\\n")] = '\\0';\n    int n = strlen(s);\n\n    // TODO: solve using s (length n)\n\n    printf("%s\\n", s);\n    return 0;\n}\n`,
      arr: `#include <stdio.h>\n\nlong long a[200005];\n\nint main(void) {\n    int n;\n    scanf("%d", &n);\n    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);\n\n    long long ans = 0;\n    // TODO: compute ans\n\n    printf("%lld\\n", ans);\n    return 0;\n}\n`,
      arrk: `#include <stdio.h>\n\nlong long a[200005];\n\nint main(void) {\n    int n; long long k;\n    scanf("%d %lld", &n, &k);\n    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);\n\n    // TODO: solve and print the answer\n\n    printf("%d\\n", -1);\n    return 0;\n}\n`,
      int: `#include <stdio.h>\n\nint main(void) {\n    long long n;\n    scanf("%lld", &n);\n\n    long long ans = 0;\n    // TODO: compute ans\n\n    printf("%lld\\n", ans);\n    return 0;\n}\n`,
    },
    cpp: {
      str: `#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    string s;\n    getline(cin, s);\n\n    // TODO: solve using s\n\n    cout << s << "\\n";\n}\n`,
      arr: `#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<long long> a(n);\n    for (auto &x : a) cin >> x;\n\n    long long ans = 0;\n    // TODO: compute ans\n\n    cout << ans << "\\n";\n}\n`,
      arrk: `#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    int n; long long k;\n    cin >> n >> k;\n    vector<long long> a(n);\n    for (auto &x : a) cin >> x;\n\n    // TODO: solve and print the answer\n\n    cout << -1 << "\\n";\n}\n`,
      int: `#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n\n    long long ans = 0;\n    // TODO: compute ans\n\n    cout << ans << "\\n";\n}\n`,
    },
    python: {
      str: `s = input()\n\n# TODO: solve using s\n\nprint(s)\n`,
      arr: `import sys\n\ndata = sys.stdin.read().split()\nn = int(data[0])\na = list(map(int, data[1:1 + n]))\n\nans = 0\n# TODO: compute ans\n\nprint(ans)\n`,
      arrk: `import sys\n\ndata = sys.stdin.read().split()\nn, k = int(data[0]), int(data[1])\na = list(map(int, data[2:2 + n]))\n\n# TODO: solve and print the answer\n\nprint(-1)\n`,
      int: `n = int(input())\n\nans = 0\n# TODO: compute ans\n\nprint(ans)\n`,
    },
    rust: {
      str: `use std::io::{self, Read};\n\nfn main() {\n    let mut input = String::new();\n    io::stdin().read_to_string(&mut input).unwrap();\n    let s = input.lines().next().unwrap_or("");\n\n    // TODO: solve using s\n\n    println!("{}", s);\n}\n`,
      arr: `use std::io::{self, Read};\n\nfn main() {\n    let mut input = String::new();\n    io::stdin().read_to_string(&mut input).unwrap();\n    let mut it = input.split_ascii_whitespace().map(|x| x.parse::<i64>().unwrap());\n    let n = it.next().unwrap() as usize;\n    let a: Vec<i64> = (0..n).map(|_| it.next().unwrap()).collect();\n\n    let ans: i64 = 0;\n    // TODO: compute ans\n\n    println!("{}", ans);\n}\n`,
      arrk: `use std::io::{self, Read};\n\nfn main() {\n    let mut input = String::new();\n    io::stdin().read_to_string(&mut input).unwrap();\n    let mut it = input.split_ascii_whitespace().map(|x| x.parse::<i64>().unwrap());\n    let n = it.next().unwrap() as usize;\n    let k = it.next().unwrap();\n    let a: Vec<i64> = (0..n).map(|_| it.next().unwrap()).collect();\n\n    // TODO: solve and print the answer\n\n    println!("{}", -1);\n}\n`,
      int: `use std::io::{self, Read};\n\nfn main() {\n    let mut input = String::new();\n    io::stdin().read_to_string(&mut input).unwrap();\n    let n: u64 = input.trim().parse().unwrap();\n\n    let ans: u64 = 0;\n    // TODO: compute ans\n\n    println!("{}", ans);\n}\n`,
    },
    java: {
      str: `import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String s = br.readLine();\n        if (s == null) s = "";\n\n        // TODO: solve using s\n\n        System.out.println(s);\n    }\n}\n`,
      arr: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        long[] a = new long[n];\n        for (int i = 0; i < n; i++) a[i] = sc.nextLong();\n\n        long ans = 0;\n        // TODO: compute ans\n\n        System.out.println(ans);\n    }\n}\n`,
      arrk: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        long k = sc.nextLong();\n        long[] a = new long[n];\n        for (int i = 0; i < n; i++) a[i] = sc.nextLong();\n\n        // TODO: solve and print the answer\n\n        System.out.println(-1);\n    }\n}\n`,
      int: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        long n = sc.nextLong();\n\n        long ans = 0;\n        // TODO: compute ans\n\n        System.out.println(ans);\n    }\n}\n`,
    },
    go: {
      str: `package main\n\nimport (\n\t"bufio"\n\t"fmt"\n\t"os"\n\t"strings"\n)\n\nfunc main() {\n\tr := bufio.NewReader(os.Stdin)\n\ts, _ := r.ReadString('\\n')\n\ts = strings.TrimRight(s, "\\r\\n")\n\n\t// TODO: solve using s\n\n\tfmt.Println(s)\n}\n`,
      arr: `package main\n\nimport (\n\t"bufio"\n\t"fmt"\n\t"os"\n)\n\nfunc main() {\n\tr := bufio.NewReader(os.Stdin)\n\tvar n int\n\tfmt.Fscan(r, &n)\n\ta := make([]int64, n)\n\tfor i := range a {\n\t\tfmt.Fscan(r, &a[i])\n\t}\n\n\tvar ans int64 = 0\n\t// TODO: compute ans\n\n\tfmt.Println(ans)\n}\n`,
      arrk: `package main\n\nimport (\n\t"bufio"\n\t"fmt"\n\t"os"\n)\n\nfunc main() {\n\tr := bufio.NewReader(os.Stdin)\n\tvar n int\n\tvar k int64\n\tfmt.Fscan(r, &n, &k)\n\ta := make([]int64, n)\n\tfor i := range a {\n\t\tfmt.Fscan(r, &a[i])\n\t}\n\t_ = k\n\n\t// TODO: solve and print the answer\n\n\tfmt.Println(-1)\n}\n`,
      int: `package main\n\nimport "fmt"\n\nfunc main() {\n\tvar n int64\n\tfmt.Scan(&n)\n\n\tvar ans int64 = 0\n\t// TODO: compute ans\n\n\tfmt.Println(ans)\n}\n`,
    },
    js: {
      str: `const s = readline() ?? "";\n\n// TODO: solve using s\n\nconsole.log(s);\n`,
      arr: `const data = input.trim().split(/\\s+/).map(Number);\nconst n = data[0];\nconst a = data.slice(1, 1 + n);\n\nlet ans = 0;\n// TODO: compute ans\n\nconsole.log(ans);\n`,
      arrk: `const data = input.trim().split(/\\s+/).map(Number);\nconst [n, k] = data;\nconst a = data.slice(2, 2 + n);\n\n// TODO: solve and print the answer\n\nconsole.log(-1);\n`,
      int: `const n = Number(input.trim());\n\nlet ans = 0;\n// TODO: compute ans\n\nconsole.log(ans);\n`,
    },
  };

  const PROBLEMS = [
    { id: "sum", title: "Sum of Array", lvl: "Easy", shape: "arr",
      text: "Given <b>n</b> integers, print their sum.",
      fmt: "Input: first line n (1 ≤ n ≤ 10⁵), second line n integers (|aᵢ| ≤ 10⁹).\nOutput: the sum.",
      hint: "The sum can reach 10¹⁴, which does not fit in a 32-bit int. Use long long / i64 / long.",
      tests: [["5\n1 2 3 4 5", "15"], ["3\n-1 -2 10", "7"], ["4\n1000000000 1000000000 1000000000 1000000000", "4000000000"]] },
    { id: "rev", title: "Reverse a String", lvl: "Easy", shape: "str",
      text: "Read one line and print it reversed.",
      fmt: "Input: one line s (may contain spaces, ASCII only).\nOutput: s reversed.",
      hint: "Two pointers: swap s[i] and s[n-1-i] until they meet.",
      tests: [["hello", "olleh"], ["NIT Srinagar", "raganirS TIN"], ["a", "a"]] },
    { id: "pal", title: "Palindrome Check", lvl: "Easy", shape: "str",
      text: "Print <b>YES</b> if the word reads the same forwards and backwards, otherwise <b>NO</b>.",
      fmt: "Input: one lowercase word.\nOutput: YES or NO.",
      hint: "Compare s[i] with s[n-1-i] for every i < n/2.",
      tests: [["racecar", "YES"], ["hello", "NO"], ["abba", "YES"], ["ab", "NO"]] },
    { id: "par", title: "Valid Parentheses", lvl: "Easy", shape: "str",
      text: "A string has only the characters <code>()[]{}</code>. Print <b>YES</b> if every bracket is closed in the right order, otherwise <b>NO</b>.",
      fmt: "Input: one line of brackets.\nOutput: YES or NO.",
      hint: "Push opening brackets on a stack. On a closing bracket, the top of the stack must be its partner.",
      tests: [["()[]{}", "YES"], ["([)]", "NO"], ["{[()]}", "YES"], ["((", "NO"], ["]", "NO"]] },
    { id: "kad", title: "Maximum Subarray", lvl: "Medium", shape: "arr",
      text: "Find the largest sum of a non-empty contiguous subarray.",
      fmt: "Input: n, then n integers.\nOutput: the maximum subarray sum.",
      hint: "Kadane's algorithm: cur = max(x, cur + x); best = max(best, cur). Start best at the first element, not 0.",
      tests: [["9\n-2 1 -3 4 -1 2 1 -5 4", "6"], ["1\n-5", "-5"], ["5\n5 4 -1 7 8", "23"], ["3\n-3 -1 -2", "-1"]] },
    { id: "two", title: "Two Sum", lvl: "Medium", shape: "arrk",
      text: "Find two different positions <b>i &lt; j</b> with a[i] + a[j] = k. Exactly one answer exists.",
      fmt: "Input: n k, then n integers.\nOutput: i j (0-based, i < j).",
      hint: "Hash map from value to index: for each x, check whether k - x was already seen. O(n).",
      tests: [["4 9\n2 7 11 15", "0 1"], ["3 6\n3 2 4", "1 2"], ["2 6\n3 3", "0 1"], ["5 0\n-3 8 1 3 9", "0 3"]] },
    { id: "bs", title: "Binary Search", lvl: "Easy", shape: "arrk",
      text: "The array is sorted and has distinct values. Print the index of <b>k</b>, or <b>-1</b> if it is not there.",
      fmt: "Input: n k, then n sorted integers.\nOutput: the 0-based index or -1.",
      hint: "Keep lo and hi. mid = lo + (hi - lo) / 2. Move lo or hi depending on a[mid] compared with k.",
      tests: [["6 9\n-1 0 3 5 9 12", "4"], ["6 2\n-1 0 3 5 9 12", "-1"], ["1 5\n5", "0"], ["2 12\n3 12", "1"]] },
    { id: "fib", title: "Fibonacci mod 1e9+7", lvl: "Easy", shape: "int",
      text: "F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2). Print F(n) mod 1 000 000 007.",
      fmt: "Input: n (0 ≤ n ≤ 10⁶).\nOutput: F(n) mod 1000000007.",
      hint: "Loop with two variables and take % MOD at every step. Recursion would be far too slow.",
      tests: [["10", "55"], ["0", "0"], ["50", "586268941"], ["1000000", "918091266"]] },
    { id: "pri", title: "Count Primes", lvl: "Medium", shape: "int",
      text: "Count the prime numbers that are ≤ n.",
      fmt: "Input: n (1 ≤ n ≤ 10⁶).\nOutput: how many primes are ≤ n.",
      hint: "Sieve of Eratosthenes: mark multiples of each prime starting from p·p.",
      tests: [["10", "4"], ["1", "0"], ["100", "25"], ["1000000", "78498"]] },
  ];

  const dLang = $("#dLang"), dRun = $("#dRun"), dRes = $("#dRes"), dStatus = $("#dStatus");
  dLang.innerHTML = langOptions;
  dLang.value = store.get("dlang", "cpp");
  if (!LANGS[dLang.value]) dLang.value = "cpp";
  let solved = store.get("solved", {});
  let cur = PROBLEMS.find(p => p.id === store.get("prob")) || PROBLEMS[0];
  const dEd = makeEditor($("#dEd"), () => runTests());
  const codeKey = () => `p_${cur.id}_${dLang.value}`;
  dEd.onChange = () => store.set(codeKey(), dEd.value);

  function renderList() {
    $("#plist").innerHTML = PROBLEMS.map(p => `<li><button type="button" data-id="${p.id}" class="${p === cur ? "on" : ""}">
      <span>${solved[p.id] ? '<span class="done">✔</span> ' : ""}${esc(p.title)}</span><span class="lvl">${p.lvl}</span></button></li>`).join("");
  }
  function openProblem(p) {
    cur = p; store.set("prob", p.id);
    renderList();
    $("#pstate").innerHTML = `<h3>${esc(p.title)}</h3><p>${p.text}</p><pre>${esc(p.fmt)}</pre>
      <pre>Sample input\n${esc(p.tests[0][0])}\n\nSample output\n${esc(p.tests[0][1])}</pre>
      <details><summary>Hint</summary>${esc(p.hint)}</details>`;
    dEd.value = store.get(codeKey(), STARTER[dLang.value][p.shape]);
    dRes.innerHTML = `<div class="lab-hint">Write your solution, then press <b>Run tests</b> (or Ctrl/⌘ + Enter). ${p.tests.length} tests.</div>`;
  }
  $("#plist").addEventListener("click", e => { const b = e.target.closest("button"); if (b) openProblem(PROBLEMS.find(p => p.id === b.dataset.id)); });
  dLang.onchange = () => { store.set("dlang", dLang.value); dEd.value = store.get(codeKey(), STARTER[dLang.value][cur.shape]); };
  $("#dReset").onclick = () => { dEd.value = STARTER[dLang.value][cur.shape]; store.set(codeKey(), dEd.value); };

  const norm = s => String(s || "").replace(/\r/g, "").split("\n").map(l => l.replace(/\s+$/, "")).join("\n").replace(/\n+$/, "");
  let dBusy = false;
  async function runTests() {
    if (dBusy) return;
    dBusy = true; dRun.disabled = true;
    const p = cur, lang = dLang.value, code = dEd.value;
    dStatus.className = "lab-status busy"; dStatus.textContent = "running tests";
    dRes.innerHTML = "";
    let pass = 0;
    const t0 = performance.now();
    for (let i = 0; i < p.tests.length; i++) {
      const [inp, exp] = p.tests[i];
      const box = document.createElement("div");
      box.className = "test"; box.textContent = `Test ${i + 1}: running…`;
      dRes.appendChild(box);
      const r = await run(lang, code, inp + "\n");
      if (r.netErr || r.compileErr) {
        box.className = "test fail";
        box.innerHTML = `<b>${r.netErr ? "✖ Network" : "✖ Compile error"}</b>\n${esc((r.netErr || r.compileErr).slice(0, 4000))}`;
        break;
      }
      const got = norm(r.stdout), ok = got === norm(exp) && !r.timedOut && !r.exit;
      if (ok) pass++;
      box.className = "test " + (ok ? "pass" : "fail");
      box.innerHTML = `<b>${ok ? "✔ PASS" : "✖ FAIL"}</b> · Test ${i + 1}` + (ok ? "" :
        `\ninput:\n${esc(inp.length > 300 ? inp.slice(0, 300) + "…" : inp)}\nexpected: ${esc(exp)}\ngot:      ${esc(got.slice(0, 500)) || "(nothing)"}` +
        (r.timedOut ? "\n⏱ time limit exceeded" : r.exit ? `\nexit code ${r.exit}` : "") +
        (r.stderr ? `\nstderr: ${esc(r.stderr.slice(0, 800))}` : ""));
    }
    const all = pass === p.tests.length;
    const sum = document.createElement("div");
    sum.className = "test " + (all ? "pass" : "fail");
    sum.innerHTML = all ? `<b>🎉 All ${pass} tests passed. Accepted!</b>` : `<b>${pass} / ${p.tests.length} passed</b> · keep going, check the hint.`;
    dRes.prepend(sum);
    if (all) { solved[p.id] = true; store.set("solved", solved); renderList(); }
    dStatus.className = "lab-status";
    dStatus.textContent = `${((performance.now() - t0) / 1000).toFixed(1)}s`;
    dBusy = false; dRun.disabled = false;
  }
  dRun.onclick = runTests;
  openProblem(cur);

  /* ===================================================================== */
  /*  6. CYBER LAB: toolbox + safe CTF-style puzzles                       */
  /* ===================================================================== */
  const te = new TextEncoder(), td = new TextDecoder("utf-8", { fatal: false });
  const bytesToB64 = u => { let s = ""; for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s); };
  const b64ToBytes = s => { let bin; try { bin = atob(s.replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/")); } catch { throw new Error("this is not valid Base64"); } return Uint8Array.from(bin, c => c.charCodeAt(0)); };
  const toHex = u => [...u].map(b => b.toString(16).padStart(2, "0")).join("");
  const fromHex = s => { const c = s.replace(/0x/gi, "").replace(/[^0-9a-f]/gi, ""); if (c.length % 2) throw new Error("hex needs an even number of digits"); return Uint8Array.from(c.match(/../g) || [], h => parseInt(h, 16)); };
  const shift = (s, k) => s.replace(/[a-z]/gi, ch => { const b = ch <= "Z" ? 65 : 97; return String.fromCharCode((ch.charCodeAt(0) - b + ((k % 26) + 26)) % 26 + b); });
  const keyBytes = k => { if (!k) throw new Error("enter a key in the key box"); return te.encode(k); };
  const xor = (u, k) => u.map((b, i) => b ^ k[i % k.length]);
  async function digest(alg, s) { if (!crypto.subtle) throw new Error("hashing needs https or localhost"); return toHex(new Uint8Array(await crypto.subtle.digest(alg, te.encode(s)))); }
  const OPS = {
    "Base64 encode": s => bytesToB64(te.encode(s)),
    "Base64 decode": s => td.decode(b64ToBytes(s)),
    "Hex encode": s => toHex(te.encode(s)),
    "Hex decode": s => td.decode(fromHex(s)),
    "Binary encode": s => [...te.encode(s)].map(b => b.toString(2).padStart(8, "0")).join(" "),
    "Binary decode": s => { const c = s.replace(/[^01]/g, ""); if (c.length % 8) throw new Error("binary needs groups of 8 bits"); return td.decode(Uint8Array.from(c.match(/.{8}/g) || [], b => parseInt(b, 2))); },
    "URL encode": s => encodeURIComponent(s),
    "URL decode": s => decodeURIComponent(s),
    "ROT13": s => shift(s, 13),
    "Caesar shift (key = number)": (s, k) => shift(s, parseInt(k, 10) || 0),
    "Caesar brute force (all 25)": s => Array.from({ length: 25 }, (_, i) => `shift -${String(i + 1).padStart(2)}: ${shift(s, -(i + 1))}`).join("\n"),
    "XOR text with key → hex": (s, k) => toHex(xor(te.encode(s), keyBytes(k))),
    "XOR hex with key → text": (s, k) => td.decode(xor(fromHex(s), keyBytes(k))),
    "SHA-256 hash": s => digest("SHA-256", s),
    "SHA-1 hash": s => digest("SHA-1", s),
    "Reverse text": s => [...s].reverse().join(""),
  };
  const cyOp = $("#cyOp"), cyIn = $("#cyIn"), cyOut = $("#cyOut"), cyKey = $("#cyKey");
  cyOp.innerHTML = Object.keys(OPS).map(k => `<option>${esc(k)}</option>`).join("");
  async function doOp() {
    try { cyOut.value = await OPS[cyOp.value](cyIn.value, cyKey.value); cyOut.style.color = ""; }
    catch (e) { cyOut.value = "✖ " + (e && e.message ? e.message : "could not decode this input"); cyOut.style.color = "var(--t-red)"; }
  }
  $("#cyGo").onclick = doOp;
  cyOp.onchange = doOp;
  $("#cySwap").onclick = () => { cyIn.value = cyOut.value; cyOut.value = ""; };

  // Answers are stored only as SHA-256 hashes, so reading this file does not give the flags away
  // (except the "view source" one, which is the point of that puzzle).
  const CTF = [
    { t: "Base64 basics", lvl: "Warm-up", p: "Base64 looks scrambled, but it is only an encoding, not encryption. Decode it:", d: "ZmxhZ3tiYXNlNjRfaXNfbm90X2VuY3J5cHRpb259",
      h: "Use the toolbox: Base64 decode.", a: "d7ba614676b457e3e6c432df3d5965368400fd07723d23b85ddbbba4e8e781c3" },
    { t: "Hex dump", lvl: "Warm-up", p: "Every two hex digits are one byte. Turn this back into text:", d: "666c61677b6865785f6d61737465727d",
      h: "66 = 'f', 6c = 'l', 61 = 'a'… or just use Hex decode.", a: "c443c191515e2d8501c5bbab4886102e62472043e35047627fdcff216c4fa623" },
    { t: "Binary whisper", lvl: "Warm-up", p: "Computers only see 0s and 1s. Read this:", d: "01100110 01101100 01100001 01100111 01111011 01100010 01101001 01110100 01110011 01111101",
      h: "8 bits = 1 ASCII character. Binary decode.", a: "5cc85ee46b500022e32c77ccd9d62e0fa7525abe06481ccadefbf12d9999011b" },
    { t: "Caesar's secret", lvl: "Crypto", p: "Julius Caesar shifted every letter by the same amount. Find the shift and recover the flag:", d: "iodj{yhql_ylgl_ylfl}",
      h: "Try 'Caesar brute force' and look for a line that starts with flag{.", a: "78535cf0828c8e897b920fc337fbcb81757948d0e2251517189e486dab5fc30f" },
    { t: "ROT13", lvl: "Crypto", p: "ROT13 is a Caesar shift of 13. Why is applying it twice useless?", d: "synt{ebg13_vf_vgf_bja_vairefr}",
      h: "26 letters / 2 = 13, so encoding and decoding are the same operation.", a: "0f804ae2112f5e962428b47f522936d9b480a2e5f8ffaf71a3b07b960ef1626f" },
    { t: "URL encoding", lvl: "Web", p: "Browsers encode special characters in URLs as %XX. Decode this query value:", d: "flag%7Burl%5Fencoding%5Frocks%7D",
      h: "%7B is '{', %5F is '_'. URL decode.", a: "e0703caadb76de152b429a30cc51d753ea6167fc38ff0ee7986fc7055f74986a" },
    { t: "XOR with one letter", lvl: "Crypto", p: "This hex was XOR-ed with a single capital letter. XOR is its own inverse: the same key undoes it.", d: "2d272a2c3033243914392e3d2e39382229272e36",
      h: "The first byte 0x2d must become 'f' (0x66). 0x2d XOR 0x66 = ? Put that letter in the key box and use 'XOR hex with key → text'.", a: "121ffe48f314291019b1e2fdbdbb47c842d08b591f9ca5da67643df76eb6184f" },
    { t: "Crack the PIN hash", lvl: "Hashing", p: "A server stored a 4-digit PIN as an unsalted SHA-256 hash. Brute-force all 10 000 PINs, then submit flag{PIN}.", d: "a388f562e286fdf28986f9253579f4d096446e01dd0c771996a51ff11b390fa2",
      h: "Press the button below to load a Python script into the Compiler. Lesson: short secrets + fast hashes = easy to crack, which is why real systems use salts and slow hashes such as bcrypt or Argon2.",
      a: "d3f9f11bd78256432f32d57a8cbad4c7ef8749f59f5ee7fbccce7fb108d5393e", code: true },
    { t: "Read the source", lvl: "Web", p: "Developers sometimes leave secrets in HTML comments. This section's own HTML hides a flag.", d: "Right-click → View page source (or open DevTools) and search for “psst”.",
      h: "On a phone, put view-source: in front of the page address.", a: "02c641523c47f0579c97e9a397d057b7a8eca294d4082e2cb40202e42e3b9543" },
  ];
  let ctfSolved = store.get("ctf", {});
  const score = () => { $("#cyScore").textContent = `${Object.keys(ctfSolved).length} / ${CTF.length} flags`; };
  $("#ctf").innerHTML = CTF.map((c, i) => `<li data-i="${i}" class="${ctfSolved[i] ? "solved" : ""}">
      <h4><span>${i + 1}. ${esc(c.t)} <small style="color:var(--muted);font-weight:400">· ${esc(c.lvl)}</small></span></h4>
      <p>${esc(c.p)}</p><code>${esc(c.d)}</code>
      ${c.code ? '<button type="button" class="lab-btn" data-code="1" style="margin-bottom:8px">Open a brute-force script in the Compiler →</button>' : ""}
      <form class="flag-row"><input aria-label="Flag for ${esc(c.t)}" placeholder="flag{...}" autocomplete="off" spellcheck="false" /><button class="lab-btn go">Submit</button></form>
      <div class="flag-msg" aria-live="polite"></div>
      <details><summary>Hint</summary>${esc(c.h)}</details></li>`).join("");
  score();
  $("#ctf").addEventListener("submit", async e => {
    e.preventDefault();
    const li = e.target.closest("li"), i = +li.dataset.i, msg = $(".flag-msg", li);
    const v = $("input", li).value.trim();
    if (!v) return;
    let ok = false;
    try { ok = (await digest("SHA-256", v)) === CTF[i].a; } catch (err) { msg.textContent = "✖ " + err.message; return; }
    msg.style.color = ok ? "var(--t-green)" : "var(--t-red)";
    msg.textContent = ok ? "✔ Correct! Flag captured." : /^flag\{.*\}$/.test(v) ? "✖ Not quite. Try again." : "✖ Flags look like flag{...}";
    if (ok) { ctfSolved[i] = true; store.set("ctf", ctfSolved); li.classList.add("solved"); score(); }
  });
  $("#ctf").addEventListener("click", e => {
    if (!e.target.closest("[data-code]")) return;
    const code = `import hashlib

target = "a388f562e286fdf28986f9253579f4d096446e01dd0c771996a51ff11b390fa2"

for pin in range(10000):
    guess = f"{pin:04d}"          # 0000, 0001, ... 9999
    h = hashlib.sha256(guess.encode()).hexdigest()
    if h == target:
        print("found PIN:", guess)
        print(f"flag{{{guess}}}")
        break
else:
    print("not found")
`;
    const existing = files.find(f => f.name === "crack_pin.py");
    if (existing) { existing.code = code; openFile(existing.id); } else newFile("python", code, "crack_pin.py");
    showTab("compiler");
    $("#tab-compiler").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* ===================================================================== */
  /*  7. TABS                                                              */
  /* ===================================================================== */
  const tabs = $$(".lab-tabs [role=tab]");
  function showTab(name) {
    tabs.forEach(t => {
      const on = t.dataset.tab === name;
      t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1;
      $("#" + t.getAttribute("aria-controls")).hidden = !on;
    });
    store.set("tab", name);
  }
  tabs.forEach((t, i) => {
    t.onclick = () => showTab(t.dataset.tab);
    t.onkeydown = e => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      n.focus(); showTab(n.dataset.tab);
    };
  });
  showTab(store.get("tab", "library"));

  /* ===================================================================== */
  /*  7b. GREEN DOT = FULL SCREEN (red dot or Esc to go back)              */
  /* ===================================================================== */
  let maxed = null;
  function setMax(el) {
    if (el && maxed && maxed !== el) setMax(null);
    if (el) { el.classList.add("lab-max"); maxed = el; el.scrollTop = 0; }
    else if (maxed) { const back = maxed; back.classList.remove("lab-max"); maxed = null; back.scrollIntoView({ block: "nearest" }); }
    document.documentElement.classList.toggle("lab-max-open", !!maxed);
    $$(".max-btn", lab).forEach(b => {
      const on = !!maxed && maxed.contains(b);
      b.setAttribute("aria-pressed", on);
      b.setAttribute("aria-label", on ? "Exit full screen" : "Full screen");
      b.title = on ? "Exit full screen (Esc)" : "Full screen";
    });
  }
  $$(".tw-bar .dots", lab).forEach(d => {
    const target = d.closest("[data-max]");
    if (!target) return;
    const [red, , green] = d.children;
    const g = document.createElement("button");
    g.type = "button"; g.className = "max-btn"; g.setAttribute("aria-label", "Full screen"); g.title = "Full screen";
    g.onclick = () => setMax(maxed === target ? null : target);
    green.replaceWith(g);
    const r = document.createElement("button");
    r.type = "button"; r.className = "min-btn"; r.setAttribute("aria-label", "Exit full screen"); r.title = "Exit full screen";
    r.onclick = () => { if (maxed === target) setMax(null); };
    red.replaceWith(r);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && maxed && !(e.target.closest && e.target.closest(".ed"))) setMax(null);
  });
  tabs.forEach(t => t.addEventListener("click", () => setMax(null)));

  /* ===================================================================== */
  /*  8. MATRIX / BINARY RAIN (only while the section is on screen)        */
  /* ===================================================================== */
  const cv = $("#matrix"), root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  if (cv && cv.getContext) {
    const ctx = cv.getContext("2d");
    const small = matchMedia("(max-width: 600px)").matches;
    const FS = small ? 18 : 16, STEP = small ? 110 : 70;   // font size, ms per frame
    let w = 0, h = 0, drops = [], raf = 0, last = 0, onScreen = false;
    const resize = () => {
      w = cv.width = lab.clientWidth; h = cv.height = lab.clientHeight;
      drops = Array.from({ length: Math.ceil(w / FS) }, () => Math.floor(Math.random() * h / FS));
      ctx.font = `${FS}px ui-monospace, Menlo, monospace`;
    };
    const frame = t => {
      raf = requestAnimationFrame(frame);
      if (t - last < STEP) return;
      last = t;
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,.12)"; ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
      for (let i = 0; i < drops.length; i++) {
        const y = drops[i] * FS;
        if (y > 0) {
          ctx.fillStyle = i % 9 === 0 ? "rgba(62,230,255,.7)" : "rgba(61,255,143,.6)";
          ctx.fillText(Math.random() < .5 ? "0" : "1", i * FS, y);
        }
        if (y > h && Math.random() > .97) drops[i] = 0;
        drops[i]++;
      }
    };
    const allowed = () => !reduce.matches && !root.classList.contains("fx-off") && !document.hidden;
    const update = () => {
      const go = onScreen && allowed();
      if (go && !raf) raf = requestAnimationFrame(frame);
      if (!go && raf) { cancelAnimationFrame(raf); raf = 0; }
    };
    let rT;
    new ResizeObserver(() => { clearTimeout(rT); rT = setTimeout(resize, 150); }).observe(lab);
    resize();
    new IntersectionObserver(([en]) => { onScreen = en.isIntersecting; update(); }).observe(lab);
    document.addEventListener("visibilitychange", update);
    new MutationObserver(update).observe(root, { attributes: true, attributeFilter: ["class"] });
    reduce.addEventListener && reduce.addEventListener("change", update);
  }
})();
