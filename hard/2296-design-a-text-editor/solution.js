class TextEditor {
  constructor() {
    this.left = []; // characters before the cursor, last item is next to the cursor
    this.right = []; // characters after the cursor, last item is next to the cursor
  }

  /** @param {string} text */
  addText(text) {
    for (const ch of text) this.left.push(ch);
  }

  /** @param {number} k @return {number} */
  deleteText(k) {
    const d = Math.min(k, this.left.length);
    this.left.length -= d;
    return d;
  }

  /** @param {number} k @return {string} */
  cursorLeft(k) {
    for (let i = Math.min(k, this.left.length); i > 0; i--) this.right.push(this.left.pop());
    return this.tail();
  }

  /** @param {number} k @return {string} */
  cursorRight(k) {
    for (let i = Math.min(k, this.right.length); i > 0; i--) this.left.push(this.right.pop());
    return this.tail();
  }

  tail() {
    return this.left.slice(Math.max(0, this.left.length - 10)).join("");
  }
}

module.exports = { TextEditor };
