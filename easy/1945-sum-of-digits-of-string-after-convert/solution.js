/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var getLucky = function (s, k) {
  // first transform: add the digits of each letter's position directly
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const v = s.charCodeAt(i) - 96;
    total += Math.floor(v / 10) + (v % 10);
  }
  for (let t = 1; t < k; t++) {
    let next = 0;
    while (total > 0) {
      next += total % 10;
      total = Math.floor(total / 10);
    }
    total = next;
  }
  return total;
};

module.exports = { getLucky };
