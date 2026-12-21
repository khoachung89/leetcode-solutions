import { TreeNode } from "../../tools/ts/structures";

export function kthLargestPerfectSubtree(root: TreeNode | null, k: number): number {
  const sizes: number[] = [];
  const height = new Map<TreeNode, number>(); // perfect height, or -1 if not perfect
  const h = (node: TreeNode | null): number => (node ? height.get(node)! : 0);
  // Iterative post-order: children are finished before their parent.
  const stack: Array<[TreeNode | null, boolean]> = [[root, false]];
  while (stack.length) {
    const [node, done] = stack.pop()!;
    if (!node) continue;
    if (!done) {
      stack.push([node, true], [node.left, false], [node.right, false]);
      continue;
    }
    const hl = h(node.left), hr = h(node.right);
    if (hl >= 0 && hl === hr) {
      height.set(node, hl + 1);
      sizes.push(2 ** (hl + 1) - 1);
    } else {
      height.set(node, -1);
    }
  }
  sizes.sort((a, b) => b - a);
  return k <= sizes.length ? sizes[k - 1] : -1;
}
