import { TreeNode } from "../../tools/ts/structures";

export function rightSideView(root: TreeNode | null): number[] {
  const result: number[] = [];
  let level: TreeNode[] = root ? [root] : [];
  while (level.length > 0) {
    result.push(level[level.length - 1].val); // last node of the level is the one seen from the right
    const next: TreeNode[] = [];
    for (const node of level) {
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    level = next;
  }
  return result;
}
