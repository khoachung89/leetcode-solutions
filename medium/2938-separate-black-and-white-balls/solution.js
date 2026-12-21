/**
 * @param {string} s
 * @return {number}
 */
var minimumSteps = function (s) {
  let steps = 0;
  let ones = 0; // black balls seen so far
  for (const ch of s) {
    if (ch === "1") ones++;
    else steps += ones; // this white ball must hop over every black ball to its left
  }
  return steps;
};

module.exports = { minimumSteps };
