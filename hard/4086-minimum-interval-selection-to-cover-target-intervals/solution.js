/**
 * @param {number[][]} availableIntervals
 * @param {number[][]} targetIntervals
 * @return {number}
 */
function minSelection(availableIntervals, targetIntervals) {
  // 1. merge the targets into disjoint blocks (closed intervals sharing a point join)
  const targets = targetIntervals.map((t) => [t[0], t[1]]).sort((x, y) => x[0] - y[0] || x[1] - y[1]);
  const blocks = [];
  for (const [a, b] of targets) {
    if (blocks.length && a <= blocks[blocks.length - 1][1]) {
      blocks[blocks.length - 1][1] = Math.max(blocks[blocks.length - 1][1], b);
    } else blocks.push([a, b]);
  }
  const avail = availableIntervals.map((t) => [t[0], t[1]]).sort((x, y) => x[0] - y[0] || x[1] - y[1]);
  let k = 0;
  let best = -1; // largest right end among intervals that start at or before the need point
  let reach = -1; // everything required up to reach is covered
  let count = 0;
  for (const [a, b] of blocks) {
    while (reach < b) {
      // need the point a itself, or the points just after reach
      const strict = reach >= a;
      const x = strict ? reach : a;
      while (k < avail.length && avail[k][0] <= x) {
        best = Math.max(best, avail[k][1]);
        k++;
      }
      if (best < x || (strict && best === x)) return -1;
      reach = best;
      count++;
    }
  }
  return count;
}

module.exports = { minSelection };
