/**
 * @param {number[]} nums
 * @return {number}
 */
var countPairs = function (nums) {
  // in sorted order the earlier number never has more digits, so it is enough
  // to swap digits of the later (larger) one; leading zeros may appear
  const seen = new Map();
  let total = 0;
  for (const x of [...nums].sort((a, b) => a - b)) {
    const d = String(x).split("");
    const variants = new Set([x]);
    for (let i = 0; i < d.length; i++) {
      for (let j = i + 1; j < d.length; j++) {
        if (d[i] === d[j]) continue;
        [d[i], d[j]] = [d[j], d[i]];
        variants.add(Number(d.join("")));
        [d[i], d[j]] = [d[j], d[i]];
      }
    }
    for (const v of variants) total += seen.get(v) || 0;
    seen.set(x, (seen.get(x) || 0) + 1);
  }
  return total;
};

module.exports = { countPairs };
