const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number[]}
 */
var findFrequentTreeSum = function (root) {
  if (!root) return [];
  // Pre-order list; walking it backwards visits every child before its parent.
  const order = [];
  const stack = [root];
  while (stack.length) {
    const node = stack.pop();
    order.push(node);
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }
  const subtotal = new Map(); // node -> sum of its subtree
  const counts = new Map(); // sum -> how many subtrees have it
  let best = 0;
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    let s = node.val;
    if (node.left) s += subtotal.get(node.left);
    if (node.right) s += subtotal.get(node.right);
    subtotal.set(node, s);
    const c = (counts.get(s) || 0) + 1;
    counts.set(s, c);
    best = Math.max(best, c);
  }
  const result = [];
  for (const [s, c] of counts) if (c === best) result.push(s);
  return result;
};

module.exports = { findFrequentTreeSum };
