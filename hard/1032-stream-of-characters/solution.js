class StreamChecker {
  /**
   * @param {string[]} words
   */
  constructor(words) {
    // Trie of the words written backwards: a query reads the stream from its newest letter.
    this.root = { next: new Map(), end: false };
    this.longest = 0;
    for (const w of words) {
      let node = this.root;
      for (let i = w.length - 1; i >= 0; i--) {
        let child = node.next.get(w[i]);
        if (!child) {
          child = { next: new Map(), end: false };
          node.next.set(w[i], child);
        }
        node = child;
      }
      node.end = true;
      this.longest = Math.max(this.longest, w.length);
    }
    this.stream = []; // every letter so far; only the last `longest` are read
  }

  /**
   * @param {character} letter
   * @return {boolean}
   */
  query(letter) {
    this.stream.push(letter);
    let node = this.root;
    const stop = Math.max(0, this.stream.length - this.longest);
    for (let i = this.stream.length - 1; i >= stop; i--) {
      node = node.next.get(this.stream[i]);
      if (!node) return false;
      if (node.end) return true;
    }
    return false;
  }
}

module.exports = { StreamChecker };
