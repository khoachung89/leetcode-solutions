import { TreeNode } from "../../tools/ts/structures";

export class CBTInserter {
  // All nodes in level order. In a complete tree the node at index i has its parent at
  // index (i - 1) >> 1, exactly like a binary heap stored in an array.
  private nodes: TreeNode[] = [];

  constructor(root: TreeNode | null) {
    const queue: TreeNode[] = root ? [root] : [];
    for (let k = 0; k < queue.length; k++) {
      const node = queue[k];
      this.nodes.push(node);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }

  insert(val: number): number {
    const node = new TreeNode(val);
    const i = this.nodes.length;
    const parent = this.nodes[(i - 1) >> 1];
    if (i % 2 === 1) parent.left = node;
    else parent.right = node;
    this.nodes.push(node);
    return parent.val;
  }

  get_root(): TreeNode | null {
    return this.nodes[0];
  }
}
