import { TreeNode } from "../../tools/ts/structures";

export function replaceValueInTree(root: TreeNode | null): TreeNode | null {
  if (!root) return root;
  root.val = 0; // the root has no cousins
  let level: TreeNode[] = [root];
  while (level.length) {
    // Sum of the whole next level (still the original values).
    let nextSum = 0;
    for (const node of level) {
      if (node.left) nextSum += node.left.val;
      if (node.right) nextSum += node.right.val;
    }
    const nextLevel: TreeNode[] = [];
    for (const node of level) {
      const siblings = (node.left ? node.left.val : 0) + (node.right ? node.right.val : 0);
      for (const c of [node.left, node.right]) {
        if (!c) continue;
        c.val = nextSum - siblings; // everything on that level except this family
        nextLevel.push(c);
      }
    }
    level = nextLevel;
  }
  return root;
}
