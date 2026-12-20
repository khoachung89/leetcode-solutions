/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number[]}
 */
var addNegabinary = function (arr1, arr2) {
  // Column addition from the least significant digit. A column total s
  // (from -1 to 3) is written as bit + (-2) * carry, so the bit is s & 1
  // and the carry into the next column is -(s >> 1).
  let i = arr1.length - 1;
  let j = arr2.length - 1;
  let carry = 0;
  const digits = []; // least significant first
  while (i >= 0 || j >= 0 || carry !== 0) {
    let s = carry;
    if (i >= 0) s += arr1[i--];
    if (j >= 0) s += arr2[j--];
    digits.push(s & 1);
    carry = -(s >> 1);
  }
  while (digits.length > 1 && digits[digits.length - 1] === 0) digits.pop(); // leading zeros
  return digits.reverse();
};

module.exports = { addNegabinary };
