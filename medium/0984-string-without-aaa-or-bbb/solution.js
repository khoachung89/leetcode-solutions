/**
 * @param {number} a
 * @param {number} b
 * @return {string}
 */
var strWithout3a3b = function (a, b) {
  // Write the letter with more copies left, unless the last two letters already are that
  // letter; then write the other one. Spending the larger pile first keeps both runs short.
  const res = [];
  while (a > 0 || b > 0) {
    const n = res.length;
    const writeA = n >= 2 && res[n - 1] === res[n - 2] ? res[n - 1] === "b" : a >= b;
    if (writeA) {
      res.push("a");
      a--;
    } else {
      res.push("b");
      b--;
    }
  }
  return res.join("");
};

module.exports = { strWithout3a3b };
