const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {string}
 */
var smallestFromLeaf = function (root) {
  // Each stack entry carries the string read from that node up to the root.
  let best = null;
  const stack = root ? [[root, String.fromCharCode(97 + root.val)]] : [];
  while (stack.length) {
    const [node, s] = stack.pop();
    if (!node.left && !node.right) {
      if (best === null || s < best) best = s; // compare whole leaf-to-root strings
      continue;
    }
    for (const child of [node.left, node.right]) {
      if (child) stack.push([child, String.fromCharCode(97 + child.val) + s]);
    }
  }
  return best ?? "";
};

module.exports = { smallestFromLeaf };
