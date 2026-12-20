const { GraphNode } = require("../../tools/js/structures");

/**
 * @param {GraphNode} node
 * @return {GraphNode}
 */
var cloneGraph = function (node) {
  if (!node) return null;
  const clones = new Map([[node, new GraphNode(node.val)]]); // original -> copy
  const queue = [node];
  for (let head = 0; head < queue.length; head++) {
    const cur = queue[head];
    for (const nb of cur.neighbors) {
      if (!clones.has(nb)) {
        clones.set(nb, new GraphNode(nb.val));
        queue.push(nb);
      }
      clones.get(cur).neighbors.push(clones.get(nb));
    }
  }
  return clones.get(node);
};

module.exports = { cloneGraph };
