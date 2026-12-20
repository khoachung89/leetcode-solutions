/**
 * @param {number} n
 * @param {number} p
 * @param {number[]} banned
 * @param {number} k
 * @return {number[]}
 */
var minReverseOperations = function (n, p, banned, k) {
  // nxt[j] leads to the smallest unvisited index >= j of j's parity.
  const nxt = new Int32Array(n + 2);
  for (let j = 0; j < n + 2; j++) nxt[j] = j;
  const find = (j) => {
    let root = j;
    while (nxt[root] !== root) root = nxt[root];
    while (nxt[j] !== root) {
      const next = nxt[j];
      nxt[j] = root;
      j = next;
    }
    return root;
  };
  const remove = (j) => { nxt[j] = j + 2; };

  const ans = new Array(n).fill(-1);
  ans[p] = 0;
  remove(p);
  for (const b of banned) remove(b);

  const queue = [p];
  for (let head = 0; head < queue.length; head++) {
    const i = queue[head];
    const lo = 2 * Math.max(0, i - k + 1) + k - 1 - i;
    const hi = 2 * Math.min(i, n - k) + k - 1 - i;
    for (let j = find(lo); j <= hi; j = find(j + 2)) {
      ans[j] = ans[i] + 1;
      queue.push(j);
      remove(j);
    }
  }
  return ans;
};

module.exports = { minReverseOperations };
