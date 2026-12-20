/**
 * @param {number[]} reward1
 * @param {number[]} reward2
 * @param {number} k
 * @return {number}
 */
var miceAndCheese = function (reward1, reward2, k) {
  const n = reward1.length;
  const gains = new Array(n);
  let total = 0;
  for (let i = 0; i < n; i++) {
    total += reward2[i];
    gains[i] = reward1[i] - reward2[i];
  }
  gains.sort((a, b) => b - a);
  for (let i = 0; i < k; i++) total += gains[i];
  return total;
};

module.exports = { miceAndCheese };
