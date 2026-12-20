/**
 * @param {string} s
 * @param {number} k
 * @return {boolean}
 */
var hasAllCodes = function (s, k) {
  const need = 1 << k;
  if (s.length - k + 1 < need) return false; // not enough windows to cover every code
  const seen = new Uint8Array(need);
  const mask = need - 1;
  let code = 0;
  let found = 0;
  for (let i = 0; i < s.length; i++) {
    // Rolling hash: shift in the new bit, drop the bit that left the window.
    code = ((code << 1) | (s.charCodeAt(i) - 48)) & mask;
    if (i >= k - 1 && !seen[code]) {
      seen[code] = 1;
      if (++found === need) return true;
    }
  }
  return false;
};

module.exports = { hasAllCodes };
