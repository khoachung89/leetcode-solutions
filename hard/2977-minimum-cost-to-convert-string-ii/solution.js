/**
 * @param {string} source
 * @param {string} target
 * @param {string[]} original
 * @param {string[]} changed
 * @param {number[]} cost
 * @return {number}
 */
var minimumCost = function (source, target, original, changed, cost) {
  const INF = Infinity;
  const children = [new Map()];
  const nodeId = [-1];
  let count = 0;
  const insert = (word) => {
    let node = 0;
    for (const ch of word) {
      let nxt = children[node].get(ch);
      if (nxt === undefined) {
        nxt = children.length;
        children[node].set(ch, nxt);
        children.push(new Map());
        nodeId.push(-1);
      }
      node = nxt;
    }
    if (nodeId[node] < 0) nodeId[node] = count++;
    return nodeId[node];
  };
  const edges = original.map((a, e) => [insert(a), insert(changed[e]), cost[e]]);
  const dist = Array.from({ length: count }, (_, i) => {
    const row = new Array(count).fill(INF);
    row[i] = 0;
    return row;
  });
  for (const [u, v, c] of edges) if (c < dist[u][v]) dist[u][v] = c;
  for (let k = 0; k < count; k++)
    for (let i = 0; i < count; i++) {
      const dik = dist[i][k];
      if (dik === INF) continue;
      const di = dist[i], dk = dist[k];
      for (let j = 0; j < count; j++) if (dik + dk[j] < di[j]) di[j] = dik + dk[j];
    }

  const n = source.length;
  const dp = new Array(n + 1).fill(INF);
  dp[0] = 0;
  for (let i = 0; i < n; i++) {
    const base = dp[i];
    if (base === INF) continue;
    if (source[i] === target[i] && base < dp[i + 1]) dp[i + 1] = base;
    let p = 0, q = 0;
    for (let j = i; j < n; j++) {
      p = children[p].get(source[j]);
      q = children[q].get(target[j]);
      if (p === undefined || q === undefined) break;
      const u = nodeId[p], v = nodeId[q];
      if (u >= 0 && v >= 0 && base + dist[u][v] < dp[j + 1]) dp[j + 1] = base + dist[u][v];
    }
  }
  return dp[n] === INF ? -1 : dp[n];
};

module.exports = { minimumCost };
