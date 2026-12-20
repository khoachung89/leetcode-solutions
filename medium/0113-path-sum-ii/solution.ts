import { TreeNode } from "../../tools/ts/structures";

export function pathSum(root: TreeNode | null, targetSum: number): number[][] {
  const result: number[][] = [];
  const path: number[] = [];
  const dfs = (node: TreeNode | null, need: number): void => {
    if (!node) return;
    path.push(node.val); // choose
    need -= node.val;
    if (!node.left && !node.right) {
      if (need === 0) result.push([...path]); // snapshot, the path keeps changing
    } else {
      dfs(node.left, need);
      dfs(node.right, need);
    }
    path.pop(); // undo the choice before going back up
  };
  dfs(root, targetSum);
  return result;
}
