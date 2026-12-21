/**
 * @param {number[]} sides
 * @return {number[]}
 */
var internalAngles = function (sides) {
  const [a, b, c] = [...sides].sort((p, q) => p - q);
  if (a + b <= c) return []; // degenerate or impossible
  const angle = (opp, x, y) => {
    const cos = (x * x + y * y - opp * opp) / (2 * x * y);
    return (Math.acos(Math.max(-1, Math.min(1, cos))) * 180) / Math.PI;
  };
  // the smallest side faces the smallest angle, so the order is already sorted
  return [angle(a, b, c), angle(b, a, c), angle(c, a, b)];
};

module.exports = { internalAngles };
