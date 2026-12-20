/**
 * @param {number} n
 * @param {number[]} rounds
 * @return {number[]}
 */
var mostVisited = function (n, rounds) {
  const start = rounds[0];
  const finish = rounds[rounds.length - 1];
  // Full laps add one visit to every sector, so only the partial
  // stretch from start to finish (walking forward) gets one extra.
  const result = [];
  if (start <= finish) {
    for (let s = start; s <= finish; s++) result.push(s);
  } else {
    for (let s = 1; s <= finish; s++) result.push(s);
    for (let s = start; s <= n; s++) result.push(s);
  }
  return result;
};

module.exports = { mostVisited };
