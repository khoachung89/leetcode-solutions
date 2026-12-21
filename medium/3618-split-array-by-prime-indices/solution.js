/**
 * @param {number[]} nums
 * @return {number}
 */
var splitArray = function (nums) {
  const n = nums.length;
  // sieve of Eratosthenes over the indexes 0..n-1
  const isPrime = new Array(n).fill(true);
  for (let i = 0; i < Math.min(n, 2); i++) isPrime[i] = false;
  for (let i = 2; i * i < n; i++) {
    if (!isPrime[i]) continue;
    for (let j = i * i; j < n; j += i) isPrime[j] = false;
  }
  let diff = 0; // sum at prime indexes minus sum elsewhere (|diff| <= 1e14, exact)
  for (let idx = 0; idx < n; idx++) diff += isPrime[idx] ? nums[idx] : -nums[idx];
  return Math.abs(diff);
};

module.exports = { splitArray };
