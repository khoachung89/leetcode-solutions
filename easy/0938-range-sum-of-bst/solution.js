/**
 * @param {TreeNode} root
 * @param {number} low
 * @param {number} high
 * @return {number}
 */
var rangeSumBST = function (root, low, high) {
  let total = 0;
  const stack = [root];
  while (stack.length) {
    const node = stack.pop();
    if (!node) continue;
    if (node.val < low) stack.push(node.right); // the whole left subtree is even smaller
    else if (node.val > high) stack.push(node.left); // the whole right subtree is even larger
    else {
      total += node.val;
      stack.push(node.left, node.right);
    }
  }
  return total;
};

module.exports = { rangeSumBST };
