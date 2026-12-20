/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minimumPartition = function (s, k) {
  let parts = 1;
  let cur = 0;
  for (let i = 0; i < s.length; i++) {
    const d = s.charCodeAt(i) - 48;
    if (d > k) return -1; // a single digit is already too big
    if (cur * 10 + d > k) {
      parts++; // close the current piece and start a new one
      cur = d;
    } else {
      cur = cur * 10 + d;
    }
  }
  return parts;
};

module.exports = { minimumPartition };
