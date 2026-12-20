/**
 * @param {string} s
 * @return {number}
 */
var minDeletions = function (s) {
  const count = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) count[s.charCodeAt(i) - 97]++;
  const freqs = count.filter((c) => c > 0).sort((a, b) => b - a);
  let deletions = 0;
  let allowed = s.length; // the highest count the next letter may keep
  for (const f of freqs) {
    const keep = Math.min(f, allowed);
    deletions += f - keep;
    allowed = Math.max(keep - 1, 0);
  }
  return deletions;
};

module.exports = { minDeletions };
