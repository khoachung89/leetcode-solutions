import { TreeNode } from "../../tools/ts/structures";

/*
 * Encodes a tree to a single string.
 * Level order; every missing child is written as "#", so the shape is recoverable.
 */
export function serialize(root: TreeNode | null): string {
  if (!root) return "";
  const out: string[] = [];
  const queue: Array<TreeNode | null> = [root];
  for (let h = 0; h < queue.length; h++) {
    const node = queue[h];
    if (!node) {
      out.push("#");
      continue;
    }
    out.push(String(node.val));
    queue.push(node.left, node.right);
  }
  return out.join(",");
}

/*
 * Decodes your encoded data to tree.
 */
export function deserialize(data: string): TreeNode | null {
  if (!data) return null;
  const tokens = data.split(",");
  const root = new TreeNode(Number(tokens[0]));
  const queue: TreeNode[] = [root];
  let i = 1;
  for (let h = 0; h < queue.length; h++, i += 2) {
    const node = queue[h];
    // The next two tokens are this node's left and right child.
    if (tokens[i] !== "#") {
      node.left = new TreeNode(Number(tokens[i]));
      queue.push(node.left);
    }
    if (tokens[i + 1] !== "#") {
      node.right = new TreeNode(Number(tokens[i + 1]));
      queue.push(node.right);
    }
  }
  return root;
}
