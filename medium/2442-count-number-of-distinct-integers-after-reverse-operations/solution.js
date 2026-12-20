/**
 * @param {number[]} nums
 * @return {number}
 */
var countDistinctIntegers = function (nums) {
  const seen = new Set(nums);
  for (let x of nums) {
    let r = 0;
    while (x > 0) {
      r = r * 10 + (x % 10);
      x = Math.floor(x / 10);
    }
    seen.add(r);
  }
  return seen.size;
};

module.exports = { countDistinctIntegers };
