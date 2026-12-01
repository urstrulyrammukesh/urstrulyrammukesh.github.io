/* Python, Clearly: book definition used by ../shared/book.js and ../shared/contents.js */
window.BOOK_DEF = {
  title: "Python, Clearly",
  letter: "Py",
  key: "python",
  stats: [["10", "chapters, all ready"], ["Python 3", "runs in your browser's Lab"], ["Diagrams", "of names, objects and memory"], ["DSA", "patterns for interviews"]],
  parts: [
    { name: "Part I · Foundations", c1: "#3776ab", c2: "#2ec4b6", ch: [
      [1, "Hello, Python", "What Python is, running programs, print and input, comments and indentation."],
      [2, "Values, Types and Names", "Numbers, strings, booleans and None; names pointing to objects; dynamic typing."],
      [3, "Decisions and Loops", "if/elif/else, while, for with range, break/continue and loop patterns."],
      [4, "Functions", "Parameters, defaults, keyword arguments, scope, recursion and lambdas."],
    ]},
    { name: "Part II · Working with Data", c1: "#ffb400", c2: "#ff5a5f", ch: [
      [5, "Strings", "Indexing, slicing, methods, f-strings and text processing."],
      [6, "Lists and Tuples", "Mutable sequences, aliasing, sorting, comprehensions and tuples."],
      [7, "Dictionaries and Sets", "Key-value lookups, counting, grouping and set algebra."],
      [8, "Files, Errors and JSON", "with-blocks, exceptions, reading and writing files, and JSON data."],
    ]},
    { name: "Part III · Going Further", c1: "#8338ec", c2: "#3a86ff", ch: [
      [9, "Classes and Objects", "Classes, methods, dunder methods, inheritance and dataclasses."],
      [10, "DSA and Interview Patterns in Python", "collections, heapq, bisect, BFS, and the patterns behind most LeetCode problems."],
    ]},
  ],
  ready: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
};
