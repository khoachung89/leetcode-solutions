/**
 * @param {number[]} nums
 * @param {string} s
 * @param {number} d
 * @return {number}
 */
var sumDistance = function (nums, s, d) {
  const MOD = 1000000007n;
  // Collisions only swap labels, so each robot can be treated as passing through the others.
  const pos = nums.map((x, i) => (s[i] === "R" ? x + d : x - d));
  pos.sort((a, b) => a - b);
  let total = 0n;
  let prefix = 0n;
  for (let i = 0; i < pos.length; i++) {
    const p = BigInt(pos[i]);
    total = (total + BigInt(i) * p - prefix) % MOD;
    prefix += p;
  }
  return Number(total);
};

module.exports = { sumDistance };
