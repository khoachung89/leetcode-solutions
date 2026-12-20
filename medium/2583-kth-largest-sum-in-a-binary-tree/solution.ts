import { TreeNode } from "../../tools/ts/structures";

export function kthLargestLevelSum(root: TreeNode | null, k: number): number {
  // Breadth-first search: one sum per level.
  const sums: number[] = [];
  let level: TreeNode[] = root ? [root] : [];
  while (level.length) {
    let s = 0;
    const next: TreeNode[] = [];
    for (const node of level) {
      s += node.val;
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    sums.push(s);
    level = next;
  }
  if (sums.length < k) return -1;
  sums.sort((a, b) => b - a);
  return sums[k - 1];
}
