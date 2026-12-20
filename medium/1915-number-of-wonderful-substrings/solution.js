/**
 * @param {string} word
 * @return {number}
 */
var wonderfulSubstrings = function (word) {
  const count = new Array(1024).fill(0); // prefixes seen per parity mask
  count[0] = 1;
  let mask = 0;
  let total = 0;
  for (let i = 0; i < word.length; i++) {
    mask ^= 1 << (word.charCodeAt(i) - 97);
    total += count[mask];
    for (let j = 0; j < 10; j++) total += count[mask ^ (1 << j)];
    count[mask]++;
  }
  return total;
};

module.exports = { wonderfulSubstrings };
