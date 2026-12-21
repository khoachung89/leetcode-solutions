/**
 * @param {number} n
 * @return {number}
 */
var getLeastFrequentDigit = function (n) {
  const freq = new Array(10).fill(0);
  while (n > 0) {
    freq[n % 10]++;
    n = Math.floor(n / 10);
  }
  let best = -1;
  for (let d = 0; d < 10; d++) {
    // ascending order, so ties keep the smaller digit
    if (freq[d] > 0 && (best === -1 || freq[d] < freq[best])) best = d;
  }
  return best;
};

module.exports = { getLeastFrequentDigit };
