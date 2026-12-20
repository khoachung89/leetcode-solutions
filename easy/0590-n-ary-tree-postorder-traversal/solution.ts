import { NaryNode } from "../../tools/ts/structures"; // LeetCode calls this class _Node

export function postorder(root: NaryNode | null): number[] {
  // Build "node, then children right to left" (a mirrored preorder) and reverse it:
  // that is exactly "children left to right, then node", the postorder.
  const result: number[] = [];
  const stack: NaryNode[] = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop()!;
    result.push(node.val);
    for (const child of node.children || []) stack.push(child); // the rightmost child is popped first
  }
  return result.reverse();
}
