const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {string[]}
 */
var binaryTreePaths = function (root) {
  const result = [];
  if (!root) return result;
  // Each entry: a node and the path text from the root down to it.
  const stack = [[root, String(root.val)]];
  while (stack.length) {
    const [node, path] = stack.pop();
    if (!node.left && !node.right) {
      result.push(path); // reached a leaf: the path is complete
      continue;
    }
    if (node.right) stack.push([node.right, path + "->" + node.right.val]);
    if (node.left) stack.push([node.left, path + "->" + node.left.val]);
  }
  return result;
};

module.exports = { binaryTreePaths };
