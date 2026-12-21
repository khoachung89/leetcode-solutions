/**
 * @param {number} n
 * @param {number[][]} pick
 * @return {number}
 */
var winningPlayerCount = function (n, pick) {
  const counts = Array.from({ length: n }, () => new Array(11).fill(0)); // counts[player][color]
  for (const [player, color] of pick) counts[player][color]++;
  let winners = 0;
  for (let i = 0; i < n; i++) if (Math.max(...counts[i]) > i) winners++;
  return winners;
};

module.exports = { winningPlayerCount };
