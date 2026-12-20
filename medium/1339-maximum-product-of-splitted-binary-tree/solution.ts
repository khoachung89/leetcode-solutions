import { TreeNode } from "../../tools/ts/structures";

export function maxProduct(root: TreeNode | null): number {
  if (!root) return 0;
  // Preorder with an explicit stack; reversed, it lists children before parents.
  const order: TreeNode[] = [];
  const stack: TreeNode[] = [root];
  while (stack.length) {
    const node = stack.pop()!;
    order.push(node);
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }
  const sums = new Map<TreeNode, number>();
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    let s = node.val;
    if (node.left) s += sums.get(node.left)!;
    if (node.right) s += sums.get(node.right)!;
    sums.set(node, s);
  }
  const total = sums.get(root)!;
  // s * (total - s) is largest when s is closest to total / 2, so compare |total - 2s|
  // and only form the (possibly > 2^53) product once, with BigInt.
  let bestS = 0;
  let bestGap = Infinity;
  for (const node of order) {
    if (node === root) continue;
    const s = sums.get(node)!;
    const gap = Math.abs(total - 2 * s);
    if (gap < bestGap) {
      bestGap = gap;
      bestS = s;
    }
  }
  return Number((BigInt(bestS) * BigInt(total - bestS)) % 1000000007n);
}
