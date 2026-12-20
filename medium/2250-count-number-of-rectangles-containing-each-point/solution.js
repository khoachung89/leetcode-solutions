/**
 * @param {number[][]} rectangles
 * @param {number[][]} points
 * @return {number[]}
 */
var countRectangles = function (rectangles, points) {
  const MAX_H = 100; // heights are at most 100
  const byHeight = Array.from({ length: MAX_H + 1 }, () => []);
  for (const [l, h] of rectangles) byHeight[h].push(l);
  for (const lengths of byHeight) lengths.sort((a, b) => a - b);

  const lowerBound = (arr, x) => {
    let lo = 0, hi = arr.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (arr[mid] < x) lo = mid + 1; else hi = mid;
    }
    return lo;
  };

  return points.map(([x, y]) => {
    let total = 0;
    for (let h = y; h <= MAX_H; h++) total += byHeight[h].length - lowerBound(byHeight[h], x);
    return total;
  });
};

module.exports = { countRectangles };
