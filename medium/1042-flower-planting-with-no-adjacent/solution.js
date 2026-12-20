/**
 * @param {number} n
 * @param {number[][]} paths
 * @return {number[]}
 */
var gardenNoAdj = function (n, paths) {
  const graph = Array.from({ length: n }, () => []);
  for (const [x, y] of paths) {
    graph[x - 1].push(y - 1);
    graph[y - 1].push(x - 1);
  }
  const answer = new Array(n).fill(0); // 0 = not planted yet
  for (let g = 0; g < n; g++) {
    // at most 3 neighbours, so at least one of the 4 types is always free
    const used = new Array(5).fill(false);
    for (const v of graph[g]) used[answer[v]] = true;
    let t = 1;
    while (used[t]) t++;
    answer[g] = t;
  }
  return answer;
};

module.exports = { gardenNoAdj };
