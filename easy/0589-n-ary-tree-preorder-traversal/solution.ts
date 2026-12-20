import { NaryNode } from "../../tools/ts/structures"; // LeetCode calls this class _Node

export function preorder(root: NaryNode | null): number[] {
  const result: number[] = [];
  const stack: NaryNode[] = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop()!;
    result.push(node.val);
    // Push the children right to left so the leftmost child is popped (visited) first.
    const children = node.children || [];
    for (let i = children.length - 1; i >= 0; i--) stack.push(children[i]);
  }
  return result;
}
