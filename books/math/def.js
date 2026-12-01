/* Math for Programmers, Clearly: book definition used by ../shared/book.js and ../shared/contents.js */
window.BOOK_DEF = {
  title: "Math for Programmers, Clearly",
  letter: "∑",
  key: "math",
  stats: [["7", "chapters, all ready"], ["Python", "every idea becomes code"], ["DSA", "number theory, counting, Big-O"], ["ML", "vectors, calculus, probability"]],
  parts: [
    { name: "Part I · Discrete Math for DSA", c1: "#06a77d", c2: "#3a86ff", ch: [
      [1, "Logic, Sets and Proof", "Boolean logic, truth tables, sets, and proof by induction, checked with Python."],
      [2, "Number Theory for Programmers", "Divisibility, gcd, primes and the sieve, modular arithmetic and fast power."],
      [3, "Counting and Combinatorics", "Product and sum rules, permutations, combinations, Pascal's triangle, nCr mod p."],
      [4, "Big-O, Logarithms and Sums", "Growth rates, logs, arithmetic and geometric sums, and analysing loops."],
    ]},
    { name: "Part II · Math for Machine Learning", c1: "#3a86ff", c2: "#ff9f1c", ch: [
      [5, "Vectors and Matrices", "Vectors, dot products, matrices, matrix multiplication and why ML runs on them."],
      [6, "Calculus for Machine Learning", "Derivatives, the chain rule, partial derivatives, gradients and gradient descent."],
      [7, "Probability and Statistics", "Mean, variance, distributions, conditional probability, Bayes and simulation."],
    ]},
  ],
  ready: [1, 2, 3, 4, 5, 6, 7],
};
