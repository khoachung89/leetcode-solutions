import { TreeNode } from "../../tools/ts/structures";

export function levelOrder(root: TreeNode | null): number[][] {
  const result: number[][] = [];
  let level: TreeNode[] = root ? [root] : [];
  while (level.length) {
    const next: TreeNode[] = [];
    const values: number[] = [];
    for (const node of level) {
      values.push(node.val);
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    result.push(values);
    level = next; // the children form the next level
  }
  return result;
}
