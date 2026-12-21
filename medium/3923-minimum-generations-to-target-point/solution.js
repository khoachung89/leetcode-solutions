/**
 * @param {number[][]} points
 * @param {number[]} target
 * @return {number}
 */
var minGenerations = function (points, target) {
  const code = (x, y, z) => x * 49 + y * 7 + z; // coordinates are in 0..6
  const have = new Set(points.map(([x, y, z]) => code(x, y, z)));
  const goal = code(target[0], target[1], target[2]);
  let k = 0;
  while (!have.has(goal)) {
    const pts = [...have].map((c) => [Math.floor(c / 49), Math.floor(c / 7) % 7, c % 7]);
    const fresh = new Set();
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j];
        const c = code((a[0] + b[0]) >> 1, (a[1] + b[1]) >> 1, (a[2] + b[2]) >> 1);
        if (!have.has(c)) fresh.add(c);
      }
    }
    if (fresh.size === 0) return -1;
    for (const c of fresh) have.add(c);
    k++;
  }
  return k;
};

module.exports = { minGenerations };
