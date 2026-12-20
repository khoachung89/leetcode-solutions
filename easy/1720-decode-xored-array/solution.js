/**
 * @param {number[]} encoded
 * @param {number} first
 * @return {number[]}
 */
var decode = function (encoded, first) {
  const arr = [first];
  for (const e of encoded) arr.push(arr[arr.length - 1] ^ e); // e = a ^ b, so b = a ^ e
  return arr;
};

module.exports = { decode };
