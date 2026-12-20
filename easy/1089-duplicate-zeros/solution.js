/**
 * @param {number[]} arr
 * @return {void} Do not return anything, modify arr in-place instead.
 */
var duplicateZeros = function (arr) {
  const n = arr.length;
  let zeros = 0; // shift of arr[i] = zeros in arr[0..i]
  for (const x of arr) if (x === 0) zeros++;
  // Walk backwards so every write lands on a slot already read.
  for (let i = n - 1; i >= 0; i--) {
    if (i + zeros < n) arr[i + zeros] = arr[i];
    if (arr[i] === 0) {
      zeros--; // the first copy of this zero sits one place earlier
      if (i + zeros < n) arr[i + zeros] = 0;
    }
  }
};

module.exports = { duplicateZeros };
