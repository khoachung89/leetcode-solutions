/**
 * @param {number[]} arr
 * @return {number[]}
 */
var pancakeSort = function (arr) {
  // arr is a permutation of 1..n. For size = n down to 2: bring the value size to the
  // front with one flip, then flip it down to index size - 1, where it stays for good.
  const flip = (k) => {
    for (let l = 0, r = k - 1; l < r; l++, r--) [arr[l], arr[r]] = [arr[r], arr[l]];
  };
  const flips = [];
  for (let size = arr.length; size > 1; size--) {
    const i = arr.indexOf(size);
    if (i === size - 1) continue; // already in place
    if (i > 0) {
      flips.push(i + 1);
      flip(i + 1);
    }
    flips.push(size);
    flip(size);
  }
  return flips;
};

module.exports = { pancakeSort };
