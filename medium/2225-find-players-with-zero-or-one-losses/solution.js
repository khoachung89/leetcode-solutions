/**
 * @param {number[][]} matches
 * @return {number[][]}
 */
var findWinners = function (matches) {
  const losses = new Map(); // every player who appeared -> number of losses
  for (const [winner, loser] of matches) {
    if (!losses.has(winner)) losses.set(winner, 0);
    losses.set(loser, (losses.get(loser) || 0) + 1);
  }
  const never = [], once = [];
  for (const [player, count] of losses) {
    if (count === 0) never.push(player);
    else if (count === 1) once.push(player);
  }
  never.sort((a, b) => a - b);
  once.sort((a, b) => a - b);
  return [never, once];
};

module.exports = { findWinners };
