/**
 * @param {number[]} nums
 * @return {number}
 */
var uniqueXorTriplets = function (nums) {
  const n = nums.length;
  if (n <= 2) return n;
  // with 1..n (n >= 3) every value below the next power of two is reachable
  let bits = 0;
  while (n >> bits) bits++;
  return 1 << bits;
};

module.exports = { uniqueXorTriplets };
