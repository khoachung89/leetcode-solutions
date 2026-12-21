/**
 * @param {number[]} parent
 * @param {string} s
 * @return {number[]}
 */
var findSubtreeSizes = function (parent, s) {
  const n = parent.length;
  const children = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) children[parent[i]].push(i);
  const newParent = parent.slice();
  const last = Array.from({ length: 26 }, () => []); // ancestors on the current path, per letter
  const preorder = [];
  const stack = [[0, 0]];
  while (stack.length) {
    const [node, idx] = stack.pop();
    const c = s.charCodeAt(node) - 97;
    if (idx === 0) {
      preorder.push(node);
      if (last[c].length) newParent[node] = last[c][last[c].length - 1]; // closest same-letter ancestor
      last[c].push(node);
    }
    if (idx < children[node].length) {
      stack.push([node, idx + 1], [children[node][idx], 0]);
    } else {
      last[c].pop();
    }
  }
  // A new parent is an old ancestor, so reversed pre-order handles children first.
  const size = new Array(n).fill(1);
  for (let i = n - 1; i >= 0; i--) {
    const node = preorder[i];
    if (node !== 0) size[newParent[node]] += size[node];
  }
  return size;
};

module.exports = { findSubtreeSizes };
