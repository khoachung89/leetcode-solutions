const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode[]} trees
 * @return {TreeNode}
 */
var canMerge = function (trees) {
  const roots = new Map(); // root value -> tree (root values are distinct)
  const leaves = new Set(); // every leaf value of every tree
  for (const t of trees) {
    roots.set(t.val, t);
    if (t.left) leaves.add(t.left.val);
    if (t.right) leaves.add(t.right.val);
  }
  // The final root is the only tree whose root value is nobody's leaf.
  const root = trees.find((t) => !leaves.has(t.val));
  if (!root) return null;
  roots.delete(root.val);

  // Walk down with the open interval (lo, hi) every node must fit in; when a leaf
  // matches a waiting tree's root, graft that tree's children onto the leaf.
  const stack = [[root, -Infinity, Infinity]];
  while (stack.length) {
    const [node, lo, hi] = stack.pop();
    if (node.val <= lo || node.val >= hi) return null;
    if (!node.left && !node.right && roots.has(node.val)) {
      const sub = roots.get(node.val);
      roots.delete(node.val);
      node.left = sub.left;
      node.right = sub.right;
    }
    if (node.left) stack.push([node.left, lo, node.val]);
    if (node.right) stack.push([node.right, node.val, hi]);
  }
  // Every tree must have been used exactly once.
  return roots.size === 0 ? root : null;
};

module.exports = { canMerge };
