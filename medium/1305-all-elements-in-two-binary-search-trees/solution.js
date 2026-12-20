const { TreeNode } = require("../../tools/js/structures");

// Iterative in-order walk: a BST yields its values in sorted order.
function inorder(root) {
  const out = [];
  const stack = [];
  let node = root;
  while (stack.length || node) {
    while (node) {
      stack.push(node);
      node = node.left;
    }
    node = stack.pop();
    out.push(node.val);
    node = node.right;
  }
  return out;
}

/**
 * @param {TreeNode} root1
 * @param {TreeNode} root2
 * @return {number[]}
 */
var getAllElements = function (root1, root2) {
  const a = inorder(root1);
  const b = inorder(root2);
  // Merge the two sorted lists, as in merge sort.
  const res = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) res.push(a[i++]);
    else res.push(b[j++]);
  }
  while (i < a.length) res.push(a[i++]);
  while (j < b.length) res.push(b[j++]);
  return res;
};

module.exports = { getAllElements };
