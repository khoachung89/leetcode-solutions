/**
 * @param {string[]} words
 * @return {number}
 */
var countPairs = function (words) {
  const groups = new Map();
  let pairs = 0;
  for (const w of words) {
    const base = w.charCodeAt(0);
    let key = "";
    for (let i = 0; i < w.length; i++) {
      key += String.fromCharCode(97 + ((w.charCodeAt(i) - base + 26) % 26));
    }
    const seen = groups.get(key) || 0;
    pairs += seen;
    groups.set(key, seen + 1);
  }
  return pairs;
};

module.exports = { countPairs };
