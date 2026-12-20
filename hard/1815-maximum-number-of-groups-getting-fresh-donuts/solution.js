/**
 * @param {number} batchSize
 * @param {number[]} groups
 * @return {number}
 */
var maxHappyGroups = function (batchSize, groups) {
  const b = batchSize;
  const cnt = new Array(b).fill(0);
  for (const g of groups) cnt[g % b]++;
  let ans = cnt[0];
  cnt[0] = 0;
  // Pair r with b - r: each such pair makes one leftover-free round.
  for (let r = 1; r < b; r++) {
    const s = b - r;
    if (r < s) {
      const p = Math.min(cnt[r], cnt[s]);
      ans += p;
      cnt[r] -= p;
      cnt[s] -= p;
    } else if (r === s) {
      ans += Math.floor(cnt[r] / 2);
      cnt[r] %= 2;
    }
  }
  // Encode the remaining counts in base 31 (each count is at most 30).
  const pow = new Array(b).fill(1);
  for (let r = 2; r < b; r++) pow[r] = pow[r - 1] * 31;
  let key = 0;
  for (let r = 1; r < b; r++) key += cnt[r] * pow[r];
  const memo = new Map();
  // The leftover is fixed by which groups are already served, so key alone identifies the state.
  const dfs = (key, left) => {
    if (key === 0) return 0;
    const hit = memo.get(key);
    if (hit !== undefined) return hit;
    const happy = left === 0 ? 1 : 0;
    let best = 0;
    for (let r = 1; r < b; r++) {
      if (cnt[r] > 0) {
        cnt[r]--;
        best = Math.max(best, happy + dfs(key - pow[r], (left + r) % b));
        cnt[r]++;
      }
    }
    memo.set(key, best);
    return best;
  };
  return ans + dfs(key, 0);
};

module.exports = { maxHappyGroups };
