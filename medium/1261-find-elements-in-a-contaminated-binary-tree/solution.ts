import { TreeNode } from "../../tools/ts/structures";

export class FindElements {
  private seen = new Set<number>();

  constructor(root: TreeNode | null) {
    // Rebuild the values top-down (root 0, left 2x + 1, right 2x + 2) and remember them all.
    const stack: [TreeNode, number][] = root ? [[root, 0]] : [];
    while (stack.length) {
      const [node, val] = stack.pop()!;
      node.val = val;
      this.seen.add(val);
      if (node.left) stack.push([node.left, 2 * val + 1]);
      if (node.right) stack.push([node.right, 2 * val + 2]);
    }
  }

  find(target: number): boolean {
    return this.seen.has(target);
  }
}
