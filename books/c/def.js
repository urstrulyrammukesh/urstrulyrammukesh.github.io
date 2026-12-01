/* C, Clearly: book definition used by ../shared/book.js and ../shared/contents.js */
window.BOOK_DEF = {
  title: "C, Clearly",
  letter: "C",
  key: "c",
  stats: [["32/32", "chapters &amp; appendices, all ready"], ["~260", "A4 pages (Save as PDF)"], ["200+", "programs, each compiled and output-checked"], ["67", "colour diagrams"]],
  parts: [
    { name: "Part I · Foundations", c1: "#ff5a5f", c2: "#ff9f1c", ch: [
      [1, "Hello, C", "What C is, how a program goes from text to a running process, and your first program."],
      [2, "Values, Types and Variables", "Bits and bytes, integer and floating types, sizeof, and how values live in memory."],
      [3, "Operators and Expressions", "Arithmetic, comparison, logic, precedence, conversions and the traps around them."],
      [4, "Making Decisions and Loops", "if, switch, while, for, break and continue, with flowcharts for every pattern."],
      [5, "Functions and the Call Stack", "Writing functions, parameters, return values, recursion and what the stack really does."],
      [6, "Input and Output", "printf and scanf in depth, reading safely, and formatting tables of numbers."],
    ]},
    { name: "Part II · Working with Data", c1: "#2ec4b6", c2: "#3a86ff", ch: [
      [7, "Arrays", "Fixed-size collections, indexing, 2-D grids, and why C never checks the bounds for you."],
      [8, "Strings", "Character arrays, the terminating zero, <string.h>, and building strings safely."],
      [9, "Pointers, Visually", "Addresses, * and &, pointer arithmetic and NULL, drawn as boxes and arrows."],
      [10, "Pointers and Arrays Together", "Array decay, passing arrays to functions, const, and pointers to pointers."],
      [11, "Structures, Unions and Enums", "Grouping data, padding and alignment, tagged unions and enumerations."],
      [12, "Dynamic Memory", "malloc, calloc, realloc and free; the heap; leaks, double frees and how to avoid them."],
      [13, "Bits and Bitwise Operations", "Masks, shifts, flags, two's complement and bit tricks used in real code."],
    ]},
    { name: "Part III · Building Real Programs", c1: "#8338ec", c2: "#3a86ff", ch: [
      [14, "The Preprocessor and Multi-file Projects", "#include, macros, header guards, separate compilation and Makefiles."],
      [15, "Scope, Lifetime and Storage", "Blocks, static, extern, and the memory layout of a running program."],
      [16, "Files and Streams", "Reading and writing text and binary files, error checks and buffering."],
      [17, "Debugging and Testing", "Compiler warnings, gdb/lldb, sanitizers, assert and small unit tests."],
      [18, "Undefined Behaviour", "What UB is, the classic cases, and how to keep your programs well-defined."],
    ]},
    { name: "Part IV · Data Structures and Algorithms in C", c1: "#06a77d", c2: "#2ec4b6", ch: [
      [19, "Linked Lists", "Singly and doubly linked lists, insertion, deletion and reversal with diagrams."],
      [20, "Stacks and Queues", "Array and list implementations, circular buffers, and where they are used."],
      [21, "Trees and Binary Search Trees", "Traversals, insertion, deletion, height and balance."],
      [22, "Hash Tables", "Hash functions, chaining, open addressing and resizing."],
      [23, "Graphs", "Adjacency lists and matrices, BFS, DFS and shortest paths."],
      [24, "Sorting and Searching", "From bubble sort to quicksort and merge sort, binary search, and qsort()."],
    ]},
    { name: "Part V · Modern and Systems C", c1: "#ff9f1c", c2: "#ff5a5f", ch: [
      [25, "Modern C: C11, C17 and C23", "bool, nullptr, constexpr, typeof, attributes, static_assert, #embed and more."],
      [26, "Generic Code: Function Pointers and _Generic", "Callbacks, qsort comparators, dispatch tables and type-generic macros."],
      [27, "Threads and Atomics", "Running work in parallel with pthreads and C11 threads: data races, mutexes, atomics, condition variables."],
      [28, "Secure C Programming", "Buffer overflows, format-string bugs, integer overflow, and defensive habits."],
    ]},
    { name: "Appendices", c1: "#3a86ff", c2: "#8338ec", ch: [
      ["A", "Setting Up a C Toolchain", "gcc and clang on Windows, macOS and Linux; editors; compiling from the terminal."],
      ["B", "Cheat Sheets", "Operator precedence, format specifiers, the standard headers at a glance."],
      ["C", "Interview and Exam Questions", "100 short questions with answers, grouped by chapter."],
      ["D", "Projects to Build", "Ten guided projects, from a calculator to a tiny shell."],
    ]},
  ],
  ready: [...Array.from({ length: 28 }, (_, i) => i + 1), "A", "B", "C", "D"],
};
