const { ListNode, TreeNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @return {TreeNode}
 */
var sortedListToBST = function (head) {
  let n = 0;
  for (let node = head; node; node = node.next) n++;

  let cur = head; // next list node to place; consumed in inorder order
  // Balanced BST for list positions lo..hi (inclusive), built in inorder.
  const build = (lo, hi) => {
    if (lo > hi) return null;
    const mid = (lo + hi) >> 1;
    const left = build(lo, mid - 1); // consumes positions lo..mid-1
    const root = new TreeNode(cur.val); // cur is now exactly position mid
    cur = cur.next;
    root.left = left;
    root.right = build(mid + 1, hi); // consumes positions mid+1..hi
    return root;
  };
  return build(0, n - 1); // recursion depth is only O(log n)
};

module.exports = { sortedListToBST };
