import { TreeNode } from "../../tools/ts/structures";

export function largestValues(root: TreeNode | null): number[] {
  const result: number[] = [];
  let level: TreeNode[] = root ? [root] : [];
  while (level.length) {
    // One whole row at a time: record its maximum, then build the next row.
    let best = -Infinity;
    const next: TreeNode[] = [];
    for (const node of level) {
      best = Math.max(best, node.val);
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    result.push(best);
    level = next;
  }
  return result;
}
