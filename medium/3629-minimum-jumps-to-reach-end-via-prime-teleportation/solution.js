/**
 * @param {number[]} nums
 * @return {number}
 */
var minJumps = function (nums) {
  const n = nums.length;
  if (n === 1) return 0;
  let mx = 0;
  for (const v of nums) if (v > mx) mx = v;
  // smallest prime factor sieve
  const spf = new Int32Array(mx + 1);
  for (let i = 0; i <= mx; i++) spf[i] = i;
  for (let i = 2; i * i <= mx; i++) {
    if (spf[i] !== i) continue;
    for (let j = i * i; j <= mx; j += i) if (spf[j] === j) spf[j] = i;
  }
  // prime -> indices whose value it divides
  const holders = new Map();
  nums.forEach((v, idx) => {
    while (v > 1) {
      const p = spf[v];
      if (!holders.has(p)) holders.set(p, []);
      holders.get(p).push(idx);
      while (v % p === 0) v /= p;
    }
  });
  const dist = new Array(n).fill(-1);
  dist[0] = 0;
  const q = [0];
  for (let h = 0; h < q.length; h++) {
    const u = q[h];
    const d = dist[u] + 1;
    const nxt = [u - 1, u + 1];
    const v = nums[u];
    if (v > 1 && spf[v] === v && holders.has(v)) {
      for (const w of holders.get(v)) nxt.push(w);
      holders.delete(v); // each prime's list is used once
    }
    for (const w of nxt) {
      if (w >= 0 && w < n && dist[w] === -1) {
        dist[w] = d;
        if (w === n - 1) return d;
        q.push(w);
      }
    }
  }
  return dist[n - 1];
};

module.exports = { minJumps };
