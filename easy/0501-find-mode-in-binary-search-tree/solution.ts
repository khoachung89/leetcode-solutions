import { TreeNode } from "../../tools/ts/structures";

export function findMode(root: TreeNode | null): number[] {
  // In-order traversal of a BST visits values in sorted order, so equal values
  // come in runs. Track the current run length and the best run length seen.
  let modes: number[] = [];
  let best = 0;
  let prev: number | null = null;
  let run = 0;
  const stack: TreeNode[] = [];
  let node: TreeNode | null = root;
  while (stack.length || node) {
    while (node) {
      stack.push(node);
      node = node.left;
    }
    const cur = stack.pop()!;
    run = cur.val === prev ? run + 1 : 1;
    prev = cur.val;
    if (run > best) {
      best = run;
      modes = [cur.val];
    } else if (run === best) {
      modes.push(cur.val);
    }
    node = cur.right;
  }
  return modes;
}
