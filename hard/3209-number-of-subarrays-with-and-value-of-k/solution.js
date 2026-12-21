/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countSubarrays = function (nums, k) {
  // vals[j], cnts[j]: AND value and how many subarrays ending at the current index have it.
  // Each extension can only clear bits, so there are at most ~31 distinct values.
  let vals = [], cnts = [];
  let total = 0;
  for (const x of nums) {
    const nv = [], nc = [];
    for (let j = 0; j < vals.length; j++) {
      const w = vals[j] & x;
      if (nv.length && nv[nv.length - 1] === w) nc[nc.length - 1] += cnts[j];
      else {
        nv.push(w);
        nc.push(cnts[j]);
      }
    }
    if (nv.length && nv[nv.length - 1] === x) nc[nc.length - 1] += 1; // the one-element subarray [x]
    else {
      nv.push(x);
      nc.push(1);
    }
    vals = nv;
    cnts = nc;
    for (let j = 0; j < vals.length; j++) if (vals[j] === k) total += cnts[j];
  }
  return total;
};

module.exports = { countSubarrays };
