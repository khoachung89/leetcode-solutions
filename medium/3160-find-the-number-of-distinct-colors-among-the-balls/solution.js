/**
 * @param {number} limit
 * @param {number[][]} queries
 * @return {number[]}
 */
var queryResults = function (limit, queries) {
  const ballColor = new Map();
  const colorCount = new Map();
  const result = [];
  for (const [ball, color] of queries) {
    if (ballColor.has(ball)) {
      const old = ballColor.get(ball);
      const c = colorCount.get(old) - 1;
      if (c === 0) colorCount.delete(old);
      else colorCount.set(old, c);
    }
    ballColor.set(ball, color);
    colorCount.set(color, (colorCount.get(color) || 0) + 1);
    result.push(colorCount.size);
  }
  return result;
};

module.exports = { queryResults };
