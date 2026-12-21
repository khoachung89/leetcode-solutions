/**
 * @param {number[][]} fruits
 * @return {number}
 */
var maxCollectedFruits = function (fruits) {
  const n = fruits.length;
  // the child from (0, 0) has exactly n-1 moves, so it must walk the diagonal
  let total = 0;
  for (let i = 0; i < n; i++) total += fruits[i][i];

  // child from (0, n-1) moving down (get(i, j) reads the grid, maybe transposed);
  // it stays strictly above the diagonal and can be at column j only if j >= n-1-i
  const bestUpper = (get) => {
    let prev = new Array(n).fill(-Infinity);
    prev[n - 1] = get(0, n - 1);
    for (let i = 1; i < n - 1; i++) {
      const cur = new Array(n).fill(-Infinity);
      for (let j = Math.max(i + 1, n - 1 - i); j < n; j++) {
        const b = Math.max(prev[j - 1], prev[j], j + 1 < n ? prev[j + 1] : -Infinity);
        cur[j] = b + get(i, j);
      }
      prev = cur;
    }
    return prev[n - 1];
  };

  return total + bestUpper((i, j) => fruits[i][j]) + bestUpper((i, j) => fruits[j][i]);
};

module.exports = { maxCollectedFruits };
