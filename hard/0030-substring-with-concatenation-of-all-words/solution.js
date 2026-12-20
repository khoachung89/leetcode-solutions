/**
 * @param {string} s
 * @param {string[]} words
 * @return {number[]}
 */
var findSubstring = function (s, words) {
  const L = words[0].length;
  const n = words.length;
  const need = new Map();
  for (const w of words) need.set(w, (need.get(w) || 0) + 1);
  const result = [];
  // words line up on one of L "tracks": starts offset, offset + L, offset + 2L, ...
  for (let offset = 0; offset < L; offset++) {
    const window = new Map();
    let left = offset;
    let count = 0; // words currently in the window
    for (let right = offset; right + L <= s.length; right += L) {
      const w = s.substring(right, right + L);
      if (!need.has(w)) {
        // no valid window can contain w: restart after it
        window.clear();
        count = 0;
        left = right + L;
        continue;
      }
      window.set(w, (window.get(w) || 0) + 1);
      count++;
      while (window.get(w) > need.get(w)) {
        // too many copies of w: shrink from the left
        const lw = s.substring(left, left + L);
        window.set(lw, window.get(lw) - 1);
        left += L;
        count--;
      }
      if (count === n) {
        result.push(left);
        const lw = s.substring(left, left + L); // slide one word forward
        window.set(lw, window.get(lw) - 1);
        left += L;
        count--;
      }
    }
  }
  return result;
};

module.exports = { findSubstring };
