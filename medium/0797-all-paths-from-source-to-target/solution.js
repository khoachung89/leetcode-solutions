/**
 * @param {number[][]} graph
 * @return {number[][]}
 */
var allPathsSourceTarget = function (graph) {
  const target = graph.length - 1;
  const paths = [],
    path = [0];
  const dfs = (u) => {
    if (u === target) {
      paths.push(path.slice()); // copy: path keeps changing
      return;
    }
    for (const v of graph[u]) {
      path.push(v);
      dfs(v);
      path.pop(); // backtrack
    }
  };
  dfs(0);
  return paths;
};

module.exports = { allPathsSourceTarget };
