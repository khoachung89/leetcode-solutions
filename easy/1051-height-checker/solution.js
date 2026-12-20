/**
 * @param {number[]} heights
 * @return {number}
 */
var heightChecker = function (heights) {
  // Counting sort: heights are small (1..100), so count each height,
  // then walk the sorted order and compare it with the line as it is.
  const count = new Array(101).fill(0);
  for (const h of heights) count[h]++;
  let mismatches = 0;
  let expected = 0;
  for (const h of heights) {
    while (count[expected] === 0) expected++;
    if (h !== expected) mismatches++;
    count[expected]--;
  }
  return mismatches;
};

module.exports = { heightChecker };
