// Kahn's algorithm; null when the graph has a cycle.
function topo(adj: number[][], indegIn: number[]): number[] | null {
  const indeg = indegIn.slice();
  const order: number[] = [];
  for (let v = 0; v < adj.length; v++) if (indeg[v] === 0) order.push(v);
  for (let k = 0; k < order.length; k++) {
    for (const w of adj[order[k]]) if (--indeg[w] === 0) order.push(w);
  }
  return order.length === adj.length ? order : null;
}

export function sortItems(n: number, m: number, groupIn: number[], beforeItems: number[][]): number[] {
  // Give every ungrouped item a group of its own, so each item belongs to exactly one group.
  const group = groupIn.slice();
  for (let i = 0; i < n; i++) if (group[i] === -1) group[i] = m++;

  const itemAdj: number[][] = Array.from({ length: n }, () => []);
  const itemIn: number[] = new Array(n).fill(0);
  const groupAdj: number[][] = Array.from({ length: m }, () => []);
  const groupDeg: number[] = new Array(m).fill(0);
  for (let i = 0; i < n; i++) {
    for (const j of beforeItems[i]) {
      // j must come before i
      itemAdj[j].push(i);
      itemIn[i]++;
      if (group[j] !== group[i]) {
        // the same rule between their groups
        groupAdj[group[j]].push(group[i]);
        groupDeg[group[i]]++;
      }
    }
  }

  const itemOrder = topo(itemAdj, itemIn);
  const groupOrder = topo(groupAdj, groupDeg);
  if (itemOrder === null || groupOrder === null) return [];

  // Items keep their topological order inside each group's bucket.
  const buckets: number[][] = Array.from({ length: m }, () => []);
  for (const i of itemOrder) buckets[group[i]].push(i);
  const result: number[] = [];
  for (const g of groupOrder) result.push(...buckets[g]);
  return result;
}
