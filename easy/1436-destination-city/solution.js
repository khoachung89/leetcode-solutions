/**
 * @param {string[][]} paths
 * @return {string}
 */
var destCity = function (paths) {
  // The destination is the only city that never appears as a starting point.
  const starts = new Set(paths.map((p) => p[0]));
  for (const [, b] of paths) {
    if (!starts.has(b)) return b;
  }
  return "";
};

module.exports = { destCity };
