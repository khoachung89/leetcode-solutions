/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number[]}
 */
var relativeSortArray = function (arr1, arr2) {
  const count = new Array(1001).fill(0); // values lie in 0..1000
  for (const x of arr1) count[x]++;
  const result = [];
  for (const x of arr2) {
    // first the values of arr2, in arr2's order
    for (let k = 0; k < count[x]; k++) result.push(x);
    count[x] = 0;
  }
  for (let x = 0; x <= 1000; x++) {
    // then the leftovers in ascending order
    for (let k = 0; k < count[x]; k++) result.push(x);
  }
  return result;
};

module.exports = { relativeSortArray };
