/**
 * @param {number} n
 * @param {number} k
 * @return {number[]}
 */
var numsSameConsecDiff = function (n, k) {
  // Grow all valid numbers one digit at a time (BFS by length).
  let level = [1, 2, 3, 4, 5, 6, 7, 8, 9]; // no leading zero
  for (let step = 1; step < n; step++) {
    const next = [];
    for (const num of level) {
      const last = num % 10;
      const digits = k === 0 ? [last] : [last - k, last + k]; // k = 0 gives one child
      for (const d of digits) {
        if (d >= 0 && d <= 9) next.push(num * 10 + d);
      }
    }
    level = next;
  }
  return level;
};

module.exports = { numsSameConsecDiff };
