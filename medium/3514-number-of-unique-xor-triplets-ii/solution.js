/**
 * @param {number[]} nums
 * @return {number}
 */
var uniqueXorTriplets = function (nums) {
  const vals = [...new Set(nums)].sort((a, b) => a - b);
  let size = 1;
  while (size <= vals[vals.length - 1]) size <<= 1; // every XOR fits below this power of two
  const pair = new Uint8Array(size);
  for (let i = 0; i < vals.length; i++) {
    for (let j = i; j < vals.length; j++) pair[vals[i] ^ vals[j]] = 1;
  }
  const triple = new Uint8Array(size);
  for (let p = 0; p < size; p++) {
    if (pair[p]) for (const c of vals) triple[p ^ c] = 1;
  }
  let count = 0;
  for (let v = 0; v < size; v++) count += triple[v];
  return count;
};

module.exports = { uniqueXorTriplets };
