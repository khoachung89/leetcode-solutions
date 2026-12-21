/**
 * @param {string[]} words
 * @param {number[]} weights
 * @return {string}
 */
var mapWordWeights = function (words, weights) {
  let out = "";
  for (const w of words) {
    let total = 0;
    for (const c of w) total += weights[c.charCodeAt(0) - 97];
    out += String.fromCharCode(122 - (total % 26));
  }
  return out;
};

module.exports = { mapWordWeights };
