import { TreeNode } from "../../tools/ts/structures";

export function findTarget(root: TreeNode | null, k: number): boolean {
  // Walk the tree once; for each value check whether its partner k - val was seen.
  const seen = new Set<number>();
  const stack: TreeNode[] = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop()!;
    if (seen.has(k - node.val)) return true;
    seen.add(node.val);
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }
  return false;
}
