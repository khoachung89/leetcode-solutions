/**
 * @param {number[]} chalk
 * @param {number} k
 * @return {number}
 */
var chalkReplacer = function (chalk, k) {
  let total = 0;
  for (const c of chalk) total += c;
  k %= total; // whole rounds change nothing
  for (let i = 0; i < chalk.length; i++) {
    if (k < chalk[i]) return i;
    k -= chalk[i];
  }
  return 0; // unreachable: k < total
};

module.exports = { chalkReplacer };
