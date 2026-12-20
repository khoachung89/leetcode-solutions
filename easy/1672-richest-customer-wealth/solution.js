/**
 * @param {number[][]} accounts
 * @return {number}
 */
var maximumWealth = function (accounts) {
  let best = 0;
  for (const row of accounts) {
    let total = 0;
    for (const money of row) total += money;
    best = Math.max(best, total);
  }
  return best;
};

module.exports = { maximumWealth };
