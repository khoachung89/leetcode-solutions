const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number}
 */
var sumNumbers = function (root) {
  let total = 0;
  const stack = root ? [[root, 0]] : []; // node and the number formed above it
  while (stack.length) {
    const [node, above] = stack.pop();
    const cur = above * 10 + node.val; // append this digit
    if (!node.left && !node.right) {
      total += cur; // a leaf finishes one number
      continue;
    }
    if (node.left) stack.push([node.left, cur]);
    if (node.right) stack.push([node.right, cur]);
  }
  return total;
};

module.exports = { sumNumbers };
