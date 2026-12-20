import { TreeNode } from "../../tools/ts/structures";

export function deleteNode(root: TreeNode | null, key: number): TreeNode | null {
  // 1. Walk down to the node holding key, remembering its parent.
  let parent: TreeNode | null = null;
  let node = root;
  while (node && node.val !== key) {
    parent = node;
    node = key < node.val ? node.left : node.right;
  }
  if (!node) return root; // key is not in the tree

  // 2. Two children: copy the in-order successor (smallest key on the right) into node,
  //    then unlink the successor, which has no left child.
  if (node.left && node.right) {
    let succParent: TreeNode = node;
    let succ: TreeNode = node.right;
    while (succ.left) {
      succParent = succ;
      succ = succ.left;
    }
    node.val = succ.val;
    if (succParent === node) succParent.right = succ.right;
    else succParent.left = succ.right;
    return root;
  }

  // 3. At most one child: that child (or null) takes the node's place.
  const child = node.left ?? node.right;
  if (!parent) return child;
  if (parent.left === node) parent.left = child;
  else parent.right = child;
  return root;
}
