/**
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
var nonSpecialCount = function (l, r) {
  // special numbers (exactly two proper divisors) are the squares of primes
  let lim = Math.floor(Math.sqrt(r));
  while (lim * lim > r) lim--;
  while ((lim + 1) * (lim + 1) <= r) lim++;
  const composite = new Uint8Array(lim + 1);
  let special = 0;
  for (let p = 2; p <= lim; p++) {
    if (composite[p]) continue;
    if (p * p >= l) special++;
    for (let q = p * p; q <= lim; q += p) composite[q] = 1;
  }
  return r - l + 1 - special;
};

module.exports = { nonSpecialCount };
