/**
 * @param {number} n
 * @return {number}
 */
var monotoneIncreasingDigits = function (n) {
  const d = String(n).split("").map(Number);
  let mark = d.length; // from this index on, every digit becomes 9
  for (let i = d.length - 1; i > 0; i--) {
    if (d[i - 1] > d[i]) {
      d[i - 1]--;
      mark = i;
    }
  }
  for (let i = mark; i < d.length; i++) d[i] = 9;
  return Number(d.join(""));
};

module.exports = { monotoneIncreasingDigits };
