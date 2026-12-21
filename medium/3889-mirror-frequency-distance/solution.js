/**
 * @param {string} s
 * @return {number}
 */
var mirrorFrequency = function (s) {
  const freq = new Array(128).fill(0);
  for (let i = 0; i < s.length; i++) freq[s.charCodeAt(i)]++;
  let total = 0;
  // letters: a<->z, ..., m<->n (13 pairs); digits: 0<->9, ..., 4<->5 (5 pairs)
  for (let i = 0; i < 13; i++) total += Math.abs(freq[97 + i] - freq[122 - i]);
  for (let i = 0; i < 5; i++) total += Math.abs(freq[48 + i] - freq[57 - i]);
  return total;
};

module.exports = { mirrorFrequency };
