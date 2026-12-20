const { ListNode, TreeNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @param {TreeNode} root
 * @return {boolean}
 */
var isSubPath = function (head, root) {
  // The list is the pattern: copy its values and build the KMP failure table.
  const pat = [];
  for (let p = head; p; p = p.next) pat.push(p.val);
  const m = pat.length;
  const fail = new Array(m).fill(0);
  for (let i = 1, k = 0; i < m; i++) {
    while (k > 0 && pat[i] !== pat[k]) k = fail[k - 1];
    if (pat[i] === pat[k]) k++;
    fail[i] = k;
  }

  // DFS over the tree; each entry carries how much of the pattern
  // is matched on the path from the root down to (not including) the node.
  const stack = [[root, 0]];
  while (stack.length) {
    let [node, k] = stack.pop();
    if (!node) continue;
    while (k > 0 && node.val !== pat[k]) k = fail[k - 1];
    if (node.val === pat[k]) k++;
    if (k === m) return true;
    stack.push([node.left, k], [node.right, k]);
  }
  return false;
};

module.exports = { isSubPath };
