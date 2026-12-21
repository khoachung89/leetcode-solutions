/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubarray = function (nums) {
  const top = Math.max(...nums);
  const cnt = new Array(top + 1).fill(0);

  // value pair a <= b with a + b <= top: can a + b == c be formed in the window?
  const ok = (a, b) => {
    if (a === b) {
      if (cnt[a] < 2) return false;
    } else if (cnt[a] === 0 || cnt[b] === 0) return false;
    return cnt[a + b] > 0;
  };

  // bad value pairs that involve v as an addend or as the sum
  const touching = (v) => {
    let total = 0;
    for (let a = 1; a <= top - v; a++) {
      if (a < v ? ok(a, v) : ok(v, a)) total++;
    }
    for (let a = 1; a <= v >> 1; a++) if (ok(a, v - a)) total++;
    return total;
  };

  let bad = 0;
  const change = (v, delta) => {
    bad -= touching(v);
    cnt[v] += delta;
    bad += touching(v);
  };

  let best = 0;
  let left = 0;
  for (let right = 0; right < nums.length; right++) {
    change(nums[right], 1);
    while (bad > 0) change(nums[left++], -1);
    best = Math.max(best, right - left + 1);
  }
  return best;
};

module.exports = { maxSubarray };
