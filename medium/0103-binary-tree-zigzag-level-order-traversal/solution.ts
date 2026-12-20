import { TreeNode } from "../../tools/ts/structures";

export function zigzagLevelOrder(root: TreeNode | null): number[][] {
  const result: number[][] = [];
  let level: TreeNode[] = root ? [root] : [];
  let leftToRight = true;
  while (level.length) {
    const values = level.map((node) => node.val); // always collected left to right
    if (!leftToRight) values.reverse(); // only the output is flipped, never the traversal
    result.push(values);
    leftToRight = !leftToRight;
    const next: TreeNode[] = [];
    for (const node of level) {
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    level = next;
  }
  return result;
}
