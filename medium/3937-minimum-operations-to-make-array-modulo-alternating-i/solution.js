/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minOperations = function (nums, k) {
  // cost[p][r]: steps to give every index of parity p the remainder r
  const cost = [new Array(k).fill(0), new Array(k).fill(0)];
  for (let i = 0; i < nums.length; i++) {
    const rem = nums[i] % k;
    const row = cost[i % 2];
    for (let r = 0; r < k; r++) {
      const d = Math.abs(rem - r);
      row[r] += Math.min(d, k - d); // move up or down around the residue circle
    }
  }
  // the two remainders must differ: try every pair x != y
  let best = Infinity;
  for (let x = 0; x < k; x++)
    for (let y = 0; y < k; y++) if (x !== y) best = Math.min(best, cost[0][x] + cost[1][y]);
  return best;
};

module.exports = { minOperations };
