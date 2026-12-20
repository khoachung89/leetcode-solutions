/**
 * @param {number} n
 * @return {number}
 */
var numTrees = function (n) {
  // count[k] = number of BST shapes with k nodes
  const count = new Array(n + 1).fill(0);
  count[0] = 1;
  for (let k = 1; k <= n; k++) {
    for (let left = 0; left < k; left++) {
      // left subtree size when the root is the (left+1)-th value
      count[k] += count[left] * count[k - 1 - left];
    }
  }
  return count[n];
};

module.exports = { numTrees };
