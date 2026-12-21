/**
 * @param {number[]} d
 * @param {number[]} r
 * @return {number}
 */
var minimumTime = function (d, r) {
  const [d1, d2] = d;
  const [r1, r2] = r;
  const gcd = (a, b) => {
    while (b) [a, b] = [b, a % b];
    return a;
  };
  const both = (r1 / gcd(r1, r2)) * r2;
  const ok = (t) =>
    t - Math.floor(t / r1) >= d1 &&
    t - Math.floor(t / r2) >= d2 &&
    t - Math.floor(t / both) >= d1 + d2;
  let lo = 1, hi = 2 * (d1 + d2);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (ok(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
};

module.exports = { minimumTime };
