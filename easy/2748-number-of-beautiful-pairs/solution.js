/**
 * @param {number[]} nums
 * @return {number}
 */
var countBeautifulPairs = function (nums) {
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  const first = new Array(10).fill(0); // how many earlier numbers start with each digit
  let ans = 0;
  for (let x of nums) {
    const last = x % 10;
    for (let d = 1; d <= 9; d++) {
      if (first[d] > 0 && gcd(d, last) === 1) ans += first[d];
    }
    while (x >= 10) x = Math.floor(x / 10);
    first[x]++;
  }
  return ans;
};

module.exports = { countBeautifulPairs };
