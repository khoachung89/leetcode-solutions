const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {TreeNode}
 */
var lowestCommonAncestor = function (root, p, q) {
  // Record each node's parent with an explicit stack until both targets are reached.
  const parent = new Map([[root, null]]);
  const stack = [root];
  while (!parent.has(p) || !parent.has(q)) {
    const node = stack.pop();
    for (const child of [node.left, node.right]) {
      if (child) {
        parent.set(child, node);
        stack.push(child);
      }
    }
  }
  // Every ancestor of p (p included), then climb from q to the first shared one.
  const ancestors = new Set();
  for (let a = p; a; a = parent.get(a)) ancestors.add(a);
  let b = q;
  while (!ancestors.has(b)) b = parent.get(b);
  return b;
};

module.exports = { lowestCommonAncestor };
