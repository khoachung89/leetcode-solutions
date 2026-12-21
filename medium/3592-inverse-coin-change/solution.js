/**
 * @param {number[]} numWays
 * @return {number[]}
 */
var findCoins = function (numWays) {
  const n = numWays.length;
  const ways = new Array(n + 1).fill(0); // ways[a]: ways to pay a with the coins chosen so far
  ways[0] = 1;
  const coins = [];
  for (let i = 1; i <= n; i++) {
    const target = numWays[i - 1];
    if (ways[i] === target) continue;
    if (ways[i] + 1 !== target) return []; // a coin of value i adds exactly one way; nothing else can fix it
    coins.push(i);
    for (let a = i; a <= n; a++) ways[a] += ways[a - i];
  }
  return coins;
};

module.exports = { findCoins };
