// Shared LeetCode data structures for the TypeScript solutions.

export class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
}

export class TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
  constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
    this.val = val === undefined ? 0 : val;
    this.left = left === undefined ? null : left;
    this.right = right === undefined ? null : right;
  }
}

// Binary tree node with a next pointer (LeetCode calls it Node in 116/117).
export class TreeLinkNode {
  val: number;
  left: TreeLinkNode | null;
  right: TreeLinkNode | null;
  next: TreeLinkNode | null;
  constructor(val?: number, left?: TreeLinkNode | null, right?: TreeLinkNode | null, next?: TreeLinkNode | null) {
    this.val = val === undefined ? 0 : val;
    this.left = left === undefined ? null : left;
    this.right = right === undefined ? null : right;
    this.next = next === undefined ? null : next;
  }
}

// List node with a random pointer (LeetCode calls it Node in 138).
export class RandomListNode {
  val: number;
  next: RandomListNode | null;
  random: RandomListNode | null;
  constructor(val?: number, next?: RandomListNode | null, random?: RandomListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
    this.random = random === undefined ? null : random;
  }
}

// Undirected graph node (LeetCode calls it Node in 133).
export class GraphNode {
  val: number;
  neighbors: GraphNode[];
  constructor(val?: number, neighbors?: GraphNode[]) {
    this.val = val === undefined ? 0 : val;
    this.neighbors = neighbors === undefined ? [] : neighbors;
  }
}

// LeetCode 284's iterator interface: next() and hasNext() over a list of integers.
// (A module-level name: it does not clash with the global Iterator<T> type.)
export class Iterator {
  private nums: number[];
  private i = 0;
  constructor(nums: number[]) {
    this.nums = nums.slice();
  }
  hasNext(): boolean {
    return this.i < this.nums.length;
  }
  next(): number {
    return this.nums[this.i++];
  }
}
