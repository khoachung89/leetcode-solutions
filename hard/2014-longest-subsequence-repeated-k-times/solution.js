/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var longestSubsequenceRepeatedK = function (s, k) {
  const freq = new Array(26).fill(0);
  for (const ch of s) freq[ch.charCodeAt(0) - 97]++;
  const letters = [];
  for (let c = 0; c < 26; c++) if (freq[c] >= k) letters.push(String.fromCharCode(97 + c));

  // is t repeated k times a subsequence of s? greedy matching, wrapping around t
  const repeated = (t) => {
    let i = 0, reps = 0;
    for (const ch of s) {
      if (ch === t[i]) {
        i++;
        if (i === t.length) {
          i = 0;
          if (++reps === k) return true;
        }
      }
    }
    return false;
  };

  let ans = "";
  const queue = [""];
  // BFS by length; the last valid candidate is the longest and lexicographically largest
  for (let head = 0; head < queue.length; head++) {
    const cur = queue[head];
    for (const c of letters) {
      const nxt = cur + c;
      if (repeated(nxt)) {
        ans = nxt;
        queue.push(nxt);
      }
    }
  }
  return ans;
};

module.exports = { longestSubsequenceRepeatedK };
