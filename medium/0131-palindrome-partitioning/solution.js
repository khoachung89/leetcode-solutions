/**
 * @param {string} s
 * @return {string[][]}
 */
var partition = function (s) {
  const n = s.length;
  // pal[i][j]: s[i..j] is a palindrome. Fill from the right so pal[i+1][j-1] is ready.
  const pal = Array.from({ length: n }, () => new Array(n).fill(false));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = i; j < n; j++) {
      pal[i][j] = s[i] === s[j] && (j - i < 2 || pal[i + 1][j - 1]);
    }
  }

  const result = [];
  const parts = [];
  const cut = (start) => {
    if (start === n) {
      result.push([...parts]);
      return;
    }
    for (let end = start; end < n; end++) {
      if (!pal[start][end]) continue;
      parts.push(s.slice(start, end + 1)); // take s[start..end] as the next piece
      cut(end + 1);
      parts.pop();
    }
  };
  cut(0);
  return result;
};

module.exports = { partition };
