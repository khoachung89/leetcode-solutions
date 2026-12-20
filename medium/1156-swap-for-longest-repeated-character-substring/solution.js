/**
 * @param {string} text
 * @return {number}
 */
var maxRepOpt1 = function (text) {
  const total = new Map();
  for (const ch of text) total.set(ch, (total.get(ch) || 0) + 1);
  // Runs of equal characters: [char, length].
  const runs = [];
  for (const ch of text) {
    if (runs.length && runs[runs.length - 1][0] === ch) runs[runs.length - 1][1]++;
    else runs.push([ch, 1]);
  }

  let best = 0;
  for (let i = 0; i < runs.length; i++) {
    const [ch, length] = runs[i];
    // Extend one run by one: swap in a copy of ch from elsewhere, if there is one.
    best = Math.max(best, Math.min(length + 1, total.get(ch)));
    // Join two runs of ch split by exactly one other character.
    if (i > 0 && i < runs.length - 1 && length === 1 && runs[i - 1][0] === runs[i + 1][0]) {
      const c = runs[i - 1][0];
      const joined = runs[i - 1][1] + runs[i + 1][1];
      best = Math.max(best, Math.min(joined + 1, total.get(c)));
    }
  }
  return best;
};

module.exports = { maxRepOpt1 };
