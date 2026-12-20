/**
 * @param {number} num
 * @return {number[]}
 */
var closestDivisors = function (num) {
  let d = Math.floor(Math.sqrt(num + 2));
  while (d * d > num + 2) d--;
  while ((d + 1) * (d + 1) <= num + 2) d++;
  // Walk divisors down from sqrt(num + 2): the first hit is the closest pair.
  // For the same d, num + 1 gives the smaller gap, so it is checked first.
  for (; d >= 1; d--) {
    if ((num + 1) % d === 0) return [d, (num + 1) / d];
    if ((num + 2) % d === 0) return [d, (num + 2) / d];
  }
  return [];
};

module.exports = { closestDivisors };
