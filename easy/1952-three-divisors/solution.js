/**
 * @param {number} n
 * @return {boolean}
 */
var isThree = function (n) {
  // exactly three divisors <=> n = p * p with p prime
  const r = Math.round(Math.sqrt(n));
  if (r * r !== n || r < 2) return false;
  for (let d = 2; d * d <= r; d++) {
    if (r % d === 0) return false;
  }
  return true;
};

module.exports = { isThree };
