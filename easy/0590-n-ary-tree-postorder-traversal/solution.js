/**
 * LeetCode calls this class Node; here it is NaryNode (tools/js/structures.js):
 * function NaryNode(val, children) { this.val = val; this.children = children; }
 */

/**
 * @param {NaryNode|null} root
 * @return {number[]}
 */
var postorder = function (root) {
  // Build "node, then children right to left" (a mirrored preorder) and reverse it:
  // that is exactly "children left to right, then node", the postorder.
  const result = [];
  const stack = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop();
    result.push(node.val);
    for (const child of node.children || []) stack.push(child); // the rightmost child is popped first
  }
  return result.reverse();
};

module.exports = { postorder };
