/**
 * @param {string} s
 * @param {character} x
 * @param {character} y
 * @return {string}
 */
var rearrangeString = function (s, x, y) {
  // Every y first, then the other letters, then every x.
  let ys = "";
  let middle = "";
  let xs = "";
  for (const c of s) {
    if (c === y) ys += c;
    else if (c === x) xs += c;
    else middle += c;
  }
  return ys + middle + xs;
};

module.exports = { rearrangeString };
