/**
 * @param {number} n
 * @return {number}
 */
var sumOfPrimesInRange = function (n) {
  const r = Number(String(n).split("").reverse().join(""));
  const lo = Math.min(n, r);
  const hi = Math.max(n, r);
  const isPrime = new Array(hi + 1).fill(true);
  isPrime[0] = false;
  if (hi >= 1) isPrime[1] = false;
  for (let p = 2; p * p <= hi; p++) {
    if (!isPrime[p]) continue;
    for (let q = p * p; q <= hi; q += p) isPrime[q] = false;
  }
  let sum = 0;
  for (let v = lo; v <= hi; v++) if (isPrime[v]) sum += v;
  return sum;
};

module.exports = { sumOfPrimesInRange };
