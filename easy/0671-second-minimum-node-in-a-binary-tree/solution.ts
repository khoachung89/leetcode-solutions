import { TreeNode } from "../../tools/ts/structures";

export function findSecondMinimumValue(root: TreeNode | null): number {
  if (!root) return -1;
  const smallest = root.val; // every parent is the min of its children, so the root is the minimum
  let best = -1;
  const stack: Array<TreeNode | null> = [root];
  while (stack.length) {
    const node = stack.pop()!;
    if (!node) continue;
    if (node.val > smallest) {
      // A candidate; nothing below it can be smaller, so do not go deeper.
      if (best === -1 || node.val < best) best = node.val;
      continue;
    }
    stack.push(node.left, node.right);
  }
  return best;
}
