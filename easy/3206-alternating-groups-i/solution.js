/**
 * @param {number[]} colors
 * @return {number}
 */
var numberOfAlternatingGroups = function (colors) {
  const n = colors.length;
  let count = 0;
  for (let i = 0; i < n; i++) {
    // tile i is the middle of a group when it differs from both circular neighbours
    if (colors[i] !== colors[(i - 1 + n) % n] && colors[i] !== colors[(i + 1) % n]) count++;
  }
  return count;
};

module.exports = { numberOfAlternatingGroups };
