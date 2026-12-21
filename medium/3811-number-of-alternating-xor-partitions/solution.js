/**
 * @param {number[]} nums
 * @param {number} target1
 * @param {number} target2
 * @return {number}
 */
var alternatingXOR = function (nums, target1, target2) {
  const MOD = 1000000007;
  const ways1 = new Map();
  const ways2 = new Map([[0, 1]]);
  let prefix = 0, end1 = 0, end2 = 0;
  for (const x of nums) {
    prefix ^= x;
    end1 = ways2.get(prefix ^ target1) || 0;
    end2 = ways1.get(prefix ^ target2) || 0;
    ways1.set(prefix, ((ways1.get(prefix) || 0) + end1) % MOD);
    ways2.set(prefix, ((ways2.get(prefix) || 0) + end2) % MOD);
  }
  return (end1 + end2) % MOD;
};

module.exports = { alternatingXOR };
