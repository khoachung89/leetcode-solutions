const { TreeNode } = require("../../tools/js/structures");

const UNCOVERED = 0;
const CAMERA = 1;
const COVERED = 2;

/**
 * @param {TreeNode} root
 * @return {number}
 */
var minCameraCover = function (root) {
  // Greedy from the leaves up: put a camera on the parent of an uncovered node.
  // Iterative post-order (deep trees would overflow a recursive version).
  const order = [];
  const stack = [root];
  while (stack.length) {
    const node = stack.pop();
    order.push(node);
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }

  const state = new Map(); // node -> UNCOVERED / CAMERA / COVERED; missing child counts as COVERED
  let cameras = 0;
  for (let i = order.length - 1; i >= 0; i--) {
    // children before parents
    const node = order[i];
    const left = node.left ? state.get(node.left) : COVERED;
    const right = node.right ? state.get(node.right) : COVERED;
    if (left === UNCOVERED || right === UNCOVERED) {
      cameras++;
      state.set(node, CAMERA);
    } else if (left === CAMERA || right === CAMERA) {
      state.set(node, COVERED);
    } else {
      state.set(node, UNCOVERED); // let the parent cover it
    }
  }
  if (state.get(root) === UNCOVERED) cameras++;
  return cameras;
};

module.exports = { minCameraCover };
