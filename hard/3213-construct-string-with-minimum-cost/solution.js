/**
 * @param {string} target
 * @param {string[]} words
 * @param {number[]} costs
 * @return {number}
 */
var minimumCost = function (target, words, costs) {
  const INF = Number.MAX_SAFE_INTEGER;
  // Aho-Corasick automaton over the words; node count is at most total word length + 1.
  let total = 1;
  for (const w of words) total += w.length;
  const go = new Int32Array(total * 26).fill(-1);
  const cost = new Array(total).fill(INF); // cheapest word ending at this node
  const depth = new Int32Array(total);
  let m = 1;
  for (let k = 0; k < words.length; k++) {
    const w = words[k];
    let u = 0;
    for (let t = 0; t < w.length; t++) {
      const x = w.charCodeAt(t) - 97;
      if (go[u * 26 + x] < 0) {
        go[u * 26 + x] = m;
        depth[m] = depth[u] + 1;
        m++;
      }
      u = go[u * 26 + x];
    }
    if (costs[k] < cost[u]) cost[u] = costs[k];
  }
  const fail = new Int32Array(m);
  const out = new Int32Array(m); // nearest proper suffix node that ends a word (0 = none)
  const q = new Int32Array(m);
  let head = 0, tail = 0;
  for (let x = 0; x < 26; x++) {
    const v = go[x];
    if (v < 0) go[x] = 0;
    else q[tail++] = v;
  }
  while (head < tail) {
    const u = q[head++];
    const f = fail[u];
    out[u] = cost[f] < INF ? f : out[f];
    for (let x = 0; x < 26; x++) {
      const v = go[u * 26 + x];
      if (v < 0) go[u * 26 + x] = go[f * 26 + x];
      else {
        fail[v] = go[f * 26 + x];
        q[tail++] = v;
      }
    }
  }

  // dp[i] = cheapest way to build target[0..i)
  const n = target.length;
  const dp = new Array(n + 1).fill(INF);
  dp[0] = 0;
  let state = 0;
  for (let i = 1; i <= n; i++) {
    state = go[state * 26 + target.charCodeAt(i - 1) - 97];
    let v = cost[state] < INF ? state : out[state];
    let best = INF;
    while (v !== 0) { // every word that ends at position i, one per distinct length
      const prev = dp[i - depth[v]];
      if (prev < INF && prev + cost[v] < best) best = prev + cost[v];
      v = out[v];
    }
    dp[i] = best;
  }
  return dp[n] < INF ? dp[n] : -1;
};

module.exports = { minimumCost };
