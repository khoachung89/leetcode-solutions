/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findPermutation = function (nums) {
  const n = nums.length;
  const full = (1 << n) - 1;
  // cost[mask * n + last]: cheapest way to finish the cycle when the values in
  // mask are placed (0 always first) and `last` is the most recent one.
  const cost = new Int32Array((1 << n) * n).fill(1 << 30);
  for (let last = 0; last < n; last++) cost[full * n + last] = Math.abs(last - nums[0]);
  for (let mask = full - 1; mask > 0; mask--) {
    if (!(mask & 1)) continue;
    for (let last = 0; last < n; last++) {
      if (!((mask >> last) & 1)) continue;
      let best = 1 << 30;
      for (let nxt = 0; nxt < n; nxt++) {
        if ((mask >> nxt) & 1) continue;
        const c = Math.abs(last - nums[nxt]) + cost[(mask | (1 << nxt)) * n + nxt];
        if (c < best) best = c;
      }
      cost[mask * n + last] = best;
    }
  }
  const perm = [0];
  let mask = 1, last = 0;
  while (mask !== full) {
    for (let nxt = 0; nxt < n; nxt++) {
      if ((mask >> nxt) & 1) continue;
      if (Math.abs(last - nums[nxt]) + cost[(mask | (1 << nxt)) * n + nxt] === cost[mask * n + last]) {
        perm.push(nxt);
        mask |= 1 << nxt;
        last = nxt;
        break;
      }
    }
  }
  return perm;
};

module.exports = { findPermutation };
