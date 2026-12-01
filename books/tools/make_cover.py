#!/usr/bin/env python3
"""Generate a book's cover/contents page (index.html) from its def.js fields given here.

Usage: python3 books/tools/make_cover.py <book-key>
The cover text for each book lives in COVERS below; the chapter list lives in <book>/def.js.
"""
import os, sys

BOOKS = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

COVERS = {
    "python": dict(title="Python, <span>Clearly</span>", plain="Python, Clearly", eyebrow="A free book for every student · Python 3.12",
                   blurb="From your first <code>print</code> to classes, files, generators and the data structures every interview asks about. Clear explanations, diagrams, and programs you can run in one click.",
                   grad="radial-gradient(120% 90% at 0% 0%, #3776ab 0%, transparent 55%), radial-gradient(120% 90% at 100% 0%, #ffd43b 0%, transparent 50%), radial-gradient(120% 120% at 50% 120%, #06a77d 0%, transparent 60%), #10223a",
                   bits='def hello():\n    return "Clearly"\n\nprint(hello())\n>>> Clearly'),
    "java": dict(title="Java, <span>Clearly</span>", plain="Java, Clearly", eyebrow="A free book for every student · Java 21",
                 blurb="Objects, classes and interfaces explained with pictures, then collections, generics, streams and DSA in Java. Every program runs in your browser.",
                 grad="radial-gradient(120% 90% at 0% 0%, #e76f00 0%, transparent 55%), radial-gradient(120% 90% at 100% 0%, #5382a1 0%, transparent 55%), radial-gradient(120% 120% at 50% 120%, #8338ec 0%, transparent 60%), #1b1f3b",
                 bits='public class Main {\n  public static void\n  main(String[] a) {\n    System.out\n     .println("Hi");\n  }\n}'),
    "js": dict(title="JavaScript, <span>Clearly</span>", plain="JavaScript, Clearly", eyebrow="A free book for every student · ES2023",
               blurb="The language of the web: values, functions, objects, closures, classes, promises and async/await, with diagrams of how it really works.",
               grad="radial-gradient(120% 90% at 0% 0%, #f7df1e 0%, transparent 50%), radial-gradient(120% 90% at 100% 0%, #ff5a5f 0%, transparent 55%), radial-gradient(120% 120% at 50% 120%, #3a86ff 0%, transparent 60%), #1d1b2f",
               bits='const hi = () =>\n  "Clearly";\n\nconsole.log(hi());\n// Clearly'),
    "cpp": dict(title="C++, <span>Clearly</span>", plain="C++, Clearly", eyebrow="A free book for every student · C++20",
                blurb="Modern C++ the right way: references, RAII, the STL, lambdas, templates and smart pointers, then C++ for competitive programming.",
                grad="radial-gradient(120% 90% at 0% 0%, #00599c 0%, transparent 55%), radial-gradient(120% 90% at 100% 0%, #2ec4b6 0%, transparent 55%), radial-gradient(120% 120% at 50% 120%, #8338ec 0%, transparent 60%), #0f1b2d",
                bits='#include &lt;iostream&gt;\nint main() {\n  std::cout\n    &lt;&lt; "Clearly";\n}'),
    "ai": dict(title="AI &amp; LLMs, <span>Clearly</span>", plain="AI & LLMs, Clearly", eyebrow="A free learning track · with fast.ai's Practical Deep Learning",
               blurb="How neural networks learn, what tokens and embeddings are, how attention and transformers work, and a tiny language model you can run, all in plain Python. Then go deeper with free world-class courses.",
               grad="radial-gradient(120% 90% at 0% 0%, #8338ec 0%, transparent 55%), radial-gradient(120% 90% at 100% 0%, #ff5a5f 0%, transparent 55%), radial-gradient(120% 120% at 50% 120%, #2ec4b6 0%, transparent 60%), #160f2e",
               bits='"the cat sat"\n → [464, 3797, 3290]\n → vectors\n → attention\n → next token'),
    "math": dict(title="Math for Programmers, <span>Clearly</span>", plain="Math for Programmers, Clearly", eyebrow="A free learning track · every idea with Python",
                 blurb="Exactly the math you need for programming, DSA and machine learning: logic, number theory, counting, Big-O, vectors and matrices, derivatives and probability, each turned into Python you can run.",
                 grad="radial-gradient(120% 90% at 0% 0%, #06a77d 0%, transparent 55%), radial-gradient(120% 90% at 100% 0%, #3a86ff 0%, transparent 55%), radial-gradient(120% 120% at 50% 120%, #ff9f1c 0%, transparent 60%), #0e1f24",
                 bits='gcd(252, 105) = 21\nC(5, 2) = 10\nd/dx x² = 2x\nP(A|B) = ...\nΣ i = n(n+1)/2'),
}

TEMPLATE = """<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{plain} · Ram Mukesh Yadav</title>
  <meta name="description" content="{plain}: a free, colourful book with diagrams, runnable examples and exercises. By Ram Mukesh Yadav, NIT Srinagar." />
  <link rel="stylesheet" href="../shared/book.css?v=4" />
  <script src="def.js?v=1"></script>
  <script src="../shared/book.js?v=1" defer></script>
  <script src="../shared/contents.js?v=1" defer></script>
</head>
<body data-ch="index">
  <main class="chapter" style="max-width:1000px">
    <section class="cover" style="background:{grad}">
      <div class="bits" aria-hidden="true">{bits}</div>
      <div class="eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
      <p>{blurb}</p>
      <div class="cta"><a href="ch01.html">Start reading →</a><a class="ghost" href="#contents">Contents</a><a class="ghost" href="../../index.html#learn">All books</a></div>
      <div class="by">By <b>Ram Mukesh Yadav</b> · B.Tech CSE, NIT Srinagar · written with help from Claude (AI)</div>
    </section>

    <div class="stats" id="stats"></div>

    <h2 class="no-num" style="margin-top:10px">How to use this book</h2>
    <div class="box note"><b>Read, run, change</b><p>Every complete program has a <b>▶ Run in Lab</b> button that opens it in the Coding Lab on this site, where you can run it, edit it and save it as your own file. Change things and predict the result before you run: that is how programming sticks.</p></div>
    <div class="box tip"><b>The coloured boxes</b><p>💡 <b>Note</b> explains an idea more deeply. ✅ <b>Tip</b> is a good habit. ⚠️ <b>Watch out</b> is a common mistake. 🛑 <b>Danger</b> is a serious bug. 🧪 <b>Try it</b> is a small experiment. 🇮🇳 <b>Exam corner</b> is what exams and interviews love to ask.</p></div>

    <h2 class="no-num" id="contents">Contents</h2>
    <div id="toc"></div>

    <h2 class="no-num">About this book</h2>
    <p>This is an original book written for students at NIT Srinagar and anyone else who wants to learn. Its explanations, examples, diagrams and exercises are new; it does not copy or adapt any other book. The free resources it recommends are linked to their official sites.</p>
    <p>Found a mistake? Write to me from the <a href="../../index.html#contact">contact form on my portfolio</a>.</p>
    <p style="color:var(--muted);font-family:var(--sans);font-size:.85rem">© 2026 Ram Mukesh Yadav. Free to read and share with a link back to this page.</p>
  </main>
</body>
</html>
"""

if __name__ == "__main__":
    key = sys.argv[1]
    c = COVERS[key]
    with open(os.path.join(BOOKS, key, "index.html"), "w", encoding="utf-8") as f:
        f.write(TEMPLATE.format(**c))
    print("wrote", key + "/index.html")
