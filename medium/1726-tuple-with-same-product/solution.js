/**
 * @param {number[]} nums
 * @return {number}
 */
var tupleSameProduct = function (nums) {
  const pairsByProduct = new Map();
  let result = 0;
  const n = nums.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const p = nums[i] * nums[j];
      const seen = pairsByProduct.get(p) || 0;
      // every earlier pair with the same product forms 8 ordered tuples with this one
      result += 8 * seen;
      pairsByProduct.set(p, seen + 1);
    }
  }
  return result;
};

module.exports = { tupleSameProduct };
