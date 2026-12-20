/**
 * @param {number[]} security
 * @param {number} time
 * @return {number[]}
 */
var goodDaysToRobBank = function (security, time) {
  const n = security.length;
  // down[i]: days in a row up to i where guards never increased.
  // up[i]: days in a row from i on where guards never decreased.
  const down = new Array(n).fill(0);
  const up = new Array(n).fill(0);
  for (let i = 1; i < n; i++) if (security[i] <= security[i - 1]) down[i] = down[i - 1] + 1;
  for (let i = n - 2; i >= 0; i--) if (security[i] <= security[i + 1]) up[i] = up[i + 1] + 1;
  const result = [];
  for (let i = 0; i < n; i++) if (down[i] >= time && up[i] >= time) result.push(i);
  return result;
};

module.exports = { goodDaysToRobBank };
