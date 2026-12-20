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

// LeetCode's NestedInteger (341, 385): holds either one integer or a list of NestedIntegers.
// new NestedInteger() is an empty list, new NestedInteger(value) a single integer.
export class NestedInteger {
  private int: number | null;
  private list: NestedInteger[] | null;
  constructor(value?: number) {
    this.int = value === undefined ? null : value;
    this.list = value === undefined ? [] : null;
  }
  isInteger(): boolean {
    return this.list === null;
  }
  // The integer it holds, or null if it holds a list.
  getInteger(): number | null {
    return this.list === null ? this.int : null;
  }
  setInteger(value: number): void {
    this.int = value;
    this.list = null;
  }
  // Append elem; an integer holder becomes a list first (as on LeetCode).
  add(elem: NestedInteger): void {
    if (this.list === null) {
      this.int = null;
      this.list = [];
    }
    this.list.push(elem);
  }
  // The list it holds (LeetCode's TypeScript form returns an array; empty for an integer holder).
  getList(): NestedInteger[] {
    return this.list === null ? [] : this.list;
  }
}

// Quad-tree node (LeetCode calls it Node in 427 and 558). val and isLeaf are booleans.
export class QuadNode {
  val: boolean;
  isLeaf: boolean;
  topLeft: QuadNode | null;
  topRight: QuadNode | null;
  bottomLeft: QuadNode | null;
  bottomRight: QuadNode | null;
  constructor(
    val?: boolean,
    isLeaf?: boolean,
    topLeft?: QuadNode | null,
    topRight?: QuadNode | null,
    bottomLeft?: QuadNode | null,
    bottomRight?: QuadNode | null,
  ) {
    this.val = val === undefined ? false : val;
    this.isLeaf = isLeaf === undefined ? false : isLeaf;
    this.topLeft = topLeft === undefined ? null : topLeft;
    this.topRight = topRight === undefined ? null : topRight;
    this.bottomLeft = bottomLeft === undefined ? null : bottomLeft;
    this.bottomRight = bottomRight === undefined ? null : bottomRight;
  }
}

// N-ary tree node (LeetCode calls it Node in 429, 559, 589, 590).
export class NaryNode {
  val: number;
  children: NaryNode[];
  constructor(val?: number, children?: NaryNode[]) {
    this.val = val === undefined ? 0 : val;
    this.children = children === undefined ? [] : children;
  }
}

// Doubly linked list node with a child list (LeetCode calls it Node in 430).
export class MultilevelNode {
  val: number;
  prev: MultilevelNode | null;
  next: MultilevelNode | null;
  child: MultilevelNode | null;
  constructor(val?: number, prev?: MultilevelNode | null, next?: MultilevelNode | null, child?: MultilevelNode | null) {
    this.val = val === undefined ? 0 : val;
    this.prev = prev === undefined ? null : prev;
    this.next = next === undefined ? null : next;
    this.child = child === undefined ? null : child;
  }
}

// LeetCode 690's Employee: id, importance and the ids of the direct subordinates.
export class Employee {
  id: number;
  importance: number;
  subordinates: number[];
  constructor(id?: number, importance?: number, subordinates?: number[]) {
    this.id = id === undefined ? 0 : id;
    this.importance = importance === undefined ? 0 : importance;
    this.subordinates = subordinates === undefined ? [] : subordinates;
  }
}

// LeetCode 843's Master API: guess(word) returns how many positions of word hold the same letter as
// the secret, or -1 for a word that is not in the list. The harness supplies the object (built from
// [words, secret, allowedGuesses] by tools/js/structures.js); a call past allowedGuesses throws.
export class Master {
  private words: Set<string>;
  private secret: string;
  allowed: number;
  calls = 0;
  found = false;
  constructor(words: string[], secret: string, allowedGuesses: number) {
    this.words = new Set(words);
    this.secret = secret;
    this.allowed = allowedGuesses;
  }
  guess(word: string): number {
    if (++this.calls > this.allowed)
      throw new Error("master.guess called more than " + this.allowed + " times (allowedGuesses)");
    if (!this.words.has(word)) return -1;
    if (word === this.secret) this.found = true;
    let m = 0;
    for (let i = 0; i < word.length; i++) if (word[i] === this.secret[i]) m++;
    return m;
  }
}

// LeetCode 1095's MountainArray API: get(index) returns the element at index, length() the number
// of elements. The harness supplies the object (built from [target, arr] by tools/js/structures.js);
// the get call past LeetCode's limit of 100 throws, and so does an index outside the array.
export class MountainArray {
  private arr: number[];
  limit: number;
  calls = 0;
  constructor(arr: number[], limit = 100) {
    this.arr = arr.slice();
    this.limit = limit;
  }
  get(index: number): number {
    if (++this.calls > this.limit) throw new Error("MountainArray.get called more than " + this.limit + " times");
    if (!(Number.isInteger(index) && index >= 0 && index < this.arr.length))
      throw new Error("MountainArray.get(" + index + "): index outside 0.." + (this.arr.length - 1));
    return this.arr[index];
  }
  length(): number {
    return this.arr.length;
  }
}

// LeetCode 1237's CustomFunction API: f(x, y) evaluates the hidden function picked by function_id
// (1: x + y, 2: x * y, 3: x^2 + y, 4: x + y^2, 5: x^2 + y^2, 6: (x + y)^2, 7: x^3 + y^3, 8: x^2 * y,
// 9: x * y^2). The harness supplies the object (built from [function_id, z] by tools/js/structures.js);
// x and y outside 1..1000 throw.
export class CustomFunction {
  private fn: (x: number, y: number) => number;
  calls = 0;
  constructor(functionId: number) {
    const fns: Record<number, (x: number, y: number) => number> = {
      1: (x, y) => x + y,
      2: (x, y) => x * y,
      3: (x, y) => x * x + y,
      4: (x, y) => x + y * y,
      5: (x, y) => x * x + y * y,
      6: (x, y) => (x + y) * (x + y),
      7: (x, y) => x * x * x + y * y * y,
      8: (x, y) => x * x * y,
      9: (x, y) => x * y * y,
    };
    if (!fns[functionId]) throw new Error("CustomFunction: function_id must be in 1..9");
    this.fn = fns[functionId];
  }
  f(x: number, y: number): number {
    this.calls++;
    for (const [name, v] of [["x", x], ["y", y]] as [string, number][])
      if (!(Number.isInteger(v) && v >= 1 && v <= 1000))
        throw new Error("CustomFunction.f: " + name + " = " + v + " is outside 1..1000");
    return this.fn(x, y);
  }
}
