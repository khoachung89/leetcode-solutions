/**
 * @param {number} divisor1
 * @param {number} divisor2
 * @param {number} uniqueCnt1
 * @param {number} uniqueCnt2
 * @return {number}
 */
var minimizeSet = function (divisor1, divisor2, uniqueCnt1, uniqueCnt2) {
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  const lcm = (divisor1 / gcd(divisor1, divisor2)) * divisor2; // <= 10^10, exact in a double
  // numbers in 1..x usable by arr1, by arr2, and by at least one of them
  const enough = (x) =>
    x - Math.floor(x / divisor1) >= uniqueCnt1 &&
    x - Math.floor(x / divisor2) >= uniqueCnt2 &&
    x - Math.floor(x / lcm) >= uniqueCnt1 + uniqueCnt2;
  let lo = 1, hi = 2 * (uniqueCnt1 + uniqueCnt2); // hi is always enough
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (enough(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
};

module.exports = { minimizeSet };
