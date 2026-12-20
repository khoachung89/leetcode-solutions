/**
 * @param {number[][]} buildings
 * @return {number[][]}
 */
var getSkyline = function (buildings) {
  const merge = (a, b) => {
    const out = [];
    let i = 0;
    let j = 0;
    let ha = 0; // current height of each skyline
    let hb = 0;
    while (i < a.length || j < b.length) {
      const xa = i < a.length ? a[i][0] : Infinity;
      const xb = j < b.length ? b[j][0] : Infinity;
      const x = Math.min(xa, xb);
      if (xa === x) ha = a[i++][1];
      if (xb === x) hb = b[j++][1];
      const h = Math.max(ha, hb);
      if (out.length === 0 || out[out.length - 1][1] !== h) out.push([x, h]); // keep only changes
    }
    return out;
  };

  // skyline of buildings[lo..hi]
  const build = (lo, hi) => {
    if (lo === hi) {
      const [left, right, height] = buildings[lo];
      return [[left, height], [right, 0]];
    }
    const mid = (lo + hi) >> 1;
    return merge(build(lo, mid), build(mid + 1, hi));
  };

  return buildings.length ? build(0, buildings.length - 1) : [];
};

module.exports = { getSkyline };
