/**
 * @param {string} s
 * @return {string[]}
 */
var printVertically = function (s) {
  const words = s.split(" ").filter((w) => w.length > 0);
  const height = Math.max(...words.map((w) => w.length));
  const result = [];
  for (let i = 0; i < height; i++) {
    // Column i: the i-th letter of every word, a space where a word is too short.
    const row = words.map((w) => (i < w.length ? w[i] : " ")).join("");
    result.push(row.replace(/ +$/, "")); // no trailing spaces allowed
  }
  return result;
};

module.exports = { printVertically };
