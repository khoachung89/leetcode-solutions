/**
 * @param {number[]} arr
 * @return {number}
 */
var subarrayBitwiseORs = function (arr) {
  const seen = new Set();
  let cur = new Set(); // OR values of all subarrays ending at the current index
  for (const x of arr) {
    // Extending a subarray only adds bits, so there are at most ~30 distinct values here.
    const next = new Set([x]);
    for (const y of cur) next.add(y | x);
    cur = next;
    for (const v of cur) seen.add(v);
  }
  return seen.size;
};

module.exports = { subarrayBitwiseORs };
