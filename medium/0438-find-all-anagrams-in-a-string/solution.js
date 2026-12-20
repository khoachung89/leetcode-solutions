/**
 * @param {string} s
 * @param {string} p
 * @return {number[]}
 */
var findAnagrams = function (s, p) {
  const m = p.length;
  if (m > s.length) return [];
  const need = new Array(26).fill(0);
  for (const ch of p) need[ch.charCodeAt(0) - 97]++;
  const windowCount = new Array(26).fill(0);
  // matched = letters whose window count equals the needed count
  let matched = need.filter((c) => c === 0).length;
  const result = [];
  for (let right = 0; right < s.length; right++) {
    const i = s.charCodeAt(right) - 97;
    windowCount[i]++;
    if (windowCount[i] === need[i]) matched++;
    else if (windowCount[i] === need[i] + 1) matched--;
    const left = right - m;
    if (left >= 0) {
      // drop the letter that left the window
      const j = s.charCodeAt(left) - 97;
      windowCount[j]--;
      if (windowCount[j] === need[j]) matched++;
      else if (windowCount[j] === need[j] - 1) matched--;
    }
    if (matched === 26) result.push(right - m + 1);
  }
  return result;
};

module.exports = { findAnagrams };
