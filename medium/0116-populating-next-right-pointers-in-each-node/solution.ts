import { TreeLinkNode } from "../../tools/ts/structures";

export function connect(root: TreeLinkNode | null): TreeLinkNode | null {
  let leftmost = root;
  while (leftmost && leftmost.left) {
    // Walk the current level through next pointers and wire up the level below.
    for (let head: TreeLinkNode | null = leftmost; head; head = head.next) {
      head.left!.next = head.right;
      if (head.next) head.right!.next = head.next.left;
    }
    leftmost = leftmost.left;
  }
  return root;
}
