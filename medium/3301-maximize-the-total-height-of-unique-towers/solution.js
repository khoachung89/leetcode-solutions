/**
 * @param {number[]} maximumHeight
 * @return {number}
 */
var maximumTotalSum = function (maximumHeight) {
  const sorted = maximumHeight.slice().sort((a, b) => b - a);
  let total = 0;
  let cap = Infinity; // the next tower must stay below the previous height
  for (const h of sorted) {
    const cur = Math.min(h, cap);
    if (cur <= 0) return -1;
    total += cur;
    cap = cur - 1;
  }
  return total;
};

module.exports = { maximumTotalSum };
