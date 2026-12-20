import { TreeNode } from "../../tools/ts/structures";

export function lowestCommonAncestor(root: TreeNode | null, p: TreeNode | null, q: TreeNode | null): TreeNode | null {
  if (!root || !p || !q) return null;
  // Record each node's parent with an explicit stack until both targets are reached.
  const parent = new Map<TreeNode, TreeNode | null>([[root, null]]);
  const stack: TreeNode[] = [root];
  while (!parent.has(p) || !parent.has(q)) {
    const node = stack.pop()!;
    for (const child of [node.left, node.right]) {
      if (child) {
        parent.set(child, node);
        stack.push(child);
      }
    }
  }
  // Every ancestor of p (p included), then climb from q to the first shared one.
  const ancestors = new Set<TreeNode>();
  for (let a: TreeNode | null = p; a; a = parent.get(a)!) ancestors.add(a);
  let b: TreeNode = q;
  while (!ancestors.has(b)) b = parent.get(b)!;
  return b;
}
