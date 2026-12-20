/**
 * @param {string} n
 * @param {number} x
 * @return {string}
 */
var maxValue = function (n, x) {
  const d = String(x);
  let i;
  if (n[0] === "-") {
    // Negative: make the magnitude as small as possible.
    i = 1;
    while (i < n.length && n[i] <= d) i++;
  } else {
    // Positive: make the number as large as possible.
    i = 0;
    while (i < n.length && n[i] >= d) i++;
  }
  return n.slice(0, i) + d + n.slice(i);
};

module.exports = { maxValue };
