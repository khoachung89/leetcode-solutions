import { QuadNode } from "../../tools/ts/structures"; // LeetCode calls this class _Node

export function construct(grid: number[][]): QuadNode | null {
  const build = (row: number, col: number, size: number): QuadNode => {
    if (size === 1) return new QuadNode(grid[row][col] === 1, true);
    const half = size / 2;
    const tl = build(row, col, half);
    const tr = build(row, col + half, half);
    const bl = build(row + half, col, half);
    const br = build(row + half, col + half, half);
    // Four leaves holding the same value describe a uniform square: merge them into one leaf.
    if (tl.isLeaf && tr.isLeaf && bl.isLeaf && br.isLeaf && tl.val === tr.val && tr.val === bl.val && bl.val === br.val)
      return new QuadNode(tl.val, true);
    return new QuadNode(true, false, tl, tr, bl, br); // an internal node's val may be anything
  };
  return build(0, 0, grid.length);
}
