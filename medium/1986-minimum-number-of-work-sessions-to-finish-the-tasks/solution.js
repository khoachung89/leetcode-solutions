/**
 * @param {number[]} tasks
 * @param {number} sessionTime
 * @return {number}
 */
var minSessions = function (tasks, sessionTime) {
  const n = tasks.length;
  const full = 1 << n;
  // cnt[mask], used[mask]: sessions opened and time used in the last one,
  // minimal lexicographically over all orders of the tasks in mask
  const cnt = new Int32Array(full).fill(n + 1);
  const used = new Int32Array(full);
  cnt[0] = 1;
  for (let mask = 0; mask < full; mask++) {
    if (cnt[mask] > n) continue;
    for (let i = 0; i < n; i++) {
      if ((mask >> i) & 1) continue;
      const t = tasks[i];
      let c = cnt[mask], u = used[mask] + t;
      if (u > sessionTime) {
        c++;
        u = t;
      }
      const nm = mask | (1 << i);
      if (c < cnt[nm] || (c === cnt[nm] && u < used[nm])) {
        cnt[nm] = c;
        used[nm] = u;
      }
    }
  }
  return cnt[full - 1];
};

module.exports = { minSessions };
