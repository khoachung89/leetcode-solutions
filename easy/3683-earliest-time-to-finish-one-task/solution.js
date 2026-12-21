/**
 * @param {number[][]} tasks
 * @return {number}
 */
var earliestTime = function (tasks) {
  let best = Infinity;
  for (const [s, t] of tasks) best = Math.min(best, s + t);
  return best;
};

module.exports = { earliestTime };
