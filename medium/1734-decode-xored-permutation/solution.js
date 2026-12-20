/**
 * @param {number[]} encoded
 * @return {number[]}
 */
var decode = function (encoded) {
  const n = encoded.length + 1; // always odd
  let total = 0;
  for (let v = 1; v <= n; v++) total ^= v; // perm[0] ^ ... ^ perm[n-1]
  let rest = 0;
  for (let i = 1; i < n - 1; i += 2) rest ^= encoded[i]; // perm[1] ^ ... ^ perm[n-1]
  const perm = [total ^ rest];
  for (const e of encoded) perm.push(perm[perm.length - 1] ^ e);
  return perm;
};

module.exports = { decode };
