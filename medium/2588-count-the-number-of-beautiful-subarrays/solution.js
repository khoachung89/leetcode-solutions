/**
 * @param {number[]} nums
 * @return {number}
 */
var beautifulSubarrays = function (nums) {
  // A subarray can be zeroed exactly when every bit appears an even number of times,
  // i.e. its XOR is 0, i.e. two prefix XORs are equal.
  const seen = new Map([[0, 1]]);
  let prefix = 0;
  let count = 0;
  for (const x of nums) {
    prefix ^= x;
    const c = seen.get(prefix) || 0;
    count += c;
    seen.set(prefix, c + 1);
  }
  return count;
};

module.exports = { beautifulSubarrays };
