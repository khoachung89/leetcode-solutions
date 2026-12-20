/**
 * @param {number[]} arr
 * @param {number[][]} queries
 * @return {number[]}
 */
var xorQueries = function (arr, queries) {
  // prefix[i] = arr[0] ^ ... ^ arr[i-1]; XOR cancels the common prefix.
  const prefix = new Array(arr.length + 1).fill(0);
  for (let i = 0; i < arr.length; i++) prefix[i + 1] = prefix[i] ^ arr[i];
  return queries.map(([l, r]) => prefix[r + 1] ^ prefix[l]);
};

module.exports = { xorQueries };
