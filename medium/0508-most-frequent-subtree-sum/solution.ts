import { TreeNode } from "../../tools/ts/structures";

export function findFrequentTreeSum(root: TreeNode | null): number[] {
  if (!root) return [];
  // Pre-order list; walking it backwards visits every child before its parent.
  const order: TreeNode[] = [];
  const stack: TreeNode[] = [root];
  while (stack.length) {
    const node = stack.pop()!;
    order.push(node);
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }
  const subtotal = new Map<TreeNode, number>(); // node -> sum of its subtree
  const counts = new Map<number, number>(); // sum -> how many subtrees have it
  let best = 0;
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    let s = node.val;
    if (node.left) s += subtotal.get(node.left)!;
    if (node.right) s += subtotal.get(node.right)!;
    subtotal.set(node, s);
    const c = (counts.get(s) ?? 0) + 1;
    counts.set(s, c);
    best = Math.max(best, c);
  }
  const result: number[] = [];
  for (const [s, c] of counts) if (c === best) result.push(s);
  return result;
}
