const { TreeNode } = require("../../tools/js/structures");

/**
 * Encodes a tree to a single string.
 * Preorder values only: in a BST the order of keys already fixes the shape.
 *
 * @param {TreeNode} root
 * @return {string}
 */
var serialize = function (root) {
  const out = [];
  const stack = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop();
    out.push(String(node.val));
    if (node.right) stack.push(node.right);
    if (node.left) stack.push(node.left); // pushed last so it is visited first
  }
  return out.join(",");
};

/**
 * Decodes your encoded data to tree.
 *
 * @param {string} data
 * @return {TreeNode}
 */
var deserialize = function (data) {
  if (!data) return null;
  const values = data.split(",").map(Number);
  const root = new TreeNode(values[0]);
  // Stack = the path of nodes that may still receive a right child, values decreasing upward.
  const stack = [root];
  for (let i = 1; i < values.length; i++) {
    const v = values[i];
    const node = new TreeNode(v);
    let parent = null;
    while (stack.length && stack[stack.length - 1].val < v) parent = stack.pop();
    if (parent) parent.right = node; // the last node smaller than v: v is its right child
    else stack[stack.length - 1].left = node; // v is smaller than everything open
    stack.push(node);
  }
  return root;
};

// LeetCode calls them as deserialize(serialize(root)).
module.exports = { serialize, deserialize };
