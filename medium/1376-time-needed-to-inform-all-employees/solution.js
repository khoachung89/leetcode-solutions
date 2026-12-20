/**
 * @param {number} n
 * @param {number} headID
 * @param {number[]} manager
 * @param {number[]} informTime
 * @return {number}
 */
var numOfMinutes = function (n, headID, manager, informTime) {
  const children = Array.from({ length: n }, () => []);
  for (let emp = 0; emp < n; emp++) {
    if (manager[emp] !== -1) children[manager[emp]].push(emp);
  }
  // Iterative DFS carrying the moment each employee hears the news.
  let best = 0;
  const stack = [[headID, 0]];
  while (stack.length) {
    const [emp, time] = stack.pop();
    best = Math.max(best, time);
    for (const child of children[emp]) stack.push([child, time + informTime[emp]]);
  }
  return best;
};

module.exports = { numOfMinutes };
