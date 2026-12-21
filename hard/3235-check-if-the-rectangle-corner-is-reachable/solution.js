/**
 * @param {number} xCorner
 * @param {number} yCorner
 * @param {number[][]} circles
 * @return {boolean}
 */
var canReachCorner = function (xCorner, yCorner, circles) {
  // Products reach about 4e18, so the geometry runs on BigInt.
  const X = BigInt(xCorner), Y = BigInt(yCorner);
  const cs = circles.map(([x, y, r]) => [BigInt(x), BigInt(y), BigInt(r)]);
  const n = cs.length;
  const abs = (v) => (v < 0n ? -v : v);
  const covers = (cx, cy, r, px, py) => (cx - px) ** 2n + (cy - py) ** 2n <= r * r;
  const touchesTopLeft = ([x, y, r]) =>
    (x <= X && abs(y - Y) <= r) || (y <= Y && x <= r) || (y > Y && covers(x, y, r, 0n, Y));
  const touchesBottomRight = ([x, y, r]) =>
    (y <= Y && abs(x - X) <= r) || (x <= X && y <= r) || (x > X && covers(x, y, r, X, 0n));
  const linked = ([x1, y1, r1], [x2, y2, r2]) => {
    if ((x1 - x2) ** 2n + (y1 - y2) ** 2n > (r1 + r2) ** 2n) return false;
    return x1 * r2 + x2 * r1 < (r1 + r2) * X && y1 * r2 + y2 * r1 < (r1 + r2) * Y;
  };

  for (const [x, y, r] of cs) {
    if (covers(x, y, r, 0n, 0n) || covers(x, y, r, X, Y)) return false;
  }
  const seen = new Array(n).fill(false);
  for (let s = 0; s < n; s++) {
    if (seen[s] || !touchesTopLeft(cs[s])) continue;
    seen[s] = true;
    const stack = [s];
    while (stack.length) {
      const i = stack.pop();
      if (touchesBottomRight(cs[i])) return false;
      for (let j = 0; j < n; j++) {
        if (!seen[j] && linked(cs[i], cs[j])) {
          seen[j] = true;
          stack.push(j);
        }
      }
    }
  }
  return true;
};

module.exports = { canReachCorner };
