/**
 * @param {number} left
 * @param {number} right
 * @return {number[]}
 */
var closestPrimes = function (left, right) {
  // Sieve of Eratosthenes up to right.
  const composite = new Uint8Array(right + 1);
  for (let i = 2; i * i <= right; i++) {
    if (!composite[i]) for (let j = i * i; j <= right; j += i) composite[j] = 1;
  }
  let best = [-1, -1];
  let prev = -1;
  for (let x = Math.max(left, 2); x <= right; x++) {
    if (composite[x]) continue;
    if (prev !== -1 && (best[0] === -1 || x - prev < best[1] - best[0])) best = [prev, x];
    prev = x;
  }
  return best;
};

module.exports = { closestPrimes };
