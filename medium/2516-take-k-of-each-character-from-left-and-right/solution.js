/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var takeCharacters = function (s, k) {
  const total = [0, 0, 0];
  for (const ch of s) total[ch.charCodeAt(0) - 97]++;
  if (Math.min(...total) < k) return -1;
  // Keep the longest middle window that leaves at least k of each letter outside.
  const limit = total.map((t) => t - k);
  const inside = [0, 0, 0];
  let best = 0;
  let left = 0;
  for (let right = 0; right < s.length; right++) {
    const c = s.charCodeAt(right) - 97;
    inside[c]++;
    while (inside[c] > limit[c]) {
      inside[s.charCodeAt(left) - 97]--;
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return s.length - best;
};

module.exports = { takeCharacters };
