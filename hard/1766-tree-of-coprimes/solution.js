/**
 * @param {number[]} nums
 * @param {number[][]} edges
 * @return {number[]}
 */
var getCoprimes = function (nums, edges) {
  const n = nums.length;
  const gcd = (a, b) => { while (b) { [a, b] = [b, a % b]; } return a; };
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
  const coprime = [];
  for (let v = 0; v <= 50; v++) {
    coprime.push([]);
    for (let w = 1; w <= 50; w++) if (gcd(v, w) === 1) coprime[v].push(w);
  }
  const stacks = Array.from({ length: 51 }, () => []); // value -> [node, depth][]
  const ans = new Array(n).fill(-1);
  const depth = new Array(n).fill(0);
  const todo = [[0, -1, true]];
  while (todo.length) {
    const [u, parent, entering] = todo.pop();
    if (!entering) { stacks[nums[u]].pop(); continue; }
    let bestDepth = -1;
    for (const w of coprime[nums[u]]) {
      const st = stacks[w];
      if (st.length && st[st.length - 1][1] > bestDepth) {
        bestDepth = st[st.length - 1][1];
        ans[u] = st[st.length - 1][0];
      }
    }
    stacks[nums[u]].push([u, depth[u]]);
    todo.push([u, parent, false]);
    for (const v of adj[u]) {
      if (v !== parent) { depth[v] = depth[u] + 1; todo.push([v, u, true]); }
    }
  }
  return ans;
};

module.exports = { getCoprimes };
