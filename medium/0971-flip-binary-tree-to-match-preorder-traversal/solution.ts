import { TreeNode } from "../../tools/ts/structures";

export function flipMatchVoyage(root: TreeNode | null, voyage: number[]): number[] {
  // Walk the tree in preorder, letting voyage decide the order. Each node must be the next
  // voyage value. If its right child is the value after it while a left child exists,
  // flipping is the only way to match, so flip it (visit right first). Values are distinct,
  // so every choice is forced and the flips found are the fewest possible.
  const flips: number[] = [];
  const stack: TreeNode[] = root ? [root] : [];
  let i = 0;
  while (stack.length) {
    const node = stack.pop()!;
    if (node.val !== voyage[i]) return [-1];
    i++;
    if (node.left && node.right && node.right.val === voyage[i]) {
      flips.push(node.val);
      stack.push(node.left, node.right); // right is popped first
    } else {
      if (node.right) stack.push(node.right);
      if (node.left) stack.push(node.left);
    }
  }
  return flips;
}
