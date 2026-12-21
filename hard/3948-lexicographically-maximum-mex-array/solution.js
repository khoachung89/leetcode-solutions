/**
 * @param {number[]} nums
 * @return {number[]}
 */
var maximumMEX = function (nums) {
  const n = nums.length;
  const limit = n + 1; // a MEX never exceeds n, so larger values never matter
  // suf[i]: MEX of nums[i..] (it only grows as the suffix gets longer)
  const present = new Uint8Array(limit + 1);
  const suf = new Int32Array(n);
  let mex = 0;
  for (let i = n - 1; i >= 0; i--) {
    if (nums[i] <= limit) present[nums[i]] = 1;
    while (present[mex]) mex++;
    suf[i] = mex;
  }
  const res = [];
  const stamp = new Int32Array(limit + 1).fill(-1); // stamp[v] == chunk start -> v already seen
  let i = 0;
  while (i < n) {
    const target = suf[i]; // the best first value: MEX of everything that is left
    if (target === 0) { // no 0 left: make as many chunks (zeros) as possible
      res.push(0);
      i++;
      continue;
    }
    const start = i;
    let need = target;
    while (need > 0) { // shortest prefix that already contains 0..target-1
      const v = nums[i];
      if (v < target && stamp[v] !== start) {
        stamp[v] = start;
        need--;
      }
      i++;
    }
    res.push(target);
  }
  return res;
};

module.exports = { maximumMEX };
