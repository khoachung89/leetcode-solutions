/**
 * @param {number[][]} mat
 * @param {number} target
 * @return {number}
 */
var minimizeTheDifference = function (mat, target) {
  // reach[s]: some choice so far sums to s (only s <= target is kept);
  // over: the smallest reachable sum above target (larger ones never help).
  let reach = new Uint8Array(target + 1);
  reach[0] = 1;
  let over = Infinity;
  for (const row of mat) {
    const vals = [...new Set(row)].sort((a, b) => a - b);
    const nxt = new Uint8Array(target + 1);
    let newOver = over + vals[0]; // extend the best over-target sum by the smallest value
    for (let s = 0; s <= target; s++) {
      if (!reach[s]) continue;
      for (const v of vals) {
        const t = s + v;
        if (t > target) {
          if (t < newOver) newOver = t;
          break; // values are sorted: the rest are larger still
        }
        nxt[t] = 1;
      }
    }
    reach = nxt;
    over = newOver;
  }
  let best = over - target;
  for (let s = target; s >= 0; s--) {
    if (reach[s]) {
      best = Math.min(best, target - s);
      break;
    }
  }
  return best;
};

module.exports = { minimizeTheDifference };
