/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  let increments = 0; // one +1 call per set bit, done per element
  let highest = 0; // largest bit length; doublings are shared by all elements
  for (let x of nums) {
    let len = 0;
    while (x > 0) {
      increments += x & 1;
      x >>= 1;
      len++;
    }
    if (len > highest) highest = len;
  }
  return increments + Math.max(highest - 1, 0);
};

module.exports = { minOperations };
