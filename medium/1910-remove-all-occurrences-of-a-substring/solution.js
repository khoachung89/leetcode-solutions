/**
 * @param {string} s
 * @param {string} part
 * @return {string}
 */
var removeOccurrences = function (s, part) {
  // Build the result like a stack; whenever its end spells `part`, pop it.
  const k = part.length;
  const out = [];
  for (const ch of s) {
    out.push(ch);
    if (out.length >= k && ch === part[k - 1]) {
      let match = true;
      for (let j = 0; j < k; j++) {
        if (out[out.length - k + j] !== part[j]) { match = false; break; }
      }
      if (match) out.length -= k;
    }
  }
  return out.join("");
};

module.exports = { removeOccurrences };
