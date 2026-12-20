/**
 * @param {number} n
 * @param {number[]} leftChild
 * @param {number[]} rightChild
 * @return {boolean}
 */
var validateBinaryTreeNodes = function (n, leftChild, rightChild) {
  // 1) Every node has at most one parent, and exactly one node has none.
  const indegree = new Array(n).fill(0);
  for (const child of [...leftChild, ...rightChild]) {
    if (child !== -1 && ++indegree[child] > 1) return false;
  }
  let root = -1;
  for (let v = 0; v < n; v++) {
    if (indegree[v] === 0) {
      if (root !== -1) return false; // two roots
      root = v;
    }
  }
  if (root === -1) return false;
  // 2) Everything must hang off that root (rules out a separate cycle).
  let seen = 1;
  const queue = [root];
  for (let h = 0; h < queue.length; h++) {
    const v = queue[h];
    for (const child of [leftChild[v], rightChild[v]]) {
      if (child !== -1) {
        seen++;
        queue.push(child);
      }
    }
  }
  return seen === n;
};

module.exports = { validateBinaryTreeNodes };
