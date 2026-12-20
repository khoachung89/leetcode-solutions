import { TreeNode } from "../../tools/ts/structures";

/**
 * Do not return anything, modify root in-place instead.
 */
export function recoverTree(root: TreeNode | null): void {
  let first: TreeNode | null = null;
  let second: TreeNode | null = null;
  let prev: TreeNode | null = null;
  let cur = root;
  // Morris in-order traversal: a temporary link from each in-order predecessor
  // back to its successor replaces the stack. All links are removed again.
  while (cur) {
    if (cur.left) {
      let pred: TreeNode = cur.left;
      while (pred.right && pred.right !== cur) pred = pred.right;
      if (!pred.right) {
        pred.right = cur; // thread, then go down the left subtree
        cur = cur.left;
        continue;
      }
      pred.right = null; // left subtree done: remove the thread
    }
    // Visit cur: in-order values should increase.
    if (prev && prev.val > cur.val) {
      if (!first) first = prev; // the larger value of the first drop
      second = cur; // the smaller value of the last drop
    }
    prev = cur;
    cur = cur.right;
  }
  if (first && second) {
    const tmp = first.val;
    first.val = second.val;
    second.val = tmp;
  }
}
