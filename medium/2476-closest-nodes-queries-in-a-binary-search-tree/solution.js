const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @param {number[]} queries
 * @return {number[][]}
 */
var closestNodes = function (root, queries) {
  // In-order traversal of a BST gives its values in sorted order.
  const vals = [];
  const stack = [];
  let node = root;
  while (stack.length || node) {
    while (node) {
      stack.push(node);
      node = node.left;
    }
    node = stack.pop();
    vals.push(node.val);
    node = node.right;
  }

  const n = vals.length;
  const result = [];
  for (const q of queries) {
    // first index with vals[i] >= q
    let lo = 0;
    let hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (vals[mid] < q) lo = mid + 1;
      else hi = mid;
    }
    const i = lo;
    if (i < n && vals[i] === q) {
      result.push([q, q]);
      continue;
    }
    result.push([i > 0 ? vals[i - 1] : -1, i < n ? vals[i] : -1]);
  }
  return result;
};

module.exports = { closestNodes };
