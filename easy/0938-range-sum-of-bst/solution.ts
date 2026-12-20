import { TreeNode } from "../../tools/ts/structures";

export function rangeSumBST(root: TreeNode | null, low: number, high: number): number {
  let total = 0;
  const stack: (TreeNode | null)[] = [root];
  while (stack.length) {
    const node = stack.pop();
    if (!node) continue;
    if (node.val < low) stack.push(node.right); // the whole left subtree is even smaller
    else if (node.val > high) stack.push(node.left); // the whole right subtree is even larger
    else {
      total += node.val;
      stack.push(node.left, node.right);
    }
  }
  return total;
}
