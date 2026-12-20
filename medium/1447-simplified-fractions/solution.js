const gcd = (a, b) => {
  while (b) [a, b] = [b, a % b];
  return a;
};

/**
 * @param {number} n
 * @return {string[]}
 */
var simplifiedFractions = function (n) {
  const result = [];
  // A fraction a/b is already in lowest terms exactly when gcd(a, b) == 1.
  for (let b = 2; b <= n; b++) {
    for (let a = 1; a < b; a++) {
      if (gcd(a, b) === 1) result.push(`${a}/${b}`);
    }
  }
  return result;
};

module.exports = { simplifiedFractions };
