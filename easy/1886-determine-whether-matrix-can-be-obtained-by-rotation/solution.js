/**
 * @param {number[][]} mat
 * @param {number[][]} target
 * @return {boolean}
 */
var findRotation = function (mat, target) {
  const n = mat.length;
  // ok[r] stays true while rotation by r * 90 degrees clockwise still matches.
  const ok = [true, true, true, true];
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const t = target[i][j];
      if (mat[i][j] !== t) ok[0] = false;
      if (mat[n - 1 - j][i] !== t) ok[1] = false; // 90 degrees
      if (mat[n - 1 - i][n - 1 - j] !== t) ok[2] = false; // 180 degrees
      if (mat[j][n - 1 - i] !== t) ok[3] = false; // 270 degrees
    }
  }
  return ok.some((x) => x);
};

module.exports = { findRotation };
