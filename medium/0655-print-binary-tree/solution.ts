import { TreeNode } from "../../tools/ts/structures";

export function printTree(root: TreeNode | null): string[][] {
  // Height in edges, found level by level (BFS).
  let height = -1;
  let level: TreeNode[] = root ? [root] : [];
  while (level.length) {
    height++;
    const next: TreeNode[] = [];
    for (const n of level) {
      if (n.left) next.push(n.left);
      if (n.right) next.push(n.right);
    }
    level = next;
  }
  const width = 2 ** (height + 1) - 1;
  const grid: string[][] = Array.from({ length: height + 1 }, () => new Array<string>(width).fill(""));
  // Each node sits in the middle of its column range; a child is offset by 2^(height-row-1).
  const stack: Array<[TreeNode, number, number]> = root ? [[root, 0, (width - 1) / 2]] : [];
  while (stack.length) {
    const [node, r, c] = stack.pop()!;
    grid[r][c] = String(node.val);
    if (r < height) {
      const offset = 2 ** (height - r - 1);
      if (node.left) stack.push([node.left, r + 1, c - offset]);
      if (node.right) stack.push([node.right, r + 1, c + offset]);
    }
  }
  return grid;
}
