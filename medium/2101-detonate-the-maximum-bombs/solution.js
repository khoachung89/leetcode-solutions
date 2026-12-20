/**
 * @param {number[][]} bombs
 * @return {number}
 */
var maximumDetonation = function (bombs) {
  const n = bombs.length;
  // edge i -> j when bomb j lies inside bomb i's blast circle (directed: radii differ)
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < n; i++) {
    const [xi, yi, ri] = bombs[i];
    for (let j = 0; j < n; j++) {
      if (i === j) continue;
      const dx = xi - bombs[j][0];
      const dy = yi - bombs[j][1];
      if (dx * dx + dy * dy <= ri * ri) adj[i].push(j); // values stay below 2^53
    }
  }
  let best = 0;
  for (let s = 0; s < n; s++) {
    const seen = new Array(n).fill(false);
    seen[s] = true;
    const stack = [s];
    let count = 1;
    while (stack.length > 0) {
      const u = stack.pop();
      for (const v of adj[u]) {
        if (!seen[v]) {
          seen[v] = true;
          count++;
          stack.push(v);
        }
      }
    }
    best = Math.max(best, count);
  }
  return best;
};

module.exports = { maximumDetonation };
