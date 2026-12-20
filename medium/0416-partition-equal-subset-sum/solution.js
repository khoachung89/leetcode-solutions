/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canPartition = function (nums) {
  const total = nums.reduce((a, b) => a + b, 0);
  if (total % 2) return false;
  const target = total / 2;
  const reachable = new Uint8Array(target + 1); // reachable[s]: some subset sums to s
  reachable[0] = 1;
  for (const x of nums) {
    for (let s = target; s >= x; s--) {
      // downwards: each number used once
      if (reachable[s - x]) reachable[s] = 1;
    }
    if (reachable[target]) return true;
  }
  return reachable[target] === 1;
};

module.exports = { canPartition };
