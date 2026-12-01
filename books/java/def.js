/* Java, Clearly: book definition used by ../shared/book.js and ../shared/contents.js */
window.BOOK_DEF = {
  title: "Java, Clearly",
  letter: "J",
  key: "java",
  stats: [["8", "chapters, all ready"], ["Java 21", "runs in your browser's Lab"], ["OOP", "explained with pictures"], ["DSA", "collections and patterns"]],
  parts: [
    { name: "Part I · Foundations", c1: "#e76f00", c2: "#ff9f1c", ch: [
      [1, "Hello, Java", "The JVM, compiling and running, the Main class, printing and reading input."],
      [2, "Types, Variables and Operators", "Primitive types, var, casting, integer overflow, String basics and the Math class."],
      [3, "Control Flow and Methods", "if, switch expressions, loops, static methods, overloading and recursion."],
      [4, "Arrays and Strings", "Arrays and Arrays.*, 2-D arrays, String methods, StringBuilder and immutability."],
    ]},
    { name: "Part II · Objects and Beyond", c1: "#5382a1", c2: "#8338ec", ch: [
      [5, "Classes and Objects", "Fields, constructors, this, encapsulation, static members and references."],
      [6, "Inheritance, Interfaces and Polymorphism", "extends, super, abstract classes, interfaces, overriding and dynamic dispatch."],
      [7, "Collections and Generics", "List, Map, Set, Deque and PriorityQueue, generics, iteration and sorting."],
      [8, "Exceptions, Records, Lambdas and Streams", "Checked and unchecked exceptions, records, lambdas, streams and DSA in Java."],
    ]},
  ],
  ready: [1, 2, 3, 4, 5, 6, 7, 8],
};
