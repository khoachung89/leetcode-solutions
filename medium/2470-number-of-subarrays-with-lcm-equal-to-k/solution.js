const gcd = (a, b) => {
  while (b) [a, b] = [b, a % b];
  return a;
};

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarrayLCM = function (nums, k) {
  let count = 0;
  for (let i = 0; i < nums.length; i++) {
    let lcm = 1;
    for (let j = i; j < nums.length; j++) {
      lcm = (lcm / gcd(lcm, nums[j])) * nums[j];
      // The LCM only grows; once it no longer divides k it never will.
      if (k % lcm !== 0) break;
      if (lcm === k) count++;
    }
  }
  return count;
};

module.exports = { subarrayLCM };
