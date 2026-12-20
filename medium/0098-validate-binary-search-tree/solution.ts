import { TreeNode } from "../../tools/ts/structures";

export function isValidBST(root: TreeNode | null): boolean {
  // Each entry: a node and the open interval (lo, hi) its value must lie in.
  const stack: Array<[TreeNode | null, number, number]> = [[root, -Infinity, Infinity]];
  while (stack.length) {
    const [node, lo, hi] = stack.pop()!;
    if (!node) continue;
    if (node.val <= lo || node.val >= hi) return false;
    stack.push([node.left, lo, node.val]); // left side: smaller than node
    stack.push([node.right, node.val, hi]); // right side: larger than node
  }
  return true;
}
