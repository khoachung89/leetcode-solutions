const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @param {number} startValue
 * @param {number} destValue
 * @return {string}
 */
var getDirections = function (root, startValue, destValue) {
  // Record each node's parent and the step ('L' or 'R') taken from it (values are unique).
  const parentOf = new Map([[root.val, null]]);
  const stepOf = new Map();
  const stack = [root];
  while (stack.length) {
    const node = stack.pop();
    for (const [child, step] of [[node.left, "L"], [node.right, "R"]]) {
      if (child) {
        parentOf.set(child.val, node.val);
        stepOf.set(child.val, step);
        stack.push(child);
      }
    }
  }
  const pathFromRoot = (value) => {
    const steps = [];
    while (parentOf.get(value) !== null) {
      steps.push(stepOf.get(value));
      value = parentOf.get(value);
    }
    return steps.reverse().join("");
  };
  const s = pathFromRoot(startValue);
  const d = pathFromRoot(destValue);
  let common = 0; // shared prefix = the path down to the common ancestor
  while (common < s.length && common < d.length && s[common] === d[common]) common++;
  return "U".repeat(s.length - common) + d.slice(common);
};

module.exports = { getDirections };
