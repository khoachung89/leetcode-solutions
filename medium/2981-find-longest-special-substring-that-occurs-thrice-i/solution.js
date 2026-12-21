/**
 * @param {string} s
 * @return {number}
 */
var maximumLength = function (s) {
  const top = Array.from({ length: 26 }, () => [0, 0, 0]); // three longest runs per letter
  const n = s.length;
  for (let i = 0; i < n; ) {
    let j = i;
    while (j < n && s[j] === s[i]) j++;
    const run = j - i;
    const t = top[s.charCodeAt(i) - 97];
    if (run > t[2]) {
      t[2] = run;
      t.sort((x, y) => y - x);
    }
    i = j;
  }
  let best = 0;
  for (const [a, b, c] of top) best = Math.max(best, a - 2, Math.min(a - 1, b), c);
  return best > 0 ? best : -1;
};

module.exports = { maximumLength };
