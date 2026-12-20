/**
 * @param {string} preorder
 * @return {boolean}
 */
var isValidSerialization = function (preorder) {
  let slots = 1; // open places where a node (or null) may still go
  for (const token of preorder.split(",")) {
    if (slots === 0) return false; // tree is already complete, extra token
    slots--; // this token fills one slot
    if (token !== "#") slots += 2; // a real node opens two child slots
  }
  return slots === 0;
};

module.exports = { isValidSerialization };
