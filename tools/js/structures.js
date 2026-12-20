"use strict";
// Shared LeetCode data structures for the JavaScript solutions and the test runner.

function ListNode(val, next) {
  this.val = val === undefined ? 0 : val;
  this.next = next === undefined ? null : next;
}

function TreeNode(val, left, right) {
  this.val = val === undefined ? 0 : val;
  this.left = left === undefined ? null : left;
  this.right = right === undefined ? null : right;
}

// Binary tree node with a next pointer (LeetCode calls it Node in 116/117).
function TreeLinkNode(val, left, right, next) {
  this.val = val === undefined ? 0 : val;
  this.left = left === undefined ? null : left;
  this.right = right === undefined ? null : right;
  this.next = next === undefined ? null : next;
}

// List node with a random pointer (LeetCode calls it Node in 138).
function RandomListNode(val, next, random) {
  this.val = val === undefined ? 0 : val;
  this.next = next === undefined ? null : next;
  this.random = random === undefined ? null : random;
}

// Undirected graph node (LeetCode calls it Node in 133).
function GraphNode(val, neighbors) {
  this.val = val === undefined ? 0 : val;
  this.neighbors = neighbors === undefined ? [] : neighbors;
}

// Quad-tree node (LeetCode calls it Node in 427 and 558). val and isLeaf are booleans.
function QuadNode(val, isLeaf, topLeft, topRight, bottomLeft, bottomRight) {
  this.val = val === undefined ? false : val;
  this.isLeaf = isLeaf === undefined ? false : isLeaf;
  this.topLeft = topLeft === undefined ? null : topLeft;
  this.topRight = topRight === undefined ? null : topRight;
  this.bottomLeft = bottomLeft === undefined ? null : bottomLeft;
  this.bottomRight = bottomRight === undefined ? null : bottomRight;
}

// N-ary tree node (LeetCode calls it Node in 429, 559, 589, 590).
function NaryNode(val, children) {
  this.val = val === undefined ? null : val;
  this.children = children === undefined || children === null ? [] : children;
}

// Doubly linked list node with a child list (LeetCode calls it Node in 430).
function MultilevelNode(val, prev, next, child) {
  this.val = val === undefined ? 0 : val;
  this.prev = prev === undefined ? null : prev;
  this.next = next === undefined ? null : next;
  this.child = child === undefined ? null : child;
}

// LeetCode 690's Employee: id, importance and the ids of the direct subordinates.
function Employee(id, importance, subordinates) {
  this.id = id === undefined ? 0 : id;
  this.importance = importance === undefined ? 0 : importance;
  this.subordinates = subordinates === undefined || subordinates === null ? [] : subordinates;
}

// LeetCode 690's form [[id, importance, [subordinate ids]], ...] -> list of Employee.
function buildEmployees(rows) {
  return rows.map((row) => {
    if (!Array.isArray(row) || row.length !== 3 || !Array.isArray(row[2]))
      throw new Error("Employee[]: each item must be [id, importance, [subordinate ids]]");
    return new Employee(row[0], row[1], row[2].slice());
  });
}

// Employee (or anything shaped like it, e.g. the TypeScript class) -> [id, importance, [subordinate ids]].
function looksLikeEmployee(v) {
  return v && typeof v === "object" && "id" in v && "importance" in v && "subordinates" in v;
}
function employeeToArray(e) {
  return [e.id, e.importance, (e.subordinates || []).slice()];
}

const LIMIT = 1000000;

// LeetCode 284's iterator interface: next() and hasNext() over a list of integers.
class Iterator {
  constructor(nums) {
    this._nums = nums.slice();
    this._i = 0;
  }
  hasNext() {
    return this._i < this._nums.length;
  }
  next() {
    return this._nums[this._i++];
  }
}

// LeetCode's NestedInteger (341, 385): holds either one integer or a list of NestedIntegers.
// new NestedInteger() is an empty list, new NestedInteger(value) a single integer.
class NestedInteger {
  constructor(value) {
    this._int = value === undefined || value === null ? null : value;
    this._list = this._int === null ? [] : null;
  }
  isInteger() {
    return this._list === null;
  }
  // The integer it holds, or null if it holds a list.
  getInteger() {
    return this._list === null ? this._int : null;
  }
  setInteger(value) {
    this._int = value;
    this._list = null;
  }
  // Append elem; an integer holder becomes a list first (as on LeetCode).
  add(elem) {
    if (this._list === null) {
      this._int = null;
      this._list = [];
    }
    this._list.push(elem);
  }
  // The list it holds, or null if it holds an integer.
  getList() {
    return this._list;
  }
}

// Plain JSON (an int, or a list nesting ints and lists) -> NestedInteger.
function buildNested(value) {
  if (Array.isArray(value)) {
    const ni = new NestedInteger();
    for (const v of value) ni.add(buildNested(v));
    return ni;
  }
  return new NestedInteger(value);
}

// NestedInteger (or anything with isInteger/getInteger/getList, e.g. the TypeScript class) -> plain JSON.
function nestedToJson(ni, depth) {
  depth = depth || 0;
  if (ni === null || ni === undefined) return null;
  if (depth > 10000) throw new Error("NestedInteger nested too deep (cycle?)");
  if (ni.isInteger()) return ni.getInteger();
  return (ni.getList() || []).map((x) => nestedToJson(x, depth + 1));
}

function looksLikeNested(v) {
  return v !== null && typeof v === "object" && typeof v.isInteger === "function" &&
    typeof v.getList === "function" && typeof v.getInteger === "function";
}

function buildList(values) {
  const dummy = new ListNode();
  let cur = dummy;
  for (const v of values) {
    cur.next = new ListNode(v);
    cur = cur.next;
  }
  return dummy.next;
}

function listToArray(head) {
  const out = [];
  while (head) {
    out.push(head.val);
    head = head.next;
    if (out.length > 1000000) throw new Error("linked list too long (cycle?)");
  }
  return out;
}

function buildTree(values, Cls) {
  Cls = Cls || TreeNode;
  if (!values || values.length === 0 || values[0] === null) return null;
  const root = new Cls(values[0]);
  const queue = [root];
  let head = 0;
  let i = 1;
  while (head < queue.length && i < values.length) {
    const node = queue[head++];
    if (i < values.length && values[i] !== null) {
      node.left = new Cls(values[i]);
      queue.push(node.left);
    }
    i++;
    if (i < values.length && values[i] !== null) {
      node.right = new Cls(values[i]);
      queue.push(node.right);
    }
    i++;
  }
  return root;
}

function treeToArray(root) {
  const out = [];
  const queue = [root];
  let head = 0;
  while (head < queue.length) {
    const node = queue[head++];
    if (!node) {
      out.push(null);
      continue;
    }
    out.push(node.val);
    queue.push(node.left);
    queue.push(node.right);
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

// LeetCode's output form for 116/117: each level read through next pointers, then "#".
function linkTreeToArray(root) {
  const out = [];
  let level = root;
  let steps = 0;
  while (level) {
    let nxt = null;
    for (let cur = level; cur; cur = cur.next) {
      out.push(cur.val);
      if (!nxt) nxt = cur.left || cur.right || null;
      if (++steps > LIMIT) throw new Error("next pointers too long (cycle?)");
    }
    out.push("#");
    level = nxt;
  }
  return out;
}

// [[val, randomIndex or null], ...] -> head of a list with random pointers.
function buildRandomList(pairs) {
  const nodes = pairs.map(([v]) => new RandomListNode(v));
  pairs.forEach(([, r], i) => {
    if (i + 1 < nodes.length) nodes[i].next = nodes[i + 1];
    nodes[i].random = r === null || r === undefined ? null : nodes[r];
  });
  return nodes.length ? nodes[0] : null;
}

function randomListNodes(head) {
  const nodes = [];
  for (let c = head; c; c = c.next) {
    nodes.push(c);
    if (nodes.length > LIMIT) throw new Error("linked list too long (cycle?)");
  }
  return nodes;
}

function randomListToArray(head) {
  const nodes = randomListNodes(head);
  const index = new Map(nodes.map((n, i) => [n, i]));
  return nodes.map((n) => {
    if (!n.random) return [n.val, null];
    if (!index.has(n.random)) throw new Error("random pointer leaves the returned list");
    return [n.val, index.get(n.random)];
  });
}

// Adjacency list (node i+1 has neighbours adj[i]) -> node 1, or null for [].
function buildGraph(adj) {
  const nodes = adj.map((_, i) => new GraphNode(i + 1));
  adj.forEach((ns, i) => {
    nodes[i].neighbors = ns.map((v) => nodes[v - 1]);
  });
  return nodes.length ? nodes[0] : null;
}

function graphNodes(node) {
  if (!node) return [];
  const seen = new Set([node]);
  const order = [node];
  for (let h = 0; h < order.length; h++) {
    for (const nb of order[h].neighbors) {
      if (!seen.has(nb)) {
        seen.add(nb);
        order.push(nb);
      }
    }
    if (order.length > LIMIT) throw new Error("graph too large");
  }
  return order;
}

function graphToArray(node) {
  const nodes = graphNodes(node);
  const byVal = new Map();
  for (const n of nodes) {
    if (byVal.has(n.val)) throw new Error("two graph nodes have value " + n.val);
    byVal.set(n.val, n);
  }
  const out = [];
  for (let v = 1; v <= nodes.length; v++) {
    if (!byVal.has(v)) throw new Error("graph values are not 1..n");
    out.push(byVal.get(v).neighbors.map((nb) => nb.val));
  }
  return out;
}

// [values, pos] -> { head, nodes }: tail.next = nodes[pos] when pos >= 0.
function buildCycleList(spec) {
  const [values, pos] = spec;
  const nodes = values.map((v) => new ListNode(v));
  for (let i = 0; i + 1 < nodes.length; i++) nodes[i].next = nodes[i + 1];
  if (nodes.length && pos !== null && pos >= 0) nodes[nodes.length - 1].next = nodes[pos];
  return { head: nodes.length ? nodes[0] : null, nodes };
}

// Read a CycleList argument back as [values, pos] from the nodes built for it.
function cycleListToArray(nodes) {
  if (!nodes || !nodes.length) return [[], -1];
  const tailNext = nodes[nodes.length - 1].next;
  return [nodes.map((n) => n.val), nodes.indexOf(tailNext)];
}

// LeetCode 160's input [intersectVal, listA, listB, skipA, skipB] -> { headA, headB, shared }.
// listB's own first skipB nodes link to listA's node at skipA, so both lists share that tail by identity.
function buildIntersectLists(spec) {
  const [intersectVal, listA, listB, skipA, skipB] = spec;
  const nodesA = listA.map((v) => new ListNode(v));
  for (let i = 0; i + 1 < nodesA.length; i++) nodesA[i].next = nodesA[i + 1];
  const shared = skipA >= 0 && skipA < nodesA.length ? nodesA[skipA] : null;
  if (!shared) {
    if (intersectVal !== 0 || skipB !== listB.length)
      throw new Error("IntersectLists: no shared tail needs intersectVal 0 and skipB == len(listB)");
  } else if (
    JSON.stringify(listA.slice(skipA)) !== JSON.stringify(listB.slice(skipB)) ||
    listA[skipA] !== intersectVal
  ) {
    throw new Error("IntersectLists: listA[skipA:] and listB[skipB:] must be the same values, starting with intersectVal");
  }
  const ownB = listB.slice(0, skipB).map((v) => new ListNode(v));
  for (let i = 0; i + 1 < ownB.length; i++) ownB[i].next = ownB[i + 1];
  let headB = shared;
  if (ownB.length) {
    ownB[ownB.length - 1].next = shared;
    headB = ownB[0];
  }
  return { headA: nodesA.length ? nodesA[0] : null, headB, shared };
}

// Every node of a tree, in level order.
function treeNodes(root) {
  const order = root ? [root] : [];
  for (let h = 0; h < order.length; h++) {
    const n = order[h];
    if (n.left) order.push(n.left);
    if (n.right) order.push(n.right);
    if (order.length > LIMIT) throw new Error("tree too large (cycle?)");
  }
  return order;
}

// TreeNodeRef: the first node (level order) of the tree whose value is value; null stays null.
function findTreeNode(root, value) {
  if (value === null || value === undefined) return null;
  const node = treeNodes(root).find((n) => n.val === value);
  if (!node) throw new Error("TreeNodeRef: no node with value " + value + " in the tree argument");
  return node;
}

// LeetCode 1379's input [tree, target] -> { original, cloned, node, want, k }: two separate trees built
// from the same level-order array; node is the first node (level order) of original whose value is
// target, at level-order position k, and want is cloned's node at that same position.
function buildClonedTree(spec) {
  if (!Array.isArray(spec) || spec.length !== 2 || !Array.isArray(spec[0]))
    throw new Error("ClonedTree: input must be [tree, target]");
  const [values, target] = spec;
  if (target === null || target === undefined)
    throw new Error("ClonedTree: target must be the value of a node of the tree");
  const original = buildTree(values);
  const cloned = buildTree(values);
  const k = treeNodes(original).findIndex((n) => n.val === target);
  if (k < 0) throw new Error("ClonedTree: no node with value " + target + " in the tree");
  return { original, cloned, node: treeNodes(original)[k], want: treeNodes(cloned)[k], k };
}

// LeetCode 237's input [values, nodeValue] -> { head, node }: node is the first node holding nodeValue.
function buildListAndNode(spec) {
  const [values, nodeValue] = spec;
  const head = buildList(values);
  let cur = head;
  while (cur && cur.val !== nodeValue) cur = cur.next;
  if (!cur) throw new Error("ListAndNode: no node with value " + nodeValue + " in the list");
  return { head, node: cur };
}

// LeetCode 278's input [n, bad] -> { n, bad }, with 1 <= bad <= n.
function checkBadVersion(spec) {
  const [n, bad] = spec;
  if (!(bad >= 1 && bad <= n)) throw new Error("BadVersion: bad must be in 1..n");
  return { n, bad };
}

// Most API calls a binary search over 1..n may make in an interactive problem (278, 374):
// generous, twice the bits of n plus 2.
function interactiveCallLimit(n) {
  return 2 * n.toString(2).length + 2;
}
const badVersionCallLimit = interactiveCallLimit;

// LeetCode 374's input [n, pick] -> { n, pick }, with 1 <= pick <= n.
function checkGuessGame(spec) {
  const [n, pick] = spec;
  if (!(pick >= 1 && pick <= n)) throw new Error("GuessGame: pick must be in 1..n");
  return { n, pick };
}

// LeetCode's quad-tree form -> root: level order of [isLeaf, val] pairs (1/0), null for no node.
// Every node, leaf or not, is followed in the queue by its four children, so a leaf takes four nulls.
function buildQuad(values) {
  if (!values || values.length === 0 || values[0] === null) return null;
  const make = (p) => new QuadNode(!!p[1], !!p[0]);
  const root = make(values[0]);
  const queue = [root];
  let head = 0;
  let i = 1;
  while (head < queue.length && i < values.length) {
    const node = queue[head++];
    const kids = [];
    for (let k = 0; k < 4; k++, i++) {
      const v = i < values.length ? values[i] : null;
      const kid = v === null ? null : make(v);
      kids.push(kid);
      if (kid) queue.push(kid);
    }
    [node.topLeft, node.topRight, node.bottomLeft, node.bottomRight] = kids;
  }
  return root;
}

// Quad tree -> LeetCode's form [[isLeaf, val], ...], null for a missing child, trailing nulls removed.
// An internal node's val may be anything on LeetCode, so it always reads back as [0, 1].
function quadToArray(root) {
  const out = [];
  const queue = [root];
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head];
    if (!node) {
      out.push(null);
      continue;
    }
    out.push(node.isLeaf ? [1, node.val ? 1 : 0] : [0, 1]);
    queue.push(node.topLeft || null, node.topRight || null, node.bottomLeft || null, node.bottomRight || null);
    if (queue.length > LIMIT) throw new Error("quad tree too large (cycle?)");
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

// LeetCode's N-ary tree form -> root: the root value, null, then each node's children (level order)
// followed by a null, e.g. [1, null, 3, 2, 4, null, 5, 6].
function buildNary(values) {
  if (!values || values.length === 0 || values[0] === null) return null;
  const root = new NaryNode(values[0]);
  const queue = [root];
  let head = 0;
  let i = 2; // skip the root and the null after it
  while (i < values.length) {
    if (head >= queue.length) throw new Error("NaryNode: more child groups than nodes");
    const node = queue[head++];
    for (; i < values.length && values[i] !== null; i++) {
      const child = new NaryNode(values[i]);
      node.children.push(child);
      queue.push(child);
    }
    i++; // the null that ends this node's group
  }
  return root;
}

// N-ary tree -> LeetCode's form (see buildNary), trailing nulls removed; null -> [].
function naryToArray(root) {
  if (!root) return [];
  const out = [root.val, null];
  const queue = [root];
  for (let head = 0; head < queue.length; head++) {
    for (const child of queue[head].children || []) {
      out.push(child.val);
      queue.push(child);
    }
    out.push(null);
    if (queue.length > LIMIT) throw new Error("N-ary tree too large (cycle?)");
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

// LeetCode 430's form -> head. The first level's values end with a null; each later level starts with
// k nulls (its parent is node k of the level read just before), then its values and a null.
function buildMultilevel(values) {
  let i = 0;
  const readLevel = () => {
    const nodes = [];
    for (; i < values.length && values[i] !== null; i++) {
      const node = new MultilevelNode(values[i]);
      if (nodes.length) {
        nodes[nodes.length - 1].next = node;
        node.prev = nodes[nodes.length - 1];
      }
      nodes.push(node);
    }
    i++; // skip the null that ends the level
    return nodes;
  };
  let level = readLevel();
  const head = level.length ? level[0] : null;
  while (i < values.length) {
    let k = 0;
    for (; i < values.length && values[i] === null; i++) k++;
    if (i >= values.length) break;
    if (k >= level.length) throw new Error("MultilevelNode: a child level hangs off node " + k + " of a level of " + level.length + " nodes");
    const parent = level[k];
    level = readLevel();
    parent.child = level[0];
  }
  return head;
}

// A flat multilevel list (LeetCode 430's result) -> its values through next. Every node's prev must be the
// node before it (null for the head) and every child must be null.
function multilevelToArray(head) {
  const out = [];
  let prev = null;
  for (let node = head; node; prev = node, node = node.next) {
    if ((node.prev || null) !== prev)
      throw new Error("prev pointer of node " + out.length + " (value " + node.val + ") is not the node before it");
    if (node.child) throw new Error("child pointer of node " + out.length + " (value " + node.val + ") is not null");
    out.push(node.val);
    if (out.length > LIMIT) throw new Error("linked list too long (cycle?)");
  }
  return out;
}

// Most rand7 calls n rand10 calls may make (LeetCode 470): generous, 100 per call plus 100.
function rand7CallLimit(n) {
  return 100 * n + 100;
}

const MASTER_FOUND = "You guessed the secret word correctly.";
const MASTER_NOT_FOUND = "Either you took too many guesses, or you did not find the secret word.";

// LeetCode 843's Master: guess(word) returns how many positions of word hold the same letter as the
// secret, or -1 for a word that is not in the list (that call still counts). The harness builds it
// from the input [words, secret, allowedGuesses]; a call past allowedGuesses throws at once.
class Master {
  constructor(words, secret, allowedGuesses) {
    if (!Array.isArray(words) || !words.every((w) => typeof w === "string"))
      throw new Error("Master: words must be a list of strings");
    if (new Set(words).size !== words.length) throw new Error("Master: words must be distinct");
    if (!words.includes(secret)) throw new Error("Master: secret must be one of the words");
    if (words.some((w) => w.length !== secret.length))
      throw new Error("Master: every word must have the secret's length");
    if (!(Number.isInteger(allowedGuesses) && allowedGuesses >= 1))
      throw new Error("Master: allowedGuesses must be a positive integer");
    this._words = new Set(words);
    this._secret = secret;
    this.allowed = allowedGuesses;
    this.calls = 0;
    this.found = false;
  }
  guess(word) {
    // stop at once instead of letting a long search run
    if (++this.calls > this.allowed)
      throw new Error("master.guess called more than " + this.allowed + " times (allowedGuesses)");
    if (!this._words.has(word)) return -1;
    if (word === this._secret) this.found = true;
    let m = 0;
    for (let i = 0; i < word.length; i++) if (word[i] === this._secret[i]) m++;
    return m;
  }
  // LeetCode's judge message: found when the secret was guessed within allowedGuesses.
  verdict() {
    return this.found ? MASTER_FOUND : MASTER_NOT_FOUND;
  }
}

const MOUNTAIN_GET_LIMIT = 100;

// Throws unless arr is a mountain array (LeetCode 852 / 1095): at least 3 integers, strictly rising
// to a peak that is not at either end, then strictly falling.
function checkMountain(arr) {
  if (!Array.isArray(arr) || arr.length < 3 || !arr.every((x) => Number.isInteger(x)))
    throw new Error("MountainArray: arr must be a list of at least 3 integers");
  let i = 0;
  while (i + 1 < arr.length && arr[i] < arr[i + 1]) i++;
  const peak = i;
  while (i + 1 < arr.length && arr[i] > arr[i + 1]) i++;
  if (peak === 0 || peak === arr.length - 1 || i !== arr.length - 1)
    throw new Error("MountainArray: arr must rise strictly to a peak inside it, then fall strictly");
}

// LeetCode 1095's MountainArray: get(index) returns the element at index, length() the number of
// elements. get calls are counted; the call past the limit (LeetCode's 100) throws at once, and so
// does an index outside the array. length() is free.
class MountainArray {
  constructor(arr, limit = MOUNTAIN_GET_LIMIT) {
    checkMountain(arr);
    this._arr = arr.slice();
    this.limit = limit;
    this.calls = 0;
  }
  get(index) {
    // stop at once instead of letting a linear scan run
    if (++this.calls > this.limit) throw new Error("MountainArray.get called more than " + this.limit + " times");
    if (!(Number.isInteger(index) && index >= 0 && index < this._arr.length))
      throw new Error("MountainArray.get(" + index + "): index outside 0.." + (this._arr.length - 1));
    return this._arr[index];
  }
  length() {
    return this._arr.length;
  }
}

// LeetCode 1237's hidden functions by function_id: each one strictly increases in x and in y.
const CUSTOM_FUNCTIONS = {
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
const CUSTOM_FUNCTION_MAX = 1000; // LeetCode: the answers have 1 <= x, y <= 1000

// [function_id, z] of LeetCode 1237: function_id in 1..9 and z a positive integer, else throws.
function checkCustomFunction(value) {
  if (!(Array.isArray(value) && value.length === 2 && value.every((v) => Number.isInteger(v))))
    throw new Error("CustomFunction: input must be [function_id, z]");
  const [functionId, z] = value;
  if (!CUSTOM_FUNCTIONS[functionId]) throw new Error("CustomFunction: function_id must be in 1..9");
  if (z < 1) throw new Error("CustomFunction: z must be a positive integer");
  return { functionId, z };
}

// LeetCode 1237's CustomFunction: f(x, y) evaluates the hidden function picked by function_id.
// x and y must be integers in 1..1000 (LeetCode's range), else f throws.
class CustomFunction {
  constructor(functionId) {
    this._f = CUSTOM_FUNCTIONS[functionId];
    this.calls = 0;
  }
  f(x, y) {
    this.calls++;
    for (const [name, v] of [["x", x], ["y", y]])
      if (!(Number.isInteger(v) && v >= 1 && v <= CUSTOM_FUNCTION_MAX))
        throw new Error("CustomFunction.f: " + name + " = " + v + " is outside 1.." + CUSTOM_FUNCTION_MAX);
    return this._f(x, y);
  }
}

module.exports = {
  CustomFunction,
  checkCustomFunction,
  MountainArray,
  checkMountain,
  Master,
  Employee,
  buildEmployees,
  looksLikeEmployee,
  employeeToArray,
  QuadNode,
  NaryNode,
  MultilevelNode,
  buildQuad,
  quadToArray,
  buildNary,
  naryToArray,
  buildMultilevel,
  multilevelToArray,
  rand7CallLimit,
  Iterator,
  NestedInteger,
  buildNested,
  nestedToJson,
  looksLikeNested,
  interactiveCallLimit,
  checkGuessGame,
  treeNodes,
  findTreeNode,
  buildListAndNode,
  buildClonedTree,
  checkBadVersion,
  badVersionCallLimit,
  buildIntersectLists,
  ListNode,
  TreeNode,
  TreeLinkNode,
  RandomListNode,
  GraphNode,
  buildList,
  listToArray,
  buildTree,
  treeToArray,
  linkTreeToArray,
  buildRandomList,
  randomListNodes,
  randomListToArray,
  buildGraph,
  graphNodes,
  graphToArray,
  buildCycleList,
  cycleListToArray,
};
