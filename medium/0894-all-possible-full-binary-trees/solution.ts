import { TreeNode } from "../../tools/ts/structures";

export function allPossibleFBT(n: number): Array<TreeNode | null> {
  const memo = new Map<number, TreeNode[]>([[1, [new TreeNode(0)]]]);
  const build = (k: number): TreeNode[] => {
    if (k % 2 === 0) return []; // a full binary tree always has an odd number of nodes
    const cached = memo.get(k);
    if (cached) return cached;
    const trees: TreeNode[] = [];
    for (let left = 1; left < k - 1; left += 2) {
      // odd sizes for the left subtree
      for (const l of build(left)) {
        for (const r of build(k - 1 - left)) {
          // Subtrees are shared between results; they are never modified.
          trees.push(new TreeNode(0, l, r));
        }
      }
    }
    memo.set(k, trees);
    return trees;
  };
  return build(n);
}
