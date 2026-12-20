/**
 * @param {string[]} words
 * @param {character[]} letters
 * @param {number[]} score
 * @return {number}
 */
var maxScoreWords = function (words, letters, score) {
  const left = new Array(26).fill(0); // letters still available
  for (const ch of letters) left[ch.charCodeAt(0) - 97]++;
  const need = []; // letter counts of each word
  const value = []; // score of each word
  for (const w of words) {
    const cnt = new Array(26).fill(0);
    let v = 0;
    for (const ch of w) {
      const k = ch.charCodeAt(0) - 97;
      cnt[k]++;
      v += score[k];
    }
    need.push(cnt);
    value.push(v);
  }

  const dfs = (i) => {
    if (i === words.length) return 0;
    let best = dfs(i + 1); // skip word i
    const cnt = need[i];
    let fits = true;
    for (let k = 0; k < 26; k++) if (cnt[k] > left[k]) fits = false;
    if (fits) {
      for (let k = 0; k < 26; k++) left[k] -= cnt[k];
      best = Math.max(best, value[i] + dfs(i + 1)); // take word i
      for (let k = 0; k < 26; k++) left[k] += cnt[k]; // undo
    }
    return best;
  };

  return dfs(0);
};

module.exports = { maxScoreWords };
