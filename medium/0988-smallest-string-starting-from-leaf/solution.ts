import { TreeNode } from "../../tools/ts/structures";

export function smallestFromLeaf(root: TreeNode | null): string {
  // Each stack entry carries the string read from that node up to the root.
  let best: string | null = null;
  const stack: Array<[TreeNode, string]> = root ? [[root, String.fromCharCode(97 + root.val)]] : [];
  while (stack.length) {
    const [node, s] = stack.pop()!;
    if (!node.left && !node.right) {
      if (best === null || s < best) best = s; // compare whole leaf-to-root strings
      continue;
    }
    for (const child of [node.left, node.right]) {
      if (child) stack.push([child, String.fromCharCode(97 + child.val) + s]);
    }
  }
  return best ?? "";
}
