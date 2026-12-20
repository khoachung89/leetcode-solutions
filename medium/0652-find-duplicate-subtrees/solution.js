const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {TreeNode[]}
 */
var findDuplicateSubtrees = function (root) {
  // Every distinct subtree shape gets an integer id; key = "leftId,val,rightId".
  const ids = new Map(); // key -> id
  const count = new Map(); // id -> number of subtrees with that shape
  const nodeId = new Map(); // node -> id
  const idOf = (node) => (node ? nodeId.get(node) : 0);
  const result = [];
  // Iterative post-order: reverse a root-right-left preorder so children come first.
  const order = [];
  const stack = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop();
    order.push(node);
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    const key = `${idOf(node.left)},${node.val},${idOf(node.right)}`;
    if (!ids.has(key)) ids.set(key, ids.size + 1);
    const sid = ids.get(key);
    nodeId.set(node, sid);
    const c = (count.get(sid) || 0) + 1;
    count.set(sid, c);
    if (c === 2) result.push(node); // report each shape once, on its second sighting
  }
  return result;
};

module.exports = { findDuplicateSubtrees };
