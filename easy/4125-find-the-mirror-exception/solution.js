/**
 * @param {number[]} nums
 * @return {number}
 */
var findMirrorException = function (nums) {
  const present = new Set(nums);
  const reverse = (x) => {
    let r = 0;
    for (; x > 0; x = Math.floor(x / 10)) r = r * 10 + (x % 10);
    return r;
  };
  for (const x of present) {
    if (!present.has(reverse(x))) return x;
  }
  return -1;
};

module.exports = { findMirrorException };
