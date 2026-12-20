/**
 * @param {string} s
 * @return {string}
 */
var makeLargestSpecial = function (s) {
  const blocks = [];
  let balance = 0;
  let start = 0;
  for (let i = 0; i < s.length; i++) {
    balance += s[i] === "1" ? 1 : -1;
    if (balance === 0) {
      // A top-level block "1" + inner + "0"; improve the inner part recursively.
      blocks.push("1" + makeLargestSpecial(s.slice(start + 1, i)) + "0");
      start = i + 1;
    }
  }
  // Any order of the blocks is reachable: take the largest.
  blocks.sort((x, y) => (x < y ? 1 : x > y ? -1 : 0));
  return blocks.join("");
};

module.exports = { makeLargestSpecial };
