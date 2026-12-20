export function buildMatrix(k: number, rowConditions: number[][], colConditions: number[][]): number[][] {
  // Kahn's algorithm on 1..k; returns value -> position, or null on a cycle
  const topo = (conditions: number[][]): number[] | null => {
    const out: number[][] = Array.from({ length: k + 1 }, () => []);
    const indeg: number[] = new Array(k + 1).fill(0);
    for (const [a, b] of conditions) {
      out[a].push(b);
      indeg[b]++;
    }
    const queue: number[] = [];
    for (let v = 1; v <= k; v++) if (indeg[v] === 0) queue.push(v);
    const pos: number[] = new Array(k + 1).fill(0);
    for (let head = 0; head < queue.length; head++) {
      const v = queue[head];
      pos[v] = head;
      for (const w of out[v]) {
        if (--indeg[w] === 0) queue.push(w);
      }
    }
    return queue.length === k ? pos : null;
  };

  const row = topo(rowConditions);
  const col = topo(colConditions);
  if (row === null || col === null) return [];
  const matrix: number[][] = Array.from({ length: k }, () => new Array(k).fill(0));
  for (let v = 1; v <= k; v++) matrix[row[v]][col[v]] = v;
  return matrix;
}
