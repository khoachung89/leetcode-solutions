/**
 * @param {string[]} operations
 * @return {number}
 */
var finalValueAfterOperations = function (operations) {
  let x = 0;
  // every operation has its sign in the middle: "++X", "X++", "--X", "X--"
  for (const op of operations) x += op[1] === "+" ? 1 : -1;
  return x;
};

module.exports = { finalValueAfterOperations };
