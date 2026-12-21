type Frame = [number, number, number, number, number, number | undefined, boolean];

export function longestSpecialPath(edges: number[][], nums: number[]): number[] {
  const n = nums.length;
  const adj: [number, number][][] = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }
  const dist: number[] = []; // dist[d]: distance from the root to the path node at depth d
  const last = new Map<number, number>(); // value -> deepest depth where it occurs on the current path
  let bestLen = 0, bestNodes = 1;
  // frame: [node, parent, distance, m1, m2, saved, leaving]; m1 >= m2 are the two largest
  // "previous occurrence" depths on the path (-1 when none)
  const stack: Frame[] = [[0, -1, 0, -1, -1, undefined, false]];
  while (stack.length > 0) {
    let [node, parent, dd, m1, m2, saved, leaving] = stack.pop()!;
    const x = nums[node];
    if (leaving) {
      dist.pop();
      if (saved === undefined) last.delete(x);
      else last.set(x, saved);
      continue;
    }
    const d = dist.length;
    dist.push(dd);
    const prev = last.get(x) ?? -1;
    if (prev > m1) {
      m2 = m1;
      m1 = prev;
    } else if (prev > m2) {
      m2 = prev;
    }
    const start = m2 + 1; // at most one repeated pair may stay inside the window
    const length = dd - dist[start], nodes = d - start + 1;
    if (length > bestLen || (length === bestLen && nodes < bestNodes)) {
      bestLen = length;
      bestNodes = nodes;
    }
    stack.push([node, parent, dd, m1, m2, last.get(x), true]);
    last.set(x, d);
    for (const [nxt, w] of adj[node]) {
      if (nxt !== parent) stack.push([nxt, node, dd + w, m1, m2, undefined, false]);
    }
  }
  return [bestLen, bestNodes];
}
