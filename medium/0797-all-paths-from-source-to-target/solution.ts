export function allPathsSourceTarget(graph: number[][]): number[][] {
  const target = graph.length - 1;
  const paths: number[][] = [],
    path: number[] = [0];
  const dfs = (u: number): void => {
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
}
