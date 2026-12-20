const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @param {number} distance
 * @return {number}
 */
var countPairs = function (root, distance) {
  let pairs = 0;
  // Returns cnt where cnt[d] = leaves at depth d below node (d <= distance).
  const dfs = (node) => {
    const cnt = new Array(distance + 1).fill(0);
    if (node === null) return cnt;
    if (node.left === null && node.right === null) {
      cnt[0] = 1;
      return cnt;
    }
    const left = dfs(node.left);
    const right = dfs(node.right);
    for (let i = 0; i < distance; i++) {
      if (left[i] === 0) continue;
      for (let j = 0; j < distance - 1 - i; j++) pairs += left[i] * right[j];
    }
    for (let d = 0; d < distance; d++) cnt[d + 1] = left[d] + right[d];
    return cnt;
  };
  dfs(root);
  return pairs;
};

module.exports = { countPairs };
