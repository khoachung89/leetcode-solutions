/**
 * @param {string} s1
 * @param {string} s2
 * @return {number}
 */
var minimumSwap = function (s1, s2) {
  let xy = 0; // mismatches with x in s1 over y in s2
  let yx = 0; // mismatches with y in s1 over x in s2
  for (let i = 0; i < s1.length; i++) {
    if (s1[i] === "x" && s2[i] === "y") xy++;
    else if (s1[i] === "y" && s2[i] === "x") yx++;
  }
  if ((xy + yx) % 2 === 1) return -1;
  // two equal mismatches cost one swap; a leftover xy + yx pair costs two
  return Math.floor(xy / 2) + Math.floor(yx / 2) + 2 * (xy % 2);
};

module.exports = { minimumSwap };
