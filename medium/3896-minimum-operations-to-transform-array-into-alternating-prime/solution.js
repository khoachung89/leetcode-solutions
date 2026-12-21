/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  let maxVal = 0;
  for (const x of nums) maxVal = Math.max(maxVal, x);
  const limit = maxVal + 200; // the next prime after any value <= 10^5 is well within this
  const isPrime = new Array(limit + 1).fill(true);
  isPrime[0] = isPrime[1] = false;
  for (let i = 2; i * i <= limit; i++) {
    if (isPrime[i]) for (let j = i * i; j <= limit; j += i) isPrime[j] = false;
  }
  // nextPrime[x] = smallest prime >= x
  const nextPrime = new Array(limit + 2);
  nextPrime[limit + 1] = limit + 1; // sentinel, never reached in practice
  for (let x = limit; x >= 0; x--) nextPrime[x] = isPrime[x] ? x : nextPrime[x + 1];
  let ops = 0;
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    if (i % 2 === 0) ops += nextPrime[x] - x;
    else if (isPrime[x]) ops += x === 2 ? 2 : 1; // 2 -> 4; any odd prime + 1 is even and > 2
  }
  return ops;
};

module.exports = { minOperations };
