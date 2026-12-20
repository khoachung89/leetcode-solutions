// Kahn's algorithm; null when the graph has a cycle.
function topo(adj, indeg) {
  indeg = indeg.slice();
  const order = [];
  for (let v = 0; v < adj.length; v++) if (indeg[v] === 0) order.push(v);
  for (let k = 0; k < order.length; k++) {
    for (const w of adj[order[k]]) if (--indeg[w] === 0) order.push(w);
  }
  return order.length === adj.length ? order : null;
}

/**
 * @param {number} n
 * @param {number} m
 * @param {number[]} group
 * @param {number[][]} beforeItems
 * @return {number[]}
 */
var sortItems = function (n, m, group, beforeItems) {
  // Give every ungrouped item a group of its own, so each item belongs to exactly one group.
  group = group.slice();
  for (let i = 0; i < n; i++) if (group[i] === -1) group[i] = m++;

  const itemAdj = Array.from({ length: n }, () => []);
  const itemIn = new Array(n).fill(0);
  const groupAdj = Array.from({ length: m }, () => []);
  const groupIn = new Array(m).fill(0);
  for (let i = 0; i < n; i++) {
    for (const j of beforeItems[i]) {
      // j must come before i
      itemAdj[j].push(i);
      itemIn[i]++;
      if (group[j] !== group[i]) {
        // the same rule between their groups
        groupAdj[group[j]].push(group[i]);
        groupIn[group[i]]++;
      }
    }
  }

  const itemOrder = topo(itemAdj, itemIn);
  const groupOrder = topo(groupAdj, groupIn);
  if (itemOrder === null || groupOrder === null) return [];

  // Items keep their topological order inside each group's bucket.
  const buckets = Array.from({ length: m }, () => []);
  for (const i of itemOrder) buckets[group[i]].push(i);
  const result = [];
  for (const g of groupOrder) result.push(...buckets[g]);
  return result;
};

module.exports = { sortItems };
