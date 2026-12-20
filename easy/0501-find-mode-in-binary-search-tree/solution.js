const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number[]}
 */
var findMode = function (root) {
  // In-order traversal of a BST visits values in sorted order, so equal values
  // come in runs. Track the current run length and the best run length seen.
  let modes = [];
  let best = 0;
  let prev = null;
  let run = 0;
  const stack = [];
  let node = root;
  while (stack.length || node) {
    while (node) {
      stack.push(node);
      node = node.left;
    }
    node = stack.pop();
    run = node.val === prev ? run + 1 : 1;
    prev = node.val;
    if (run > best) {
      best = run;
      modes = [node.val];
    } else if (run === best) {
      modes.push(node.val);
    }
    node = node.right;
  }
  return modes;
};

module.exports = { findMode };
