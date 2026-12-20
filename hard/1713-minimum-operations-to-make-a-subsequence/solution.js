/**
 * @param {number[]} target
 * @param {number[]} arr
 * @return {number}
 */
var minOperations = function (target, arr) {
  const pos = new Map(); // target values are distinct
  target.forEach((v, i) => pos.set(v, i));
  const tails = []; // tails[L] = smallest tail of an increasing run of length L + 1
  for (const v of arr) {
    const i = pos.get(v);
    if (i === undefined) continue;
    let lo = 0;
    let hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] < i) lo = mid + 1;
      else hi = mid;
    }
    tails[lo] = i;
  }
  return target.length - tails.length;
};

module.exports = { minOperations };
