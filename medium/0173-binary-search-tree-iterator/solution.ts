import { TreeNode } from "../../tools/ts/structures";

export class BSTIterator {
  // The stack holds the path of nodes whose left side is done but which are not returned yet.
  private stack: TreeNode[] = [];

  constructor(root: TreeNode | null) {
    this.pushLeft(root);
  }

  private pushLeft(node: TreeNode | null): void {
    while (node) {
      this.stack.push(node);
      node = node.left;
    }
  }

  next(): number {
    const node = this.stack.pop()!; // the smallest value not returned yet
    this.pushLeft(node.right); // its successors come from the right subtree first
    return node.val;
  }

  hasNext(): boolean {
    return this.stack.length > 0;
  }
}
