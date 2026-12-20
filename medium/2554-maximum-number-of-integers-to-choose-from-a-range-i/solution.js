/**
 * @param {number[]} banned
 * @param {number} n
 * @param {number} maxSum
 * @return {number}
 */
var maxCount = function (banned, n, maxSum) {
  const blocked = new Set(banned);
  let total = 0;
  let count = 0;
  for (let x = 1; x <= n; x++) {
    if (blocked.has(x)) continue;
    if (total + x > maxSum) break;
    total += x;
    count++;
  }
  return count;
};

module.exports = { maxCount };
