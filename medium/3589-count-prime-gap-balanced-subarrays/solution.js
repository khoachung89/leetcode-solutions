/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var primeSubarray = function (nums, k) {
  const limit = Math.max(...nums) + 1;
  const isPrime = new Array(limit).fill(true);
  isPrime[0] = false;
  if (limit > 1) isPrime[1] = false;
  for (let i = 2; i * i < limit; i++) {
    if (isPrime[i]) for (let j = i * i; j < limit; j += i) isPrime[j] = false;
  }
  // monotonic deques of prime indexes kept as arrays with a moving head
  const maxq = [], minq = [];
  let maxHead = 0, minHead = 0;
  let left = 0, last = -1, second = -1, total = 0;
  for (let r = 0; r < nums.length; r++) {
    const x = nums[r];
    if (isPrime[x]) {
      second = last;
      last = r;
      while (maxq.length > maxHead && nums[maxq[maxq.length - 1]] <= x) maxq.pop();
      maxq.push(r);
      while (minq.length > minHead && nums[minq[minq.length - 1]] >= x) minq.pop();
      minq.push(r);
      // shrink until the primes inside the window are within k of each other
      while (nums[maxq[maxHead]] - nums[minq[minHead]] > k) {
        left++;
        if (maxq[maxHead] < left) maxHead++;
        if (minq[minHead] < left) minHead++;
      }
    }
    // starts in [left, second] keep the gap rule and include two primes
    if (second >= left) total += second - left + 1;
  }
  return total;
};

module.exports = { primeSubarray };
