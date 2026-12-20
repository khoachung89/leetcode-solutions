/**
 * @param {string} s
 * @param {string} sub
 * @param {character[][]} mappings
 * @return {boolean}
 */
var matchReplacement = function (s, sub, mappings) {
  // can[a * 128 + b] is true when character a of sub may turn into character b
  const can = new Uint8Array(128 * 128);
  for (const [oldC, newC] of mappings) can[oldC.charCodeAt(0) * 128 + newC.charCodeAt(0)] = 1;
  const n = s.length, m = sub.length;
  for (let i = 0; i + m <= n; i++) {
    let ok = true;
    for (let j = 0; j < m; j++) {
      const a = sub.charCodeAt(j), b = s.charCodeAt(i + j);
      if (a !== b && !can[a * 128 + b]) { ok = false; break; }
    }
    if (ok) return true;
  }
  return false;
};

module.exports = { matchReplacement };
