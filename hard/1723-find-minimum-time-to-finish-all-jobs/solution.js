/**
 * @param {number[]} jobs
 * @param {number} k
 * @return {number}
 */
var minimumTimeRequired = function (jobs, k) {
  const js = [...jobs].sort((a, b) => b - a); // big jobs first: failures show up early
  const n = js.length;

  const fits = (limit) => {
    const loads = new Array(k).fill(0);
    const dfs = (i) => {
      if (i === n) return true;
      const tried = new Set();
      for (let w = 0; w < k; w++) {
        if (tried.has(loads[w]) || loads[w] + js[i] > limit) continue; // equal loads are interchangeable
        tried.add(loads[w]);
        loads[w] += js[i];
        if (dfs(i + 1)) return true;
        loads[w] -= js[i];
        if (loads[w] === 0) break; // an empty worker failed, so every other empty one fails too
      }
      return false;
    };
    return dfs(0);
  };

  let lo = js[0];
  let hi = js.reduce((a, b) => a + b, 0);
  while (lo < hi) {
    // smallest limit that fits
    const mid = Math.floor((lo + hi) / 2);
    if (fits(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
};

module.exports = { minimumTimeRequired };
