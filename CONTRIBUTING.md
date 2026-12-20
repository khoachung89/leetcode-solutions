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
- `types` is only needed for `ListNode`, `TreeNode`, `ListNode[]` and `TreeNode[]` arguments or returns (written in LeetCode's array form).
- `judge.mode`: `exact` (default), `float`, `unordered`, `unordered_nested`,
  `inplace` (compare argument `arg` after the call, for void functions),
  `k_prefix` (function returns k and leaves the answer in the first k items of argument `arg`; add `"sorted": true` when order does not matter).
- Design problems: `{"design": true, "cases": [{"ops": ["LRUCache", "put", "get"], "args": [[2], [1, 1], [1]], "output": [null, null, 1]}]}`.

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
