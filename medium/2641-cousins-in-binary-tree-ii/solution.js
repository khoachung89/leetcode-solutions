const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {TreeNode}
 */
var replaceValueInTree = function (root) {
  root.val = 0; // the root has no cousins
  let level = [root];
  while (level.length) {
    // Sum of the whole next level (still the original values).
    let nextSum = 0;
    for (const node of level) {
      if (node.left) nextSum += node.left.val;
      if (node.right) nextSum += node.right.val;
    }
    const nextLevel = [];
    for (const node of level) {
      const siblings = (node.left ? node.left.val : 0) + (node.right ? node.right.val : 0);
      for (const c of [node.left, node.right]) {
        if (!c) continue;
        c.val = nextSum - siblings; // everything on that level except this family
        nextLevel.push(c);
      }
    }
    level = nextLevel;
  }
  return root;
};

module.exports = { replaceValueInTree };
