/* JavaScript, Clearly: book definition used by ../shared/book.js and ../shared/contents.js */
window.BOOK_DEF = {
  title: "JavaScript, Clearly",
  letter: "JS",
  key: "js",
  stats: [["8", "chapters, all ready"], ["ES2023", "modern JavaScript"], ["Event loop", "drawn step by step"], ["Runs", "right in your browser"]],
  parts: [
    { name: "Part I · Foundations", c1: "#e0b800", c2: "#ff9f1c", ch: [
      [1, "Hello, JavaScript", "Where JavaScript runs, console.log, the Lab, statements and errors."],
      [2, "Values, Types and Variables", "let and const, numbers and strings, == versus ===, truthiness, null and undefined."],
      [3, "Control Flow and Functions", "if, switch, loops, function declarations, arrow functions and default parameters."],
      [4, "Arrays and Objects", "map, filter, reduce, destructuring, spread, Map and Set, and JSON."],
    ]},
    { name: "Part II · How JavaScript Really Works", c1: "#ff5a5f", c2: "#8338ec", ch: [
      [5, "Strings and Regular Expressions", "Template literals, string methods and practical regular expressions."],
      [6, "Scope, Closures and this", "Block scope, hoisting, closures, and the four rules of this."],
      [7, "Classes, Prototypes and Modules", "Classes, private fields, inheritance, the prototype chain and ES modules."],
      [8, "Asynchronous JavaScript", "The event loop, callbacks, promises, async/await, and a look at the DOM."],
    ]},
  ],
  ready: [1, 2, 3, 4, 5, 6, 7, 8],
};
