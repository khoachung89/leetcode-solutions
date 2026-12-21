/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumPairRemoval = function (nums) {
  const arr = [...nums];
  const unsorted = () => {
    for (let i = 0; i + 1 < arr.length; i++) if (arr[i] > arr[i + 1]) return true;
    return false;
  };
  let ops = 0;
  while (unsorted()) {
    // leftmost adjacent pair with the smallest sum
    let best = 0;
    for (let i = 1; i + 1 < arr.length; i++) {
      if (arr[i] + arr[i + 1] < arr[best] + arr[best + 1]) best = i;
    }
    arr.splice(best, 2, arr[best] + arr[best + 1]);
    ops++;
  }
  return ops;
};

module.exports = { minimumPairRemoval };
