/**
 * @param {number} n
 * @param {number[][]} rectangles
 * @return {boolean}
 */
var checkValidCuts = function (n, rectangles) {
  // true when at least two cut lines fit between the sorted intervals
  const twoGaps = (intervals) => {
    intervals.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    let gaps = 0, reach = intervals[0][1];
    for (let i = 1; i < intervals.length; i++) {
      const [start, finish] = intervals[i];
      if (start >= reach && ++gaps === 2) return true;
      reach = Math.max(reach, finish);
    }
    return false;
  };
  return twoGaps(rectangles.map((r) => [r[0], r[2]])) || twoGaps(rectangles.map((r) => [r[1], r[3]]));
};

module.exports = { checkValidCuts };
