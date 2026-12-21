/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumSum = function (nums) {
  const groups = [[], [], []];
  for (const x of nums) groups[x % 3].push(x);
  for (const g of groups) g.sort((a, b) => b - a);
  let best = 0;
  for (const g of groups) {
    if (g.length >= 3) best = Math.max(best, g[0] + g[1] + g[2]);
  }
  if (groups.every((g) => g.length > 0)) {
    best = Math.max(best, groups[0][0] + groups[1][0] + groups[2][0]);
  }
  return best;
};

module.exports = { maximumSum };
