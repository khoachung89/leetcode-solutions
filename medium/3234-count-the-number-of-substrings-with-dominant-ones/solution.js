/**
 * @param {string} s
 * @return {number}
 */
var numberOfSubstrings = function (s) {
  const n = s.length;
  const zeros = [];
  for (let i = 0; i < n; i++) if (s[i] === "0") zeros.push(i);
  let res = 0, idx = 0; // zeros[idx] is the first zero at or after the start i
  for (let i = 0; i < n; i++) {
    while (idx < zeros.length && zeros[idx] < i) idx++;
    // no zeros: every end before the next zero works
    let hi = idx < zeros.length ? zeros[idx] - 1 : n - 1;
    res += Math.max(0, hi - i + 1);
    // exactly z zeros: the end lies in [zeros[idx+z-1], next zero - 1]
    for (let z = 1; idx + z - 1 < zeros.length; z++) {
      const need = i + z * z + z - 1; // shortest end with ones >= z * z
      if (need >= n) break;
      const lo = Math.max(zeros[idx + z - 1], need);
      hi = idx + z < zeros.length ? zeros[idx + z] - 1 : n - 1;
      res += Math.max(0, hi - lo + 1);
    }
  }
  return res;
};

module.exports = { numberOfSubstrings };
