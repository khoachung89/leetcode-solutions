import { TreeNode } from "../../tools/ts/structures";

export function isSameTree(p: TreeNode | null, q: TreeNode | null): boolean {
  const stack: Array<[TreeNode | null, TreeNode | null]> = [[p, q]]; // nodes in the same position
  while (stack.length) {
    const [a, b] = stack.pop()!;
    if (!a && !b) continue;
    if (!a || !b || a.val !== b.val) return false;
    stack.push([a.left, b.left]);
    stack.push([a.right, b.right]);
  }
  return true;
}
