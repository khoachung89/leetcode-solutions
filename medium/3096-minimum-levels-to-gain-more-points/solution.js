/**
 * @param {number[]} possible
 * @return {number}
 */
var minimumLevels = function (possible) {
  let total = 0;
  for (const p of possible) total += p ? 1 : -1;
  let alice = 0;
  // Alice takes levels 0..i-1, Bob the rest; both must play at least one level
  for (let i = 1; i < possible.length; i++) {
    alice += possible[i - 1] ? 1 : -1;
    if (alice > total - alice) return i;
  }
  return -1;
};

module.exports = { minimumLevels };
