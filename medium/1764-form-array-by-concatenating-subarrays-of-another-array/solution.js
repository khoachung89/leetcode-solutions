/**
 * @param {number[][]} groups
 * @param {number[]} nums
 * @return {boolean}
 */
var canChoose = function (groups, nums) {
  let pos = 0;
  for (const g of groups) {
    const k = g.length;
    let found = false;
    while (pos + k <= nums.length) {
      let ok = true;
      for (let j = 0; j < k; j++) {
        if (nums[pos + j] !== g[j]) { ok = false; break; }
      }
      if (ok) { found = true; break; }
      pos++;
    }
    if (!found) return false;
    pos += k;
  }
  return true;
};

module.exports = { canChoose };
