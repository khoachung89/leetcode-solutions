function isPrime(x) {
  if (x < 2) return false;
  if (x % 2 === 0) return x === 2;
  for (let i = 3; i * i <= x; i += 2) if (x % i === 0) return false;
  return true;
}

/**
 * @param {number} num
 * @return {boolean}
 */
var completePrime = function (num) {
  const s = String(num);
  for (let k = 1; k <= s.length; k++) {
    if (!isPrime(Number(s.slice(0, k))) || !isPrime(Number(s.slice(s.length - k)))) return false;
  }
  return true;
};

module.exports = { completePrime };
