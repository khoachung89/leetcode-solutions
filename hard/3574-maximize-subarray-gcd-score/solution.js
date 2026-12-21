/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxGCDScore = function (nums, k) {
  const n = nums.length;
  const gcd = (a, b) => {
    while (b) [a, b] = [b, a % b];
    return a;
  };
  // exponent of 2 in each number
  const twos = nums.map((x) => {
    let t = 0;
    while (x % 2 === 0) {
      x /= 2;
      t++;
    }
    return t;
  });
  let best = 0;
  for (let l = 0; l < n; l++) {
    let g = 0, low = 64, cnt = 0;
    for (let r = l; r < n; r++) {
      g = gcd(g, nums[r]);
      const t = twos[r];
      if (t < low) {
        low = t;
        cnt = 1;
      } else if (t === low) cnt++;
      // doubling every element with the smallest power of two doubles the gcd
      const score = (r - l + 1) * g * (cnt <= k ? 2 : 1);
      if (score > best) best = score;
    }
  }
  return best;
};

module.exports = { maxGCDScore };
