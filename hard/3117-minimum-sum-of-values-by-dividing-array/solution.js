/**
 * @param {number[]} nums
 * @param {number[]} andValues
 * @return {number}
 */
var minimumValueSum = function (nums, andValues) {
  const m = andValues.length;
  const FRESH = -1; // all bits set: the open piece has no elements yet
  // cur[j]: AND of the open piece j -> smallest sum of the closed pieces' last values
  let cur = Array.from({ length: m + 1 }, () => new Map());
  cur[0].set(FRESH, 0);
  for (const x of nums) {
    const nxt = Array.from({ length: m + 1 }, () => new Map());
    for (let j = 0; j < m; j++) {
      const t = andValues[j];
      for (const [a, cost] of cur[j]) {
        const na = a & x;
        if ((na & t) !== t) continue; // a needed bit is gone for good
        const keep = nxt[j].get(na);
        if (keep === undefined || cost < keep) nxt[j].set(na, cost);
        if (na === t) {
          const closed = nxt[j + 1].get(FRESH);
          if (closed === undefined || cost + x < closed) nxt[j + 1].set(FRESH, cost + x);
        }
      }
    }
    cur = nxt;
  }
  const ans = cur[m].get(FRESH);
  return ans === undefined ? -1 : ans;
};

module.exports = { minimumValueSum };
