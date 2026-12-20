const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number}
 */
var sumEvenGrandparent = function (root) {
  // Each entry: a node plus whether its parent and grandparent are even.
  let total = 0;
  const stack = [[root, false, false]];
  while (stack.length) {
    const [node, parentEven, grandEven] = stack.pop();
    if (!node) continue;
    if (grandEven) total += node.val;
    const even = node.val % 2 === 0;
    stack.push([node.left, even, parentEven]);
    stack.push([node.right, even, parentEven]);
  }
  return total;
};

module.exports = { sumEvenGrandparent };
