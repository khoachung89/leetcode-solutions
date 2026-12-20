import { TreeNode } from "../../tools/ts/structures";

export function goodNodes(root: TreeNode | null): number {
  // Each entry: a node and the largest value on the path from the root down to its parent.
  let count = 0;
  const stack: Array<[TreeNode, number]> = root ? [[root, -Infinity]] : [];
  while (stack.length) {
    const [node, seen] = stack.pop()!;
    let best = seen;
    if (node.val >= best) {
      count++;
      best = node.val;
    }
    if (node.left) stack.push([node.left, best]);
    if (node.right) stack.push([node.right, best]);
  }
  return count;
}
