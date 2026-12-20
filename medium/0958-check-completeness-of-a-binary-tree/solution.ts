import { TreeNode } from "../../tools/ts/structures";

export function isCompleteTree(root: TreeNode | null): boolean {
  // Level-order walk that also enqueues missing children (null).
  // In a complete tree, once we meet a gap, every later slot is a gap too.
  const queue: Array<TreeNode | null> = [root];
  let seenGap = false;
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head];
    if (node === null) {
      seenGap = true;
      continue;
    }
    if (seenGap) return false;
    queue.push(node.left, node.right);
  }
  return true;
}
