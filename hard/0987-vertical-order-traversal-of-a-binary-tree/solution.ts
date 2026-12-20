import { TreeNode } from "../../tools/ts/structures";

export function verticalTraversal(root: TreeNode | null): number[][] {
  // Collect [column, row, value] for every node, then one sort puts them in output order.
  const entries: Array<[number, number, number]> = [];
  const stack: Array<[TreeNode, number, number]> = root ? [[root, 0, 0]] : [];
  while (stack.length) {
    const [node, row, col] = stack.pop()!;
    entries.push([col, row, node.val]);
    if (node.left) stack.push([node.left, row + 1, col - 1]);
    if (node.right) stack.push([node.right, row + 1, col + 1]);
  }
  entries.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);
  const result: number[][] = [];
  let prevCol: number | null = null;
  for (const [col, , val] of entries) {
    if (col !== prevCol) {
      // a new column starts a new group
      result.push([]);
      prevCol = col;
    }
    result[result.length - 1].push(val);
  }
  return result;
}
