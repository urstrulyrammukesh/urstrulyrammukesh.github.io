/* C++, Clearly: book definition used by ../shared/book.js and ../shared/contents.js */
window.BOOK_DEF = {
  title: "C++, Clearly",
  letter: "C++",
  key: "cpp",
  stats: [["8", "chapters, all ready"], ["C++20", "modern C++ only"], ["RAII", "and the STL, explained"], ["CP", "competitive programming kit"]],
  parts: [
    { name: "Part I · From C to C++", c1: "#00599c", c2: "#2ec4b6", ch: [
      [1, "Hello, C++", "What C++ adds to C, iostream, namespaces and compiling with g++."],
      [2, "Types, References and const", "auto, references, const and constexpr, and why references beat pointers for parameters."],
      [3, "Strings and Vectors", "std::string and std::vector: safe, growable, and the default containers."],
      [4, "Functions and Lambdas", "Overloading, pass by reference, default arguments, lambdas and captures."],
    ]},
    { name: "Part II · Modern C++", c1: "#8338ec", c2: "#00599c", ch: [
      [5, "Classes and RAII", "Constructors, destructors, encapsulation, operator overloading and the rule of zero."],
      [6, "The STL: Containers and Algorithms", "map, unordered_map, set, deque, priority_queue and the algorithms library."],
      [7, "Templates, Smart Pointers and Move Semantics", "Generic code, unique_ptr, shared_ptr and moving instead of copying."],
      [8, "C++ for Competitive Programming", "Fast I/O, the CP toolkit, and classic DSA solutions in C++."],
    ]},
  ],
  ready: [1, 2, 3, 4, 5, 6, 7, 8],
};
