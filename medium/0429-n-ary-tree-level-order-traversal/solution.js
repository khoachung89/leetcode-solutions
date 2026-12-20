/**
 * LeetCode calls this class Node; here it is NaryNode (tools/js/structures.js):
 * function NaryNode(val, children) { this.val = val; this.children = children; }
 */

/**
 * @param {NaryNode|null} root
 * @return {number[][]}
 */
var levelOrder = function (root) {
  const result = [];
  let level = root ? [root] : [];
  while (level.length) {
    result.push(level.map((node) => node.val));
    // The next level is every child of this level, left to right.
    const next = [];
    for (const node of level) for (const child of node.children || []) next.push(child);
    level = next;
  }
  return result;
};

module.exports = { levelOrder };
