/**
 * @param {string[]} queries
 * @param {string[]} words
 * @return {number[]}
 */
var numSmallerByFrequency = function (queries, words) {
  const f = (s) => {
    let best = "{"; // just after 'z'
    let count = 0;
    for (const c of s) {
      if (c < best) {
        best = c;
        count = 1;
      } else if (c === best) count++;
    }
    return count;
  };
  const size = 12;
  const cnt = new Array(size).fill(0);
  for (const w of words) cnt[f(w)]++;
  // greater[v] = number of words with f(word) > v
  const greater = new Array(size).fill(0);
  for (let v = size - 2; v >= 0; v--) greater[v] = greater[v + 1] + cnt[v + 1];
  return queries.map((q) => greater[Math.min(f(q), size - 1)]);
};

module.exports = { numSmallerByFrequency };
