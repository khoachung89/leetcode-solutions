import { TreeNode } from "../../tools/ts/structures";

export function sumEvenGrandparent(root: TreeNode | null): number {
  // Each entry: a node plus whether its parent and grandparent are even.
  let total = 0;
  const stack: Array<[TreeNode | null, boolean, boolean]> = [[root, false, false]];
  while (stack.length) {
    const [node, parentEven, grandEven] = stack.pop()!;
    if (!node) continue;
    if (grandEven) total += node.val;
    const even = node.val % 2 === 0;
    stack.push([node.left, even, parentEven]);
    stack.push([node.right, even, parentEven]);
  }
  return total;
}
