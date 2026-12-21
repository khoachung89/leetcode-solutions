/**
 * @param {number[]} nums
 * @return {number}
 */
var countPairs = function (nums) {
  // one swap in each number equals two swaps in the larger one, so after sorting
  // we look up every value reachable from x with at most two swaps
  const seen = new Map();
  let total = 0;
  const toNum = (d) => {
    let v = 0;
    for (const c of d) v = v * 10 + c;
    return v;
  };
  for (const x of [...nums].sort((a, b) => a - b)) {
    const d = String(x).split("").map(Number);
    const L = d.length;
    const variants = new Set([x]);
    for (let i = 0; i < L; i++) {
      for (let j = i + 1; j < L; j++) {
        if (d[i] === d[j]) continue;
        [d[i], d[j]] = [d[j], d[i]];
        variants.add(toNum(d));
        for (let p = 0; p < L; p++) {
          for (let q = p + 1; q < L; q++) {
            if (d[p] === d[q]) continue;
            [d[p], d[q]] = [d[q], d[p]];
            variants.add(toNum(d));
            [d[p], d[q]] = [d[q], d[p]];
          }
        }
        [d[i], d[j]] = [d[j], d[i]];
      }
    }
    for (const v of variants) total += seen.get(v) || 0;
    seen.set(x, (seen.get(x) || 0) + 1);
  }
  return total;
};

module.exports = { countPairs };
