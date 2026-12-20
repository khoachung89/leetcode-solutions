import { ListNode } from "../../tools/ts/structures";

export function nextLargerNodes(head: ListNode | null): number[] {
  const vals: number[] = [];
  for (let node = head; node; node = node.next) vals.push(node.val);
  const ans: number[] = new Array(vals.length).fill(0);
  const stack: number[] = []; // indices still waiting for a larger value; their values decrease
  for (let i = 0; i < vals.length; i++) {
    while (stack.length && vals[stack[stack.length - 1]] < vals[i]) ans[stack.pop()!] = vals[i];
    stack.push(i);
  }
  return ans;
}
