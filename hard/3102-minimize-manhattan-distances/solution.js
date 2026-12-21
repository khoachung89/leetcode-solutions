/**
 * @param {number[][]} points
 * @return {number}
 */
var minimumDistance = function (points) {
  const n = points.length;
  const s = points.map(([x, y]) => x + y); // Manhattan distance = max(|ds|, |dd|)
  const d = points.map(([x, y]) => x - y);

  // largest pairwise Manhattan distance with point `skip` removed
  const spread = (skip) => {
    let hiS = -Infinity, loS = Infinity, hiD = -Infinity, loD = Infinity;
    for (let i = 0; i < n; i++) {
      if (i === skip) continue;
      hiS = Math.max(hiS, s[i]); loS = Math.min(loS, s[i]);
      hiD = Math.max(hiD, d[i]); loD = Math.min(loD, d[i]);
    }
    return Math.max(hiS - loS, hiD - loD);
  };

  // only removing a point that holds one of the four extremes can help
  let maxS = 0, minS = 0, maxD = 0, minD = 0;
  for (let i = 1; i < n; i++) {
    if (s[i] > s[maxS]) maxS = i;
    if (s[i] < s[minS]) minS = i;
    if (d[i] > d[maxD]) maxD = i;
    if (d[i] < d[minD]) minD = i;
  }
  let best = Infinity;
  for (const c of new Set([maxS, minS, maxD, minD])) best = Math.min(best, spread(c));
  return best;
};

module.exports = { minimumDistance };
