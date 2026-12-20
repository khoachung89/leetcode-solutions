function buildMatrix(k, rowConditions, colConditions) {
  // Kahn's algorithm on 1..k; returns value -> position, or null on a cycle
  const topo = (conditions) => {
    const out = Array.from({ length: k + 1 }, () => []);
    const indeg = new Array(k + 1).fill(0);
    for (const [a, b] of conditions) {
      out[a].push(b);
      indeg[b]++;
    }
    const queue = [];
    for (let v = 1; v <= k; v++) if (indeg[v] === 0) queue.push(v);
    const pos = new Array(k + 1).fill(0);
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
  const matrix = Array.from({ length: k }, () => new Array(k).fill(0));
  for (let v = 1; v <= k; v++) matrix[row[v]][col[v]] = v;
  return matrix;
}

module.exports = { buildMatrix };
