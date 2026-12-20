import { TreeNode } from "../../tools/ts/structures";

// Iterative in-order walk: a BST yields its values in sorted order.
function inorder(root: TreeNode | null): number[] {
  const out: number[] = [];
  const stack: TreeNode[] = [];
  let node = root;
  while (stack.length || node) {
    while (node) {
      stack.push(node);
      node = node.left;
    }
    const top = stack.pop()!;
    out.push(top.val);
    node = top.right;
  }
  return out;
}

export function getAllElements(root1: TreeNode | null, root2: TreeNode | null): number[] {
  const a = inorder(root1);
  const b = inorder(root2);
  // Merge the two sorted lists, as in merge sort.
  const res: number[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) res.push(a[i++]);
    else res.push(b[j++]);
  }
  while (i < a.length) res.push(a[i++]);
  while (j < b.length) res.push(b[j++]);
  return res;
}
