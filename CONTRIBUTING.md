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
  - With `inplace`, a typed argument is read back with its type after the call (a `CycleList` reads back as `[values, pos]`).
- `judge.mode`: `exact` (default), `float`, `unordered`, `unordered_nested`,
  `inplace` (compare argument `arg` after the call, for void functions),
  `k_prefix` (function returns k and leaves the answer in the first k items of argument `arg`; add `"sorted": true` when order does not matter).
- Design problems: `{"design": true, "cases": [{"ops": ["LRUCache", "put", "get"], "args": [[2], [1, 1], [1]], "output": [null, null, 1]}]}`.
  - Constructor and method arguments and return values can use the structure types above:
    `"types": {"ctor": ["TreeNode"], "methods": {"name": {"args": [type, ...], "return": type}}}`.
    Every key is optional; untyped values stay plain JSON as before. Example (173 BST Iterator):
    `{"design": true, "types": {"ctor": ["TreeNode"]}, "cases": [{"ops": ["BSTIterator", "next"], "args": [[[2, 1, 3]], []], "output": [null, 1]}]}`.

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
