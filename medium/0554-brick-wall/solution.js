/**
 * @param {number[][]} wall
 * @return {number}
 */
var leastBricks = function (wall) {
  const edges = new Map(); // distance from the left side -> rows with a brick edge there
  let best = 0;
  for (const row of wall) {
    let pos = 0;
    for (let i = 0; i < row.length - 1; i++) {
      // the right border of the wall does not count
      pos += row[i];
      const count = (edges.get(pos) || 0) + 1;
      edges.set(pos, count);
      if (count > best) best = count;
    }
  }
  return wall.length - best;
};

module.exports = { leastBricks };
