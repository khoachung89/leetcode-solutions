import { TreeNode } from "../../tools/ts/structures";

export function getDirections(root: TreeNode | null, startValue: number, destValue: number): string {
  // Record each node's parent and the step ('L' or 'R') taken from it (values are unique).
  const parentOf = new Map<number, number | null>([[root!.val, null]]);
  const stepOf = new Map<number, string>();
  const stack: TreeNode[] = [root!];
  while (stack.length) {
    const node = stack.pop()!;
    const children: Array<[TreeNode | null, string]> = [
      [node.left, "L"],
      [node.right, "R"],
    ];
    for (const [child, step] of children) {
      if (child) {
        parentOf.set(child.val, node.val);
        stepOf.set(child.val, step);
        stack.push(child);
      }
    }
  }
  const pathFromRoot = (value: number): string => {
    const steps: string[] = [];
    while (parentOf.get(value) !== null) {
      steps.push(stepOf.get(value)!);
      value = parentOf.get(value)!;
    }
    return steps.reverse().join("");
  };
  const s = pathFromRoot(startValue);
  const d = pathFromRoot(destValue);
  let common = 0; // shared prefix = the path down to the common ancestor
  while (common < s.length && common < d.length && s[common] === d[common]) common++;
  return "U".repeat(s.length - common) + d.slice(common);
}
