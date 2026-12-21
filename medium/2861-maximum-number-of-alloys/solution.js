/**
 * @param {number} n
 * @param {number} k
 * @param {number} budget
 * @param {number[][]} composition
 * @param {number[]} stock
 * @param {number[]} cost
 * @return {number}
 */
var maxNumberOfAlloys = function (n, k, budget, composition, stock, cost) {
  const affordable = (comp, alloys) => {
    let spent = 0; // stays below 2^53: we stop as soon as it passes the budget
    for (let j = 0; j < n; j++) {
      const lack = comp[j] * alloys - stock[j];
      if (lack > 0) {
        spent += lack * cost[j];
        if (spent > budget) return false;
      }
    }
    return true;
  };

  let best = 0;
  const hiBound = Math.min(...stock) + budget; // every metal needs at least 1 unit per alloy
  for (const comp of composition) {
    let lo = best; // only an answer above best matters
    let hi = hiBound;
    while (lo < hi) {
      const mid = Math.floor((lo + hi + 1) / 2);
      if (affordable(comp, mid)) lo = mid;
      else hi = mid - 1;
    }
    best = lo;
  }
  return best;
};

module.exports = { maxNumberOfAlloys };
