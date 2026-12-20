import { TreeNode } from "../../tools/ts/structures";

export function widthOfBinaryTree(root: TreeNode | null): number {
  // BFS with heap-style positions: children of position p are 2p and 2p + 1.
  // Positions are re-based on every level (minus the level's first position) so they
  // stay below about twice the width; raw positions would pass 2^53 and lose precision.
  let best = 0;
  let level: Array<[TreeNode, number]> = root ? [[root, 0]] : [];
  while (level.length) {
    const first = level[0][1];
    best = Math.max(best, level[level.length - 1][1] - first + 1);
    const next: Array<[TreeNode, number]> = [];
    for (const [node, pos] of level) {
      const p = pos - first;
      if (node.left) next.push([node.left, 2 * p]);
      if (node.right) next.push([node.right, 2 * p + 1]);
    }
    level = next;
  }
  return best;
}
