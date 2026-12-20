/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraysDivByK = function (nums, k) {
  // count[r] = how many prefixes so far have sum ≡ r (mod k); the empty prefix has remainder 0.
  const count = new Array(k).fill(0);
  count[0] = 1;
  let prefix = 0;
  let total = 0;
  for (const x of nums) {
    prefix = (((prefix + x) % k) + k) % k; // keep the remainder non-negative
    total += count[prefix];
    count[prefix]++;
  }
  return total;
};

module.exports = { subarraysDivByK };
