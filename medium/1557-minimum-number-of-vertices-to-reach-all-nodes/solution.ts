export function findSmallestSetOfVertices(n: number, edges: number[][]): number[] {
  const hasIncoming: boolean[] = new Array(n).fill(false);
  for (const [, to] of edges) hasIncoming[to] = true;
  // A node nobody points to can only be reached by starting there.
  const result: number[] = [];
  for (let v = 0; v < n; v++) if (!hasIncoming[v]) result.push(v);
  return result;
}
