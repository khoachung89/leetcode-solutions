const { TreeNode } = require("../../tools/js/structures");

/**
 * Encodes a tree to a single string.
 * Level order; every missing child is written as "#", so the shape is recoverable.
 *
 * @param {TreeNode} root
 * @return {string}
 */
var serialize = function (root) {
  if (!root) return "";
  const out = [];
  const queue = [root];
  for (let h = 0; h < queue.length; h++) {
    const node = queue[h];
    if (!node) {
      out.push("#");
      continue;
    }
    out.push(String(node.val));
    queue.push(node.left, node.right);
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
  const tokens = data.split(",");
  const root = new TreeNode(Number(tokens[0]));
  const queue = [root];
  let i = 1;
  for (let h = 0; h < queue.length; h++, i += 2) {
    const node = queue[h];
    // The next two tokens are this node's left and right child.
    if (tokens[i] !== "#") {
      node.left = new TreeNode(Number(tokens[i]));
      queue.push(node.left);
    }
    if (tokens[i + 1] !== "#") {
      node.right = new TreeNode(Number(tokens[i + 1]));
      queue.push(node.right);
    }
  }
  return root;
};

// LeetCode calls them as deserialize(serialize(root)).
module.exports = { serialize, deserialize };
