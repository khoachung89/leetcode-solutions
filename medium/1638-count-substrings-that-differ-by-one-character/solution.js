/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var countSubstrings = function (s, t) {
  const n = s.length, m = t.length;
  const grid = () => Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  const left = grid(); // common run ending just before s[i] and t[j]
  for (let i = 1; i <= n; i++)
    for (let j = 1; j <= m; j++)
      if (s[i - 1] === t[j - 1]) left[i][j] = left[i - 1][j - 1] + 1;
  const right = grid(); // common run starting at s[i] and t[j]
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      if (s[i] === t[j]) right[i][j] = right[i + 1][j + 1] + 1;
  let total = 0;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++)
      if (s[i] !== t[j]) total += (left[i][j] + 1) * (right[i + 1][j + 1] + 1);
  return total;
};

module.exports = { countSubstrings };
