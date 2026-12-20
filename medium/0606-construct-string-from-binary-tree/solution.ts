import { TreeNode } from "../../tools/ts/structures";

export function tree2str(root: TreeNode | null): string {
  const out: string[] = [];
  const build = (node: TreeNode): void => {
    out.push(String(node.val));
    if (!node.left && !node.right) return;
    // The left pair is kept even when empty, so a lone right child stays on the right.
    out.push("(");
    if (node.left) build(node.left);
    out.push(")");
    if (node.right) {
      out.push("(");
      build(node.right);
      out.push(")");
    }
  };
  if (root) build(root);
  return out.join("");
}
