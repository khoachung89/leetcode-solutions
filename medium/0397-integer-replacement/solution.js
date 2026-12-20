/**
 * @param {number} n
 * @return {number}
 */
var integerReplacement = function (n) {
  let steps = 0;
  // Plain arithmetic (not bit operators) so that n + 1 = 2^31 stays exact.
  while (n !== 1) {
    if (n % 2 === 0) n /= 2;
    else if (n === 3 || n % 4 === 1) n -= 1; // ...01: subtracting leaves more trailing zeros
    else n += 1; // ...11: adding clears a run of ones
    steps++;
  }
  return steps;
};

module.exports = { integerReplacement };
