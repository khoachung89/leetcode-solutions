/**
 * LeetCode calls this class Node; here it is NaryNode (tools/js/structures.js):
 * function NaryNode(val, children) { this.val = val; this.children = children; }
 */

/**
 * @param {NaryNode|null} root
 * @return {number[]}
 */
var preorder = function (root) {
  const result = [];
  const stack = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop();
    result.push(node.val);
    // Push the children right to left so the leftmost child is popped (visited) first.
    const children = node.children || [];
    for (let i = children.length - 1; i >= 0; i--) stack.push(children[i]);
  }
  return result;
};

module.exports = { preorder };
