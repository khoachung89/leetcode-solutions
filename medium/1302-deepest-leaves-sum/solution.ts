import { TreeNode } from "../../tools/ts/structures";

export function deepestLeavesSum(root: TreeNode | null): number {
  // Level-order traversal; the sum of the last level visited is the answer.
  let level: TreeNode[] = root ? [root] : [];
  let total = 0;
  while (level.length) {
    total = 0;
    const next: TreeNode[] = [];
    for (const node of level) {
      total += node.val;
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    level = next;
  }
  return total;
}
