#!/usr/bin/env python3
"""Run every code example in every book and compare it with the printed output.

Usage:
  python3 books/tools/check_examples.py                 # all books
  python3 books/tools/check_examples.py python/ch03.html c   # some files or whole books

Per <figure class="code" data-file=...><script type="text/x-LANG">:
  * LANG c / cpp: must compile with -Wall -Wextra -Werror (data-std, data-flags, data-with supported)
  * LANG python:   run with the local python3 (data-py="3.12" runs it on Compiler Explorer instead)
  * LANG java:     compiled and run on Compiler Explorer (no local JDK needed)
  * LANG js:       run with macOS JavaScriptCore (jsc) using the same console.log formatting as the Lab
  * data-expect="compile-error" must fail; data-check="none" is skipped; headers (.h/.hpp) are only saved.
  * If the next element is <figure class="out"> with a caption starting "Output", stdout must match
    (trailing spaces ignored). data-stdin is fed to stdin ("\\n" = newline).
Also fails on raw tags like "<stdio.h>" inside an output <pre> (they would vanish in the browser).
"""
import html, json, os, re, subprocess, sys, tempfile, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
BOOKS = os.path.dirname(HERE)
FIG = re.compile(r'<figure class="code"([^>]*)><script type="text/x-(\w+)">\n?(.*?)</script></figure>\s*'
                 r'(?:<figure class="out"[^>]*><figcaption>([^<]*)</figcaption><pre>(.*?)</pre></figure>)?', re.S)
ATTR = re.compile(r'data-([\w-]+)="([^"]*)"')
JSC = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc"
GODBOLT = {"java": ("java2101", ""), "python": ("python312", "")}

JS_PRELUDE = r"""
var __out = [];
function __show(v) { if (typeof v === "string") return v; try { return typeof v === "object" ? JSON.stringify(v) : String(v); } catch (e) { return String(v); } }
var console = { log: function () { print(Array.prototype.map.call(arguments, __show).join(" ")); },
                info: function () { print(Array.prototype.map.call(arguments, __show).join(" ")); },
                warn: function () {}, error: function () {}, table: function () { print(Array.prototype.map.call(arguments, __show).join(" ")); } };
var input = __STDIN__;
var __lines = input.split("\n"), __li = 0;
function readline() { return __li < __lines.length ? __lines[__li++] : null; }
var prompt = readline;
if (typeof queueMicrotask === "undefined") { var queueMicrotask = function (f) { Promise.resolve().then(f); }; }
"""


def godbolt(lang, code, stdin):
    cid, args = GODBOLT[lang]
    if lang == "java":
        code = re.sub(r"^(\s*)public\s+((?:final\s+|abstract\s+)*class\s)", r"\1\2", code, flags=re.M)
    body = {"source": code, "options": {"userArguments": args, "executeParameters": {"args": [], "stdin": stdin},
            "compilerOptions": {"executorRequest": True}, "filters": {"execute": True}, "tools": [], "libraries": []},
            "allowStoreCodeDebug": False}
    req = urllib.request.Request(f"https://godbolt.org/api/compiler/{cid}/compile", data=json.dumps(body).encode(),
                                 headers={"Content-Type": "application/json", "Accept": "application/json"})
    d = json.loads(urllib.request.urlopen(req, timeout=90).read())
    b = d.get("buildResult", {})
    if not d.get("didExecute"):
        return False, "", "\n".join(x["text"] for x in (b.get("stderr") or d.get("stderr") or []))
    out = "\n".join(x["text"] for x in d.get("stdout", []))
    return True, out, "\n".join(x["text"] for x in d.get("stderr", []))


def run_example(lang, attrs, code, fname, tmp, stdin, want_run):
    """Returns (built_ok, stdout or None, error_text)."""
    src = os.path.join(tmp, fname)
    with open(src, "w") as f:
        f.write(code)
    if lang in ("c", "cpp"):
        exe = os.path.join(tmp, "prog")
        std = attrs.get("std", "c17" if lang == "c" else "c++20")
        cc = "cc" if lang == "c" else "c++"
        has_main = re.search(r"\bint\s+main\s*\(", code)
        cmd = [cc, f"-std={std}", "-Wall", "-Wextra", "-Werror"] + (["-o", exe, fname] if has_main else ["-c", "-o", exe + ".o", fname])
        cmd += attrs.get("with", "").split()
        if has_main and lang == "c":
            cmd.append("-lm")
        cmd += attrs.get("flags", "").split()
        r = subprocess.run(cmd, capture_output=True, text=True, cwd=tmp)
        if r.returncode != 0:
            return False, None, r.stderr
        if not (has_main and want_run):
            return True, None, ""
        p = subprocess.run([exe], input=stdin, capture_output=True, text=True, timeout=20, cwd=tmp)
        return True, p.stdout, p.stderr
    if lang == "python":
        if attrs.get("py") == "3.12":
            return godbolt("python", code, stdin)
        p = subprocess.run([sys.executable, "-I", fname], input=stdin, capture_output=True, text=True, timeout=30, cwd=tmp)
        if p.returncode != 0 and ("SyntaxError" in p.stderr or "IndentationError" in p.stderr):
            return False, None, p.stderr
        return True, p.stdout, p.stderr if p.returncode else ""
    if lang == "java":
        return godbolt("java", code, stdin)
    if lang == "js":
        runner = os.path.join(tmp, "run_" + fname)
        with open(runner, "w") as f:
            f.write(JS_PRELUDE.replace("__STDIN__", json.dumps(stdin)) + "\n(function () {\n" + code + "\n})();\n")   # like the Lab: code runs as a function body
        p = subprocess.run([JSC, runner], capture_output=True, text=True, timeout=30, cwd=tmp)
        if p.returncode != 0 and "SyntaxError" in p.stdout + p.stderr:
            return False, None, p.stdout + p.stderr
        return True, p.stdout, p.stderr
    return False, None, f"unknown language {lang}"


def collect(args):
    if not args:
        args = sorted(d for d in os.listdir(BOOKS) if os.path.isfile(os.path.join(BOOKS, d, "def.js")))
    files = []
    for a in args:
        p = os.path.join(BOOKS, a)
        if os.path.isdir(p):
            files += sorted(os.path.join(a, f) for f in os.listdir(p) if re.match(r"(ch\d\d|app-\w)\.html$", f))
        else:
            files.append(a)
    return files


def main():
    total = bad = 0
    norm = lambda t: "\n".join(l.rstrip() for l in t.replace("\r", "").split("\n")).rstrip("\n")
    for name in collect(sys.argv[1:]):
        text = open(os.path.join(BOOKS, name), encoding="utf-8").read()
        no_code = re.sub(r'<script type="text/x-\w+">.*?</script>', "", text, flags=re.S)
        for pre in re.findall(r"<pre>(.*?)</pre>", no_code, re.S):
            raw = re.findall(r"<(?!/?(?:span|b|i|code|br)\b)[A-Za-z!/][^>]*>", pre)
            if raw:
                bad += 1
                print(f"FAIL {name}: unescaped {raw[0]} inside <pre> (write &lt; and &gt;)")
        with tempfile.TemporaryDirectory() as tmp:
            for m in FIG.finditer(text):
                attrs = dict(ATTR.findall(m.group(1)))
                lang, code, caption, out = m.group(2), m.group(3), m.group(4), m.group(5)
                fname = attrs.get("file", "snippet." + lang)
                total += 1
                if fname.endswith((".h", ".hpp")) or attrs.get("check") == "none":
                    with open(os.path.join(tmp, fname), "w") as f:
                        f.write(code)
                    continue
                want_run = caption is not None and caption.strip().lower().startswith("output")
                stdin = html.unescape(attrs.get("stdin", "")).replace("\\n", "\n")
                try:
                    built, got, err = run_example(lang, attrs, code, fname, tmp, stdin, want_run)
                except Exception as e:
                    bad += 1
                    print(f"FAIL {name} {fname}: could not run ({e})")
                    continue
                if attrs.get("expect") == "compile-error":
                    if built:
                        bad += 1
                        print(f"FAIL {name} {fname}: expected a compile error")
                    continue
                if not built:
                    bad += 1
                    print(f"FAIL {name} {fname}: does not compile\n{(err or '')[:1500]}")
                    continue
                if not want_run or got is None:
                    continue
                if norm(got) != norm(html.unescape(out)):
                    bad += 1
                    print(f"FAIL {name} {fname}: output differs\n--- book\n{norm(html.unescape(out))}\n--- real\n{norm(got)}\n--- stderr\n{(err or '')[:600]}\n---")
    print(f"{total} examples checked, {bad} problem(s)")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
