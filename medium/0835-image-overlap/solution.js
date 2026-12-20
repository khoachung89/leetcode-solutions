/**
 * @param {number[][]} img1
 * @param {number[][]} img2
 * @return {number}
 */
var largestOverlap = function (img1, img2) {
  const n = img1.length;
  const ones1 = [];
  const ones2 = [];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (img1[r][c]) ones1.push([r, c]);
      if (img2[r][c]) ones2.push([r, c]);
    }
  }
  // Every pair of ones votes for the shift that would put the first on the second.
  // Shifts lie in [-(n-1), n-1] per axis; encode one as a single integer.
  const width = 2 * n;
  const votes = new Array(width * width).fill(0);
  let best = 0;
  for (const [r1, c1] of ones1) {
    for (const [r2, c2] of ones2) {
      const key = (r2 - r1 + n) * width + (c2 - c1 + n);
      votes[key]++;
      if (votes[key] > best) best = votes[key];
    }
  }
  return best;
};

module.exports = { largestOverlap };
