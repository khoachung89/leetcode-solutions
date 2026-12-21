/**
 * @param {number[]} nums
 * @return {number}
 */
var countSpecialIntegers = function (nums) {
  // value -> [last index, common gap (0 = not known yet, -1 = broken), occurrences]
  const info = new Map();
  for (let i = 0; i < nums.length; i++) {
    const s = info.get(nums[i]);
    if (s === undefined) {
      info.set(nums[i], [i, 0, 1]);
      continue;
    }
    const gap = i - s[0];
    if (s[1] === 0) s[1] = gap;
    else if (s[1] !== gap) s[1] = -1;
    s[0] = i;
    s[2]++;
  }
  let count = 0;
  for (const [, g, c] of info.values()) if (c >= 3 && g > 0) count++;
  return count;
};

module.exports = { countSpecialIntegers };
