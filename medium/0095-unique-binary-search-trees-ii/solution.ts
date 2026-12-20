import { TreeNode } from "../../tools/ts/structures";

export function generateTrees(n: number): Array<TreeNode | null> {
  if (n === 0) return [];
  const memo = new Map<number, Array<TreeNode | null>>();
  // All BSTs holding exactly the values lo..hi (one empty tree if lo > hi).
  const build = (lo: number, hi: number): Array<TreeNode | null> => {
    if (lo > hi) return [null];
    const key = lo * (n + 2) + hi;
    const cached = memo.get(key);
    if (cached) return cached;
    const trees: Array<TreeNode | null> = [];
    for (let root = lo; root <= hi; root++) {
      for (const left of build(lo, root - 1)) {
        for (const right of build(root + 1, hi)) {
          // Subtrees are shared between results; they are never modified.
          trees.push(new TreeNode(root, left, right));
        }
      }
    }
    memo.set(key, trees);
    return trees;
  };
  return build(1, n);
}
