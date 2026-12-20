/**
 * @param {number[][]} tasks
 * @return {number}
 */
var minimumEffort = function (tasks) {
  // Do tasks with the largest slack (minimum - actual) first.
  // Build the answer backwards: process the task done LAST first.
  const order = tasks.slice().sort((a, b) => (a[1] - a[0]) - (b[1] - b[0]));
  let need = 0; // energy needed to finish the tasks processed so far
  for (const [actual, minimum] of order) need = Math.max(need + actual, minimum);
  return need;
};

module.exports = { minimumEffort };
