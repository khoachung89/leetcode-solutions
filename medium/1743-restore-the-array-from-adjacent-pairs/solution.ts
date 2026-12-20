export function restoreArray(adjacentPairs: number[][]): number[] {
  const graph = new Map<number, number[]>(); // value -> its neighbours in the array (one or two)
  for (const [a, b] of adjacentPairs) {
    if (!graph.has(a)) graph.set(a, []);
    if (!graph.has(b)) graph.set(b, []);
    graph.get(a)!.push(b);
    graph.get(b)!.push(a);
  }
  // an end of the array has only one neighbour
  let start = 0;
  for (const [v, nb] of graph) {
    if (nb.length === 1) {
      start = v;
      break;
    }
  }
  const result: number[] = [start];
  let prev: number | null = null;
  let cur = start;
  for (let i = 0; i < adjacentPairs.length; i++) {
    // step to the neighbour we did not come from
    const nb = graph.get(cur)!;
    const next = nb[0] !== prev ? nb[0] : nb[1];
    result.push(next);
    prev = cur;
    cur = next;
  }
  return result;
}
