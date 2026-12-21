/**
 * @param {number[]} nums
 * @return {number}
 */
var countConsistent = function (nums) {
  const last = new Map();
  let vals = [], starts = [];
  let total = 0;
  for (let r = 0; r < nums.length; r++) {
    const x = nums[r];
    last.set(x, r);
    const nv = [x], ns = [r];
    for (let g = 0; g < vals.length; g++) {
      const v = vals[g] & x;
      if (v === nv[nv.length - 1]) ns[ns.length - 1] = starts[g];
      else { nv.push(v); ns.push(starts[g]); }
    }
    vals = nv; starts = ns;
    let hi = r;
    for (let g = 0; g < vals.length; g++) {
      const lo = starts[g];
      const p = last.has(vals[g]) ? last.get(vals[g]) : -1;
      const top = Math.min(hi, p);
      if (top >= lo) total += top - lo + 1;
      hi = lo - 1;
    }
  }
  return total;
};

module.exports = { countConsistent };
