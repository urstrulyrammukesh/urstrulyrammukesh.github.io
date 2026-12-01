/* AI & LLMs, Clearly: book definition used by ../shared/book.js and ../shared/contents.js */
window.BOOK_DEF = {
  title: "AI & LLMs, Clearly",
  letter: "AI",
  key: "ai",
  stats: [["7", "chapters, all ready"], ["0", "libraries needed: plain Python"], ["fast.ai", "Practical Deep Learning, linked"], ["LLMs", "tokens to transformers"]],
  parts: [
    { name: "Part I · How Machines Learn", c1: "#8338ec", c2: "#ff5a5f", ch: [
      [1, "AI, Machine Learning and Deep Learning", "What the words mean, how learning from data works, and your roadmap through fast.ai's free course."],
      [2, "A Neuron That Learns", "Predictions, loss, derivatives and gradient descent, written from scratch."],
      [3, "Neural Networks from Scratch", "Layers, activations and backpropagation: a tiny network learns XOR."],
    ]},
    { name: "Part II · Language Models", c1: "#ff5a5f", c2: "#2ec4b6", ch: [
      [4, "Tokens and Embeddings", "How text becomes numbers: tokenizers, vectors and cosine similarity."],
      [5, "Attention and Transformers", "Queries, keys and values, softmax, and the transformer block, step by step."],
      [6, "A Tiny Language Model", "Train a character-level model on a small text and generate new text."],
      [7, "Using LLMs Well", "Prompting, retrieval (RAG), limits, safety, and where to learn next."],
    ]},
  ],
  ready: [1, 2, 3, 4, 5, 6, 7],
};
