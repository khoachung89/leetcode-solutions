import { TreeNode } from "../../tools/ts/structures";

export function createBinaryTree(descriptions: number[][]): TreeNode | null {
  const nodes = new Map<number, TreeNode>(); // value -> node, created on first sight
  const children = new Set<number>(); // values that appear as someone's child
  const get = (v: number): TreeNode => {
    let node = nodes.get(v);
    if (!node) {
      node = new TreeNode(v);
      nodes.set(v, node);
    }
    return node;
  };
  for (const [parent, child, isLeft] of descriptions) {
    const p = get(parent);
    const c = get(child);
    if (isLeft === 1) p.left = c;
    else p.right = c;
    children.add(child);
  }
  // The root is the only parent value that is never a child.
  for (const [parent] of descriptions) {
    if (!children.has(parent)) return nodes.get(parent)!;
  }
  return null;
}
