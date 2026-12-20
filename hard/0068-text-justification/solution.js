/**
 * @param {string[]} words
 * @param {number} maxWidth
 * @return {string[]}
 */
var fullJustify = function (words, maxWidth) {
  const lines = [];
  const n = words.length;
  let i = 0;
  while (i < n) {
    // Greedily take words [i, j) while they fit with one space between each.
    let j = i + 1;
    let width = words[i].length;
    while (j < n && width + 1 + words[j].length <= maxWidth) {
      width += 1 + words[j].length;
      j++;
    }
    const gaps = j - i - 1;
    if (j === n || gaps === 0) {
      // Last line or a single word: left-justify, pad on the right.
      const line = words.slice(i, j).join(" ");
      lines.push(line + " ".repeat(maxWidth - line.length));
    } else {
      const letters = width - gaps; // characters without the single spaces
      const spaces = maxWidth - letters;
      const base = Math.floor(spaces / gaps);
      const extra = spaces % gaps; // the first `extra` gaps get one more
      let line = "";
      for (let k = i; k < j - 1; k++) {
        line += words[k] + " ".repeat(base + (k - i < extra ? 1 : 0));
      }
      lines.push(line + words[j - 1]);
    }
    i = j;
  }
  return lines;
};

module.exports = { fullJustify };
