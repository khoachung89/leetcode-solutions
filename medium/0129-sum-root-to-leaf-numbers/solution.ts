import { TreeNode } from "../../tools/ts/structures";

export function sumNumbers(root: TreeNode | null): number {
  let total = 0;
  const stack: Array<[TreeNode, number]> = root ? [[root, 0]] : []; // node and the number above it
  while (stack.length) {
    const [node, above] = stack.pop()!;
    const cur = above * 10 + node.val; // append this digit
    if (!node.left && !node.right) {
      total += cur; // a leaf finishes one number
      continue;
    }
    if (node.left) stack.push([node.left, cur]);
    if (node.right) stack.push([node.right, cur]);
  }
  return total;
}
