/**
 * @param {number} n
 * @return {number}
 */
var rotatedDigits = function (n) {
  // kind[x]: 0 = has a digit that cannot rotate, 1 = rotates to itself, 2 = good
  const digitKind = [1, 1, 2, 0, 0, 2, 2, 0, 1, 2];
  const kind = new Array(n + 1).fill(0);
  let count = 0;
  for (let x = 0; x <= n; x++) {
    if (x < 10) kind[x] = digitKind[x];
    else {
      const a = kind[Math.floor(x / 10)],
        b = digitKind[x % 10];
      kind[x] = a === 0 || b === 0 ? 0 : Math.max(a, b);
    }
    if (x > 0 && kind[x] === 2) count++;
  }
  return count;
};

module.exports = { rotatedDigits };
