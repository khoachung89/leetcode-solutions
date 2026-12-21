/**
 * @param {number} n
 * @param {number} k
 * @param {number[][]} invocations
 * @return {number[]}
 */
var remainingMethods = function (n, k, invocations) {
  const graph = Array.from({ length: n }, () => []);
  for (const [a, b] of invocations) graph[a].push(b);
  // 1. Mark every method reachable from k: the suspicious group.
  const suspicious = new Array(n).fill(false);
  suspicious[k] = true;
  const stack = [k];
  while (stack.length) {
    const u = stack.pop();
    for (const v of graph[u]) {
      if (!suspicious[v]) { suspicious[v] = true; stack.push(v); }
    }
  }
  // 2. If a method outside the group calls into it, nothing can be removed.
  const all = Array.from({ length: n }, (_, i) => i);
  for (const [a, b] of invocations) {
    if (!suspicious[a] && suspicious[b]) return all;
  }
  return all.filter((i) => !suspicious[i]);
};

module.exports = { remainingMethods };
