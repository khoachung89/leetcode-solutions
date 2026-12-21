const SMALL = [[1, 0, 0, 0, 0], [1, 1, 0, 0, 0], [1, 2, 1, 0, 0], [1, 3, 3, 1, 0], [1, 4, 6, 4, 1]];

const binomMod10 = (m, r) => {
  // C(m, r) mod 2 by Lucas: odd exactly when r's bits are a subset of m's.
  const mod2 = (m & r) === r ? 1 : 0;
  // C(m, r) mod 5 by Lucas: product over base-5 digits.
  let mod5 = 1;
  while (r > 0 && mod5 !== 0) {
    mod5 = (mod5 * SMALL[m % 5][r % 5]) % 5;
    m = Math.floor(m / 5);
    r = Math.floor(r / 5);
  }
  // Chinese remainder: 5 is 1 mod 2 and 0 mod 5, 6 is 0 mod 2 and 1 mod 5.
  return (5 * mod2 + 6 * mod5) % 10;
};

/**
 * @param {string} s
 * @return {boolean}
 */
var hasSameDigits = function (s) {
  const m = s.length - 2;
  let first = 0, second = 0;
  for (let i = 0; i <= m; i++) {
    const c = binomMod10(m, i);
    if (c === 0) continue;
    first = (first + c * (s.charCodeAt(i) - 48)) % 10;
    second = (second + c * (s.charCodeAt(i + 1) - 48)) % 10;
  }
  return first === second;
};

module.exports = { hasSameDigits };
