/**
 * @param {string[]} words
 * @param {string} target
 * @return {number}
 */
var minValidStrings = function (words, target) {
  const n = target.length;
  // reach[i] = longest prefix of some word that matches target at i
  const reach = new Int32Array(n);
  for (const w of words) {
    const s = w + "#" + target;
    const m = s.length;
    const z = new Int32Array(m);
    let l = 0, r = 0;
    for (let i = 1; i < m; i++) {
      if (i < r) z[i] = Math.min(r - i, z[i - l]);
      while (i + z[i] < m && s.charCodeAt(z[i]) === s.charCodeAt(i + z[i])) z[i]++;
      if (i + z[i] > r) { l = i; r = i + z[i]; }
    }
    const off = w.length + 1;
    for (let i = 0; i < n; i++) if (z[off + i] > reach[i]) reach[i] = z[off + i];
  }

  // from i we can jump to any of i+1 .. i+reach[i]: fewest jumps to n
  let count = 0, end = 0, far = 0;
  for (let i = 0; i < n; i++) {
    far = Math.max(far, i + reach[i]);
    if (i === end) {
      if (far <= i) return -1;
      count++;
      end = far;
      if (end >= n) break;
    }
  }
  return count;
};

module.exports = { minValidStrings };
