# Conventions

## Folder layout

```
easy/0001-two-sum/          <difficulty>/<4-digit number>-<leetcode slug>/
  solution.py               class Solution with the LeetCode method name (camelCase)
  solution.js               plain function, exported with module.exports = { fnName }
  solution.ts               exported function: export function fnName(...)
  Solution.cs               public class Solution with the PascalCase method name
  solution.md               write-up (template below)
  tests.json                test cases shared by all four languages
  meta.json                 id, title, slug, difficulty, tags, technique
tools/                      test runner, shared data structures, README generator
data/problems.json          problem catalogue taken from LeetCode's problem list
```

The difficulty folder and the tags come from `data/problems.json`.

## Shared data structures

`ListNode` and `TreeNode` match LeetCode's definitions and live in `tools/`:

- Python: `from structures import ListNode, TreeNode` (the runner puts `tools/` on the path)
- JavaScript: `const { ListNode, TreeNode } = require("../../tools/js/structures");`
- TypeScript: `import { ListNode, TreeNode } from "../../tools/ts/structures";`
- C#: nothing to import; the classes are in the global namespace (`tools/cs/Structures.cs`)

LeetCode calls several different classes `Node`. Here each one has its own name, available
the same way in all four languages (say in the problem's solution.md that LeetCode calls it `Node`):

| Class | Fields | LeetCode problems |
| --- | --- | --- |
| `TreeLinkNode` | `val`, `left`, `right`, `next` | 116, 117 |
| `RandomListNode` | `val`, `next`, `random` | 138 |
| `GraphNode` | `val`, `neighbors` (a list; `IList<GraphNode>` in C#) | 133 |

`NestedInteger` (LeetCode 341, 385) is LeetCode's own interface, available the same way:
`NestedInteger()` is an empty list, `NestedInteger(value)` one integer; methods `isInteger()`, `getInteger()`
(null/None for a list; 0 in C#), `getList()` (null/None for an integer; `[]` in TypeScript), `setInteger(value)`,
`add(elem)`; in C# `IsInteger`, `GetInteger`, `GetList` (`IList<NestedInteger>`), `SetInteger`, `Add`.

Constructors: `TreeLinkNode(val, left, right, next)`, `RandomListNode(val, next, random)`
(C#: `RandomListNode(val)`), `GraphNode(val, neighbors)`; every argument after `val` is optional.

C# files are compiled with implicit usings (System, System.Linq, System.Collections.Generic, ...).
Do not declare a namespace in `Solution.cs`; the runner wraps each file in its own namespace.
Put any extra `using` lines at the top of the file.

Design problems (for example LRU Cache) use a class named like the LeetCode class instead of
`Solution`. Export it from JS/TS (`module.exports = { LRUCache }` / `export class LRUCache`).

## tests.json

```json
{
  "function": "twoSum",
  "types": {"args": ["ListNode", null], "return": "ListNode"},
  "judge": {"mode": "unordered"},
  "cases": [
    {"input": [[2, 7, 11, 15], 9], "output": [0, 1]},
    {"input": ["babad"], "accept": ["bab", "aba"]}
  ]
}
```

- `input` is the argument list. `output` is the expected answer; use `accept` instead when several answers are valid.
- `types` is only needed for the structure types below; everything else is plain JSON. `args` lists one type (or `null`) per argument, `return` the type of the result.
  - `ListNode`, `TreeNode`, `ListNode[]`, `TreeNode[]`: LeetCode's array forms (`[1,2,3]`, level order `[1,null,2]`).
  - `TreeLinkNode`: input is a level-order array like `TreeNode`. Output is LeetCode's form that reads each level
    through `next` pointers and ends every level with `"#"`, e.g. `[1,"#",2,3,"#",4,5,7,"#"]`; an empty tree is `[]`.
  - `RandomListNode`: input and output are `[[val, randomIndex or null], ...]`.
  - `GraphNode`: input and output are an adjacency list in which node `i + 1` has the neighbours `adj[i]`
    (values `1..n`); `[]` means null. The output lists the nodes reachable from the returned node.
  - For a `RandomListNode` or `GraphNode` **return**, the result must be a deep copy: the case fails if any node of the
    returned structure is one of the nodes the harness built for the arguments of that call.
  - `CycleList` (argument only): `[values, pos]`. The harness builds a `ListNode` list from `values` and links its tail
    to the node at index `pos`; `-1` means no cycle. The solution receives a plain `ListNode`.
  - `ListNodeIndex` (return only, for a function that returns a `ListNode` of a `CycleList` argument): the result is
    the **index** of the returned node in that list, compared by identity (so duplicate values are safe); null is `-1`,
    and a node that is not in the list fails the case.
  - `IntersectLists` (whole input, for LeetCode 160): set `"types": {"input": "IntersectLists"}` (instead of `args`) and
    write `input` in LeetCode's form `[intersectVal, listA, listB, skipA, skipB]`. The harness builds listA, then gives
    listB its own first `skipB` nodes followed by listA's node at index `skipA`, so the two lists share that tail **by
    identity**, and calls the function with the two heads. With no shared tail use `skipA = len(listA)`,
    `skipB = len(listB)` and `intersectVal = 0`. An input whose tails do not match (`listA[skipA:]` must equal
    `listB[skipB:]` and start with `intersectVal`) fails the case with an error that says so.
  - `IntersectNode` (return only, with an `IntersectLists` input): the result is the returned node's **value**, or null.
    A returned node that is not the shared node itself (for example a new node with the same value) fails the case.
  - `TreeNodeRef` (for LeetCode 235/236, where `p` and `q` are nodes of the tree): as an argument, the input is a node
    **value**; after the other arguments are built, the harness passes the first node (level order) with that value in the
    first `TreeNode` argument of the call (in a design case, of the case), or null for null. A value not in the tree
    fails the case. As a return type, the result is the returned node's value (null stays null), and a node that is not
    a node of that tree by identity (for example a new node with the same value) fails the case. Example:
    `"types": {"args": ["TreeNode", "TreeNodeRef", "TreeNodeRef"], "return": "TreeNodeRef"}`,
    `{"input": [[6, 2, 8], 2, 8], "output": 6}`.
  - `ListAndNode` (whole input, for LeetCode 237): `"types": {"input": "ListAndNode"}` with `input` written as
    `[values, nodeValue]`. The harness builds the list and calls the function with **only** the first node holding
    `nodeValue`. With `"judge": {"mode": "inplace", "arg": 0}`, argument 0 reads back as the whole list from the original
    head, so `output` is the full list after the call.
  - `BadVersion` (whole input, for LeetCode 278): `"types": {"input": "BadVersion"}` with `input` written as `[n, bad]`
    (`1 <= bad <= n`). The function gets `n`, and the harness supplies `isBadVersion(v)` (true when `v >= bad`) the way
    LeetCode does: a global of the solution's module in Python (`solution.py` calls `isBadVersion` without defining it);
    in JS/TS the exported factory `solution(isBadVersion)` that returns the search function (if the module exports no
    `solution`, the exported `function` is called with a global `isBadVersion`); in C# `Solution` derives from the base
    class `VersionControl` (in `tools/cs/Structures.cs`) and calls `IsBadVersion`. A case fails if `isBadVersion` is
    called more than `2 * bits(n) + 2` times (a binary search needs at most `bits(n)`); the call over the limit
    throws at once, so a linear scan fails fast.
  - `GuessGame` (whole input, for LeetCode 374): `"types": {"input": "GuessGame"}` with `input` written as `[n, pick]`
    (`1 <= pick <= n`). The function gets `n`, and the harness supplies `guess(num)` (`-1` if `num > pick`, `1` if
    `num < pick`, `0` if equal) the way LeetCode does: a global of the solution's module in Python; a global in JS/TS
    (TypeScript declares it with `declare function guess(num: number): number;`; a module that exports a factory
    `solution(guess)` gets it passed instead); in C# `Solution` derives from the base class `GuessGame`
    (`tools/cs/Structures.cs`) and calls `guess` (LeetCode's spelling; `Guess` also works). Same call limit as `BadVersion`.
  - `NestedInteger` (argument or return): plain nested JSON, an int or a list of ints and lists (`[1, [4, [6]]]`),
    built as / read back from LeetCode's `NestedInteger` (see Shared data structures). `NestedInteger[]` (argument):
    a JSON list whose items are each built as a `NestedInteger` (C#: `IList<NestedInteger>`), as in 341's constructor.
  - `Iterator` (argument, for LeetCode 284): the input array is wrapped in LeetCode's iterator. Python/JS/TS get an
    `Iterator` with `hasNext()` and `next()` from `tools/` (`from structures import Iterator`,
    `import { Iterator } from "../../tools/ts/structures"`); C# gets an `IEnumerator<int>` that, as on LeetCode, already
    points at the first element (`MoveNext()` was called once, so read `Current` first).
  - `Ignored` (return only): the value is not checked and reads back as null; use `null` in `output`.
  - With `inplace`, a typed argument is read back with its type after the call (a `CycleList` reads back as `[values, pos]`).
- `judge.mode`: `exact` (default), `float`, `unordered`, `unordered_nested`,
  `inplace` (compare argument `arg` after the call, for void functions),
  `k_prefix` (function returns k and leaves the answer in the first k items of argument `arg`; add `"sorted": true` when order does not matter).
- Design problems: `{"design": true, "cases": [{"ops": ["LRUCache", "put", "get"], "args": [[2], [1, 1], [1]], "output": [null, null, 1]}]}`.
  - Constructor and method arguments and return values can use the structure types above:
    `"types": {"ctor": ["TreeNode"], "methods": {"name": {"args": [type, ...], "return": type}}}`.
    Every key is optional; untyped values stay plain JSON as before. Example (173 BST Iterator):
    `{"design": true, "types": {"ctor": ["TreeNode"]}, "cases": [{"ops": ["BSTIterator", "next"], "args": [[[2, 1, 3]], []], "output": [null, 1]}]}`.
  - A method argument written as `{"$ret": i}` is replaced by the raw value that op `i` of the same case returned
    (before any type conversion). A later op equal to the class name (`ops[0]`) builds a fresh object, and the ops after
    it call the new one. Together they express round trips such as LeetCode 297, where one codec serializes and a new one
    deserializes: `"ops": ["Codec", "serialize", "Codec", "deserialize"], "args": [[], [[1, 2]], [], [{"$ret": 1}]],
    "output": [null, null, null, [1, 2]]` with `"methods": {"serialize": {"args": ["TreeNode"], "return": "Ignored"},
    "deserialize": {"return": "TreeNode"}}`.
  - JS/TS: when a design problem's LeetCode form is plain functions rather than a class (297's `serialize` and
    `deserialize`), export the functions; if the class is not exported but every method op is an exported function,
    the ops call those functions.
  - `"$drain"` op (iterators, LeetCode 341): with args `[]` the harness calls `hasNext()` / `next()` until `hasNext()`
    is false, as LeetCode's driver does, and the op's output is the list of `next()` values. Optional args
    `[hasNextName, nextName]` name other methods. Example:
    `{"ops": ["NestedIterator", "$drain"], "args": [[[[1, 1], 2]], []], "output": [null, [1, 1, 2]]}`.
  - `"$sample"` op (randomized problems): args `[method, count, ...methodArgs]` call the method `count` times
    (at most 10^6) on the current object; the op's output is a histogram `[[value, times], ...]`, judged with a
    distribution check below. Example: `["pick", 30000, 3]` calls `pick(3)` 30000 times.

### Randomized problems: checks instead of exact values

Any expected value (anywhere in `output` or `accept`, design or not) may be a check object instead of a plain value:

| Check | Accepts |
| --- | --- |
| `{"$oneOf": [v, ...]}` | a result equal to one of the values (one `getRandom` call) |
| `{"$permutationOf": [v, ...]}` | a list with exactly these items in any order (one `shuffle` call) |
| `{"$uniformOver": [v, ...]}` | a `$sample` histogram where every listed value is equally likely and nothing else appears |
| `{"$distribution": [[v, w], ...]}` | a `$sample` histogram where `v` has probability `w / sum(w)` |
| `{"$uniformPermutations": [v, ...]}` | a `$sample` histogram of lists where every ordering of the items' positions is equally likely (at most 8 items; with repeated values, orderings that look the same are merged) |

A distribution check fails if a value outside the support appears or if any value's count is more than
`sigmas` standard deviations (default 7, override with `"sigmas": k` in the same object) away from `n * p`.
Pick `count` so that `n * p` is in the thousands: then a correct solution fails with probability about 1e-11 per
value, so tests are deterministic in practice, while common biased solutions (the naive shuffle that swaps with any
position, `getRandom` skipping the last element, uniform over distinct values when duplicates must weigh more)
are dozens of deviations off. Example (380):
`{"ops": ["RandomizedSet", "insert", "insert", "getRandom", "$sample"], "args": [[], [1], [2], [], ["getRandom", 20000]],
"output": [null, true, true, {"$oneOf": [1, 2]}, {"$uniformOver": [1, 2]}]}`.

Each problem has the LeetCode sample cases (rewritten as data) plus edge cases of our own:
empty or single-element inputs, duplicates, negatives, limits of the constraints, and so on.

## solution.md template

```markdown
# 1. Two Sum

**Difficulty:** Easy · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/two-sum/)

## What is asked
One or two sentences in our own words. Do not copy LeetCode's statement or examples.

## Idea
The key insight.

## Steps
1. ...

## Complexity
- **Time:** O(...)
- **Space:** O(...)
```

## Checks

```bash
python3 tools/run_tests.py <folders>   # must pass in all four languages
python3 tools/gen_readme.py            # rebuild README.md and the difficulty indexes
```
