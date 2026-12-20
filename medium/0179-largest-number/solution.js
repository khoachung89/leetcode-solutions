/**
 * @param {number[]} nums
 * @return {string}
 */
var largestNumber = function (nums) {
  const parts = nums.map(String);
  // a goes before b when the concatenation a+b is larger than b+a.
  parts.sort((a, b) => {
    const ab = a + b;
    const ba = b + a;
    return ab > ba ? -1 : ab < ba ? 1 : 0;
  });
  // All zeros: the biggest piece is "0", so the answer is a single "0".
  return parts[0] === "0" ? "0" : parts.join("");
};

module.exports = { largestNumber };
