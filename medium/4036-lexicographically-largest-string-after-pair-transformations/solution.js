/**
 * @param {number[]} nums
 * @return {string[]}
 */
var largestString = function (nums) {
  const Z = 1 << 25; // 'z' needs 2^25 'a's and can grow no further
  return nums.map((x) => {
    let s = "z".repeat(Math.floor(x / Z));
    x %= Z;
    for (let b = 24; b >= 0; b--) {
      if ((x >> b) & 1) s += String.fromCharCode(97 + b); // binary digits, biggest letter first
    }
    return s;
  });
};

module.exports = { largestString };
