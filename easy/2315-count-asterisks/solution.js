/**
 * @param {string} s
 * @return {number}
 */
var countAsterisks = function (s) {
  let inside = false; // true between the first and second bar of a pair
  let count = 0;
  for (const ch of s) {
    if (ch === "|") inside = !inside;
    else if (ch === "*" && !inside) count++;
  }
  return count;
};

module.exports = { countAsterisks };
