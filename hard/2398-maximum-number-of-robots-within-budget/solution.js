/**
 * @param {number[]} chargeTimes
 * @param {number[]} runningCosts
 * @param {number} budget
 * @return {number}
 */
var maximumRobots = function (chargeTimes, runningCosts, budget) {
  const n = chargeTimes.length;
  const dq = new Array(n); // indices, chargeTimes decreasing from head to tail
  let head = 0, tail = 0;
  let best = 0, left = 0, runSum = 0;
  for (let right = 0; right < n; right++) {
    while (tail > head && chargeTimes[dq[tail - 1]] <= chargeTimes[right]) tail--;
    dq[tail++] = right;
    runSum += runningCosts[right];
    // shrink while the window [left, right] is too expensive
    while (tail > head && chargeTimes[dq[head]] + (right - left + 1) * runSum > budget) {
      if (dq[head] === left) head++;
      runSum -= runningCosts[left];
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
};

module.exports = { maximumRobots };
