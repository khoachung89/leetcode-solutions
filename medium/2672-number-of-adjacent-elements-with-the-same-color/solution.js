/**
 * @param {number} n
 * @param {number[][]} queries
 * @return {number[]}
 */
var colorTheArray = function (n, queries) {
  const colors = new Array(n).fill(0);
  let same = 0; // adjacent pairs with equal non-zero colors
  const ans = [];
  for (const [i, c] of queries) {
    const old = colors[i];
    for (const j of [i - 1, i + 1]) {
      if (j < 0 || j >= n) continue;
      if (old !== 0 && colors[j] === old) same--;
      if (colors[j] === c) same++;
    }
    colors[i] = c;
    ans.push(same);
  }
  return ans;
};

module.exports = { colorTheArray };
