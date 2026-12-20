import { TreeNode } from "../../tools/ts/structures";

export function closestNodes(root: TreeNode | null, queries: number[]): number[][] {
  // In-order traversal of a BST gives its values in sorted order.
  const vals: number[] = [];
  const stack: TreeNode[] = [];
  let node: TreeNode | null = root;
  while (stack.length || node) {
    while (node) {
      stack.push(node);
      node = node.left;
    }
    const top: TreeNode = stack.pop()!;
    vals.push(top.val);
    node = top.right;
  }

  const n = vals.length;
  const result: number[][] = [];
  for (const q of queries) {
    // first index with vals[i] >= q
    let lo = 0;
    let hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (vals[mid] < q) lo = mid + 1;
      else hi = mid;
    }
    const i = lo;
    if (i < n && vals[i] === q) {
      result.push([q, q]);
      continue;
    }
    result.push([i > 0 ? vals[i - 1] : -1, i < n ? vals[i] : -1]);
  }
  return result;
}
