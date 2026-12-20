import { TreeNode } from "../../tools/ts/structures";

export function minDepth(root: TreeNode | null): number {
  if (!root) return 0;
  // BFS level by level: the first leaf we meet is the shallowest one.
  let level: TreeNode[] = [root];
  let depth = 1;
  while (level.length) {
    const next: TreeNode[] = [];
    for (const node of level) {
      if (!node.left && !node.right) return depth;
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    level = next;
    depth++;
  }
  return depth;
}
