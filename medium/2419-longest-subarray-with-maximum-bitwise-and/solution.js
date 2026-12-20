/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubarray = function (nums) {
  // AND never grows, so the best AND is max(nums); find the longest run of that value.
  let top = 0;
  for (const x of nums) if (x > top) top = x;
  let best = 0;
  let run = 0;
  for (const x of nums) {
    run = x === top ? run + 1 : 0;
    if (run > best) best = run;
  }
  return best;
};

module.exports = { longestSubarray };
