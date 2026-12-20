import { TreeNode } from "../../tools/ts/structures";

export function isCousins(root: TreeNode | null, x: number, y: number): boolean {
  // BFS one level at a time, remembering the parent of each node in the level.
  let level: Array<[TreeNode, TreeNode | null]> = root ? [[root, null]] : [];
  while (level.length) {
    const parents = new Map<number, TreeNode | null>();
    const next: Array<[TreeNode, TreeNode | null]> = [];
    for (const [node, parent] of level) {
      if (node.val === x || node.val === y) parents.set(node.val, parent);
      for (const child of [node.left, node.right]) {
        if (child) next.push([child, node]);
      }
    }
    if (parents.size === 2) return parents.get(x) !== parents.get(y); // same depth
    if (parents.size === 1) return false; // only one of them on this level
    level = next;
  }
  return false;
}
