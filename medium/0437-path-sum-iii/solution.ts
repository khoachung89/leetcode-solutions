import { TreeNode } from "../../tools/ts/structures";

export function pathSum(root: TreeNode | null, targetSum: number): number {
  const seen = new Map<number, number>([[0, 1]]); // prefix sum on the current path -> count
  let result = 0;
  const dfs = (node: TreeNode | null, above: number): void => {
    if (!node) return;
    const total = above + node.val;
    // paths ending here = earlier prefixes equal to total - targetSum
    result += seen.get(total - targetSum) ?? 0;
    seen.set(total, (seen.get(total) ?? 0) + 1);
    dfs(node.left, total);
    dfs(node.right, total);
    seen.set(total, seen.get(total)! - 1); // leave this path
  };
  dfs(root, 0);
  return result;
}
