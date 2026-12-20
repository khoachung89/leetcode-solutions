import { TreeNode } from "../../tools/ts/structures";

// Fewest swaps that sort distinct values: sum over permutation cycles of (length - 1).
function minSwaps(vals: number[]): number {
  const order = vals.map((_, i) => i).sort((a, b) => vals[a] - vals[b]);
  const target: number[] = new Array(vals.length);
  order.forEach((i, pos) => (target[i] = pos));
  const seen: boolean[] = new Array(vals.length).fill(false);
  let swaps = 0;
  for (let start = 0; start < vals.length; start++) {
    let length = 0;
    for (let i = start; !seen[i]; i = target[i]) {
      seen[i] = true;
      length++;
    }
    if (length > 0) swaps += length - 1;
  }
  return swaps;
}

export function minimumOperations(root: TreeNode | null): number {
  let total = 0;
  let level: TreeNode[] = root ? [root] : [];
  while (level.length) {
    total += minSwaps(level.map((node) => node.val));
    const next: TreeNode[] = [];
    for (const node of level) {
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    level = next;
  }
  return total;
}
