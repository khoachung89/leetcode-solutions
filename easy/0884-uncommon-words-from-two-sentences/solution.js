/**
 * @param {string} s1
 * @param {string} s2
 * @return {string[]}
 */
var uncommonFromSentences = function (s1, s2) {
  // A word is uncommon exactly when it appears once across both sentences together.
  const counts = new Map();
  for (const w of `${s1} ${s2}`.split(" ")) {
    if (w) counts.set(w, (counts.get(w) || 0) + 1);
  }
  const out = [];
  for (const [w, c] of counts) if (c === 1) out.push(w);
  return out;
};

module.exports = { uncommonFromSentences };
