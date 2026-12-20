/**
 * @param {string[]} words
 * @param {string} result
 * @return {boolean}
 */
var isSolvable = function (words, result) {
  const maxWord = Math.max(...words.map((w) => w.length));
  // The sum of the words has at most maxWord + 1 digits and at least maxWord.
  if (maxWord > result.length || result.length > maxWord + 1) return false;
  // Letters that start a multi-digit number cannot be 0.
  const leading = new Set();
  for (const w of [...words, result]) if (w.length > 1) leading.add(w[0]);
  const digitOf = new Map(); // letter -> digit
  const used = new Array(10).fill(false);
  const rows = words.length;
  const cols = result.length;

  // Fill the addition column by column from the right. In column `col`,
  // rows 0..rows-1 are the words and `total` is carry + digits added so far.
  const dfs = (col, row, total) => {
    if (col === cols) return total === 0; // no carry may be left over
    if (row === rows) {
      const ch = result[cols - 1 - col];
      const d = total % 10;
      const carry = Math.floor(total / 10);
      if (digitOf.has(ch)) return digitOf.get(ch) === d && dfs(col + 1, 0, carry);
      if (used[d] || (d === 0 && leading.has(ch))) return false;
      digitOf.set(ch, d);
      used[d] = true;
      if (dfs(col + 1, 0, carry)) return true;
      digitOf.delete(ch);
      used[d] = false;
      return false;
    }
    const word = words[row];
    if (col >= word.length) return dfs(col, row + 1, total);
    const ch = word[word.length - 1 - col];
    if (digitOf.has(ch)) return dfs(col, row + 1, total + digitOf.get(ch));
    for (let d = leading.has(ch) ? 1 : 0; d < 10; d++) {
      if (used[d]) continue;
      digitOf.set(ch, d);
      used[d] = true;
      if (dfs(col, row + 1, total + d)) return true;
      digitOf.delete(ch);
      used[d] = false;
    }
    return false;
  };

  return dfs(0, 0, 0);
};

module.exports = { isSolvable };
