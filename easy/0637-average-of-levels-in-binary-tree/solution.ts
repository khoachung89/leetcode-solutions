import { TreeNode } from "../../tools/ts/structures";

export function averageOfLevels(root: TreeNode | null): number[] {
  const res: number[] = [];
  let level: TreeNode[] = root ? [root] : [];
  while (level.length) {
    let sum = 0;
    const next: TreeNode[] = [];
    for (const node of level) {
      sum += node.val;
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    res.push(sum / level.length);
    level = next; // move down one level
  }
  return res;
}
