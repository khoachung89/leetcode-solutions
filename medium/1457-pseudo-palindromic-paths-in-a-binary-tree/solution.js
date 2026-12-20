const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number}
 */
var pseudoPalindromicPaths = function (root) {
  if (!root) return 0;
  let count = 0;
  // Bit d of mask = parity of how many times digit d appears on the path so far.
  const stack = [[root, 0]];
  while (stack.length) {
    const [node, parent] = stack.pop();
    const mask = parent ^ (1 << node.val);
    if (!node.left && !node.right) {
      // Palindrome permutation: at most one digit with an odd count.
      if ((mask & (mask - 1)) === 0) count++;
      continue;
    }
    if (node.left) stack.push([node.left, mask]);
    if (node.right) stack.push([node.right, mask]);
  }
  return count;
};

module.exports = { pseudoPalindromicPaths };
