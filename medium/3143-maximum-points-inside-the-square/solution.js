/**
 * @param {number[][]} points
 * @param {string} s
 * @return {number}
 */
var maxPointsInsideSquare = function (points, s) {
  const first = new Array(26).fill(Infinity); // smallest distance per tag
  let limit = Infinity; // smallest "second smallest" over all tags
  for (let i = 0; i < points.length; i++) {
    const d = Math.max(Math.abs(points[i][0]), Math.abs(points[i][1]));
    const c = s.charCodeAt(i) - 97;
    if (d < first[c]) {
      limit = Math.min(limit, first[c]);
      first[c] = d;
    } else {
      limit = Math.min(limit, d);
    }
  }
  let count = 0;
  for (const d of first) if (d < limit) count++;
  return count;
};

module.exports = { maxPointsInsideSquare };
