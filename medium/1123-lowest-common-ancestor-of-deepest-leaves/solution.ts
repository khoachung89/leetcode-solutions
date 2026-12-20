import { TreeNode } from "../../tools/ts/structures";

export function lcaDeepestLeaves(root: TreeNode | null): TreeNode | null {
  // info.get(node) = [height of its subtree, LCA of its deepest leaves].
  const info = new Map<TreeNode | null, [number, TreeNode | null]>([[null, [0, null]]]);
  const stack: Array<[TreeNode | null, boolean]> = [[root, false]];
  while (stack.length) {
    const [node, done] = stack.pop()!;
    if (!node) continue;
    if (!done) {
      stack.push([node, true], [node.left, false], [node.right, false]);
      continue;
    }
    const [lh, lnode] = info.get(node.left)!;
    const [rh, rnode] = info.get(node.right)!;
    if (lh > rh) info.set(node, [lh + 1, lnode]); // deepest leaves all on the left
    else if (rh > lh) info.set(node, [rh + 1, rnode]); // deepest leaves all on the right
    else info.set(node, [lh + 1, node]); // equally deep: this node joins them
  }
  return info.get(root)![1];
}
