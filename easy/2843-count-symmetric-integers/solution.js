/**
 * @param {number} low
 * @param {number} high
 * @return {number}
 */
var countSymmetricIntegers = function (low, high) {
  let count = 0;
  for (let x = low; x <= high; x++) {
    const s = String(x);
    const n = s.length;
    if (n % 2 === 1) continue;
    const half = n / 2;
    let diff = 0;
    for (let i = 0; i < half; i++) diff += s.charCodeAt(i) - s.charCodeAt(i + half);
    if (diff === 0) count++;
  }
  return count;
};

module.exports = { countSymmetricIntegers };
