/**
 * @param {string} allowed
 * @param {string[]} words
 * @return {number}
 */
var countConsistentStrings = function (allowed, words) {
  let mask = 0;
  for (let i = 0; i < allowed.length; i++) mask |= 1 << (allowed.charCodeAt(i) - 97);
  let count = 0;
  for (const w of words) {
    let ok = true;
    for (let i = 0; i < w.length && ok; i++) {
      if (((mask >> (w.charCodeAt(i) - 97)) & 1) === 0) ok = false;
    }
    if (ok) count++;
  }
  return count;
};

module.exports = { countConsistentStrings };
