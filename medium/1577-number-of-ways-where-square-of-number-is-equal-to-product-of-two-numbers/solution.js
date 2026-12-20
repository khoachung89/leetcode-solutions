/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var numTriplets = function (nums1, nums2) {
  const count = (squares, factors) => {
    const freq = new Map();
    for (const v of factors) freq.set(v, (freq.get(v) || 0) + 1);
    let total = 0;
    for (const x of squares) {
      const target = x * x; // at most 1e10, exact in a double
      for (const [a, ca] of freq) {
        if (target % a !== 0) continue;
        const b = target / a;
        if (b === a) total += (ca * (ca - 1)) / 2; // two different indexes with the same value
        else if (b > a && freq.has(b)) total += ca * freq.get(b); // each unordered value pair once
      }
    }
    return total;
  };
  return count(nums1, nums2) + count(nums2, nums1);
};

module.exports = { numTriplets };
