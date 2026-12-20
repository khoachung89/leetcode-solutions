/**
 * @param {number[]} cost
 * @param {number} target
 * @return {string}
 */
var largestNumber = function (cost, target) {
  // best[t]: most digits whose costs add up to exactly t (-1 if impossible).
  const best = new Array(target + 1).fill(-1);
  best[0] = 0;
  for (let t = 1; t <= target; t++) {
    for (const c of cost) {
      if (c <= t && best[t - c] >= 0) best[t] = Math.max(best[t], best[t - c] + 1);
    }
  }
  if (best[target] < 0) return "0";
  // More digits always wins; then put the largest digit first whenever
  // the rest can still be filled with the right number of digits.
  const out = [];
  let t = target;
  while (t > 0) {
    for (let d = 9; d >= 1; d--) {
      const c = cost[d - 1];
      if (c <= t && best[t - c] === best[t] - 1) {
        out.push(d);
        t -= c;
        break;
      }
    }
  }
  return out.join("");
};

module.exports = { largestNumber };
