/**
 * @param {number[][]} tasks
 * @return {number}
 */
var findMinimumTime = function (tasks) {
  const sorted = [...tasks].sort((a, b) => a[1] - b[1]);
  let limit = 0;
  for (const t of sorted) limit = Math.max(limit, t[1]);
  const on = new Array(limit + 1).fill(false);
  let total = 0;
  for (const [start, end, duration] of sorted) {
    let need = duration;
    for (let s = start; s <= end; s++) if (on[s]) need--;
    for (let s = end; need > 0; s--) {
      if (!on[s]) {
        on[s] = true;
        need--;
        total++;
      }
    }
  }
  return total;
};

module.exports = { findMinimumTime };
