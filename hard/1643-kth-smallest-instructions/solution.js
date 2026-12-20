/**
 * @param {number[]} destination
 * @param {number} k
 * @return {string}
 */
var kthSmallestPath = function (destination, k) {
  let [v, h] = destination;
  const total = v + h;
  // Pascal's triangle up to total (C(30, 15) fits easily)
  const C = Array.from({ length: total + 1 }, () => new Array(total + 1).fill(0));
  for (let n = 0; n <= total; n++) {
    C[n][0] = 1;
    for (let r = 1; r <= n; r++) C[n][r] = C[n - 1][r - 1] + C[n - 1][r];
  }
  let out = "";
  while (h > 0 || v > 0) {
    if (h === 0) {
      out += "V";
      v--;
      continue;
    }
    const withH = C[h - 1 + v][v]; // paths that start with 'H'
    if (k <= withH) {
      out += "H";
      h--;
    } else {
      k -= withH;
      out += "V";
      v--;
    }
  }
  return out;
};

module.exports = { kthSmallestPath };
