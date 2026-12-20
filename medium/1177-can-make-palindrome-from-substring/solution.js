/**
 * @param {string} s
 * @param {number[][]} queries
 * @return {boolean[]}
 */
var canMakePaliQueries = function (s, queries) {
  // prefix[i] has bit c set when letter c occurs an odd number of times in s[0..i).
  const prefix = new Int32Array(s.length + 1);
  for (let i = 0; i < s.length; i++) prefix[i + 1] = prefix[i] ^ (1 << (s.charCodeAt(i) - 97));

  const popcount = (x) => {
    let c = 0;
    while (x) {
      x &= x - 1;
      c++;
    }
    return c;
  };
  // Each replacement fixes two odd letters; one odd letter may stay in the middle.
  return queries.map(([left, right, k]) => popcount(prefix[right + 1] ^ prefix[left]) >> 1 <= k);
};

module.exports = { canMakePaliQueries };
