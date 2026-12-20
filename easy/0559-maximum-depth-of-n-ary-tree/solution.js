/**
 * LeetCode calls this class Node; here it is NaryNode (tools/js/structures.js):
 * function NaryNode(val, children) { this.val = val; this.children = children; }
 */

/**
 * @param {NaryNode|null} root
 * @return {number}
 */
var maxDepth = function (root) {
  if (!root) return 0;
  // BFS: count the levels; each round replaces the level by all its children.
  let depth = 0;
  let level = [root];
  while (level.length) {
    depth++;
    const next = [];
    for (const node of level) for (const child of node.children || []) next.push(child);
    level = next;
  }
  return depth;
};

module.exports = { maxDepth };
