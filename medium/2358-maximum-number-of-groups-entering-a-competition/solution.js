/**
 * @param {number[]} grades
 * @return {number}
 */
var maximumGroups = function (grades) {
  // Sorted groups of sizes 1, 2, ..., k always work; the values never matter.
  const n = grades.length;
  let k = 0;
  while (((k + 1) * (k + 2)) / 2 <= n) k++;
  return k;
};

module.exports = { maximumGroups };
