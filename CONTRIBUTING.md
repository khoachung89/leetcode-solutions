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
  animation.html            optional: one self-contained page that plays the problem and its solution
                            (in Vietnamese and English). The README index and the book mark the problem with ▶, and
                            tools/build_book.py copies the page to book/html/anim/ with a link back to the
                            book, so keep its line <a id="back" href="solution.md">← Lời giải viết</a>.
                            The pages are built, not edited: change tools/anim/NNNN.js
                            (or shell.html, shared by all) and run node tools/build_anim.js NNNN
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
| `QuadNode` | `val`, `isLeaf` (booleans), `topLeft`, `topRight`, `bottomLeft`, `bottomRight` | 427, 558 |
| `NaryNode` | `val`, `children` (a list; `IList<NaryNode>` in C#; empty for a leaf) | 429, 559, 589, 590 |
| `MultilevelNode` | `val`, `prev`, `next`, `child` | 430 |

`NestedInteger` (LeetCode 341, 385) is LeetCode's own interface, available the same way:
`NestedInteger()` is an empty list, `NestedInteger(value)` one integer; methods `isInteger()`, `getInteger()`
(null/None for a list; 0 in C#), `getList()` (null/None for an integer; `[]` in TypeScript), `setInteger(value)`,
`add(elem)`; in C# `IsInteger`, `GetInteger`, `GetList` (`IList<NestedInteger>`), `SetInteger`, `Add`.

`Employee` (LeetCode 690) keeps LeetCode's own name and fields, available the same way: `id`, `importance`,
`subordinates` (a list of ids; `IList<int>` in C#); constructor `Employee(id, importance, subordinates)`.

Constructors: `TreeLinkNode(val, left, right, next)`, `RandomListNode(val, next, random)`
(C#: `RandomListNode(val)`), `GraphNode(val, neighbors)`, `NaryNode(val, children)`,
`MultilevelNode(val, prev, next, child)`, `QuadNode(val, isLeaf, topLeft, topRight, bottomLeft, bottomRight)`;
every argument after `val` is optional (for `QuadNode` every argument is: `QuadNode(true, true)` is a leaf of ones).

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
  - `ClonedTree` (whole input, for LeetCode 1379): `"types": {"input": "ClonedTree", "return": "ClonedNode"}` with
    `input` written in LeetCode's form `[tree, target]`. The harness builds **two separate trees** from the same
    level-order array and calls the function with `(original, cloned, node)`, where `node` is the first node (level
    order) of `original` whose value is `target`. A `target` that is null or not in the tree fails the case.
  - `ClonedNode` (return only, with a `ClonedTree` input): the result is the returned node's **value**, or null. It must
    be the cloned tree's node at `node`'s level-order position, by identity; otherwise the case fails and says whether
    the node belongs to the original tree, is another node of the clone (for example the first clone node with the
    same value when values repeat), or belongs to neither. Example: `{"input": [[7, 4, 3, null, null, 6, 19], 3],
    "output": 3}`.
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
  - `QuadNode` (argument or return, LeetCode 427/558): LeetCode's level order of `[isLeaf, val]` pairs (1/0), `null`
    for a missing child. Every node, a leaf too, is followed in the queue by its four children (topLeft, topRight,
    bottomLeft, bottomRight), so a leaf takes four nulls; trailing nulls are dropped, e.g.
    `[[0,1],[1,0],[1,1],[1,1],[1,0]]`. LeetCode lets an internal node's `val` be anything, so it always reads back as
    `[0, 1]`: write internal nodes that way in `output`.
  - `NaryNode` (argument or return, LeetCode 429 and other N-ary tree problems): LeetCode's form, the root value,
    `null`, then each node's children in level order with every group ended by `null`: `[1,null,3,2,4,null,5,6]`;
    `[]` is null.
  - `MultilevelNode` (LeetCode 430): as an argument, LeetCode's form: the first level's values and a `null`; then for
    each child level `k` nulls (the level hangs off node `k` of the level read just before it), its values and a
    `null`; trailing nulls dropped, e.g. `[1,2,3,4,5,6,null,null,null,7,8,9,10,null,null,11,12]`. `prev` links the
    nodes of each level (a level's first node has `prev` null). As a return value the list must be flat: it reads back
    as its values through `next`, and the case fails if a node's `prev` is not the node before it (null for the head)
    or any `child` is not null.
  - `Employee[]` (argument, for LeetCode 690): `[[id, importance, [subordinate ids]], ...]`, built as a list of
    `Employee` (C#: `IList<Employee>`). A returned or read-back `Employee` reads as `[id, importance, [subordinate ids]]`.
    Example: `"types": {"args": ["Employee[]", null]}`, `{"input": [[[1, 5, [2]], [2, 3, []]], 1], "output": 8}`.
  - `Rand7` (whole input, for LeetCode 470): `"types": {"input": "Rand7"}` with `input` written as `[n]` (LeetCode's
    number of calls). The harness makes one `Solution` object (or takes the exported function) and calls the function
    `n` times (at most 10^6), supplying `rand7()` (uniform 1..7) the way LeetCode does: a global of the solution's
    module in Python and JS/TS (TypeScript declares it with `declare function rand7(): number;`; a module that exports
    a factory `solution(rand7)` gets it passed instead); in C# `Solution` derives from the base class `SolBase`
    (`tools/cs/Structures.cs`) and calls `Rand7()` (`rand7()` also works). The result is a histogram
    `[[value, times], ...]` like a `$sample` op, judged with `{"$uniformOver": [1, ..., 10]}`. A case fails if `rand7`
    is called fewer than `n` times in all (the answer must come from `rand7`), or more than `100 * n + 100` times
    (the call over the limit throws at once, so an endless loop fails fast).
  - `Master` (whole input, for LeetCode 843): `"types": {"input": "Master"}` with `input` written as
    `[words, secret, allowedGuesses]`. The function is called with `(words, master)`, where `master` is LeetCode's
    `Master` (provided in `tools/` in every language; in TypeScript `import { Master } from "../../tools/ts/structures"`
    for the type; in C# the class `Master` with `Guess`, alias `guess`): `guess(word)` returns how many positions of
    `word` hold the secret's letter, or `-1` for a word not in `words` (that call still counts). The function returns
    nothing; the result is LeetCode's verdict, so write `"output": "You guessed the secret word correctly."`. If the
    secret was never guessed the result is `"Either you took too many guesses, or you did not find the secret word."`,
    and a call past `allowedGuesses` throws at once, so the case fails fast. An input whose secret is not in `words`,
    whose words repeat or differ in length, or whose `allowedGuesses` is below 1 fails the case.
  - `MountainArray` (whole input, for LeetCode 1095): `"types": {"input": "MountainArray"}` with `input` written as
    `[target, arr]`. The function is called with `(target, mountainArr)`, where `mountainArr` is LeetCode's
    `MountainArray` over `arr` (provided in `tools/` in every language; in TypeScript
    `import { MountainArray } from "../../tools/ts/structures"` for the type; in C# the class `MountainArray` with
    `Get` and `Length`, aliases `get` and `length`): `get(index)` returns `arr[index]` and `length()` its length.
    The result is the function's return value, judged as usual. `get` calls are counted: the 101st call (LeetCode's
    limit is 100) throws at once, so a linear scan fails fast, and so does an index outside `arr`; `length()` is free.
    An `arr` that is not a mountain (at least 3 integers, strictly rising to a peak inside it, then strictly falling)
    fails the case.
  - `CustomFunction` (whole input, for LeetCode 1237): `"types": {"input": "CustomFunction"}` with `input` written as
    `[function_id, z]`, LeetCode's own test form. The function is called with `(customfunction, z)`, where
    `customfunction` is LeetCode's `CustomFunction` (provided in `tools/` in every language; in TypeScript
    `import { CustomFunction } from "../../tools/ts/structures"` for the type; in C# the class `CustomFunction` with
    `f`, alias `F`): `f(x, y)` evaluates LeetCode's hidden function number `function_id`: 1 `x + y`, 2 `x * y`,
    3 `x^2 + y`, 4 `x + y^2`, 5 `x^2 + y^2`, 6 `(x + y)^2`, 7 `x^3 + y^3`, 8 `x^2 * y`, 9 `x * y^2`. An `x` or `y`
    outside `1..1000` (LeetCode's range) throws at once. A `function_id` outside `1..9` or a `z` below 1 fails the
    case. The result is the function's return value; use `"judge": {"mode": "unordered"}`, since the pairs may come
    in any order.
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
  - `"$seq"` op (a run of calls judged as one value): args `[[method, ...args], ...]` call the methods in order on the
    current object; the op's output is the list of their results, **leaving out** the calls whose method's return type
    is `"Ignored"` (such as a `reset`). Judge it with any expected value or check, e.g. `$permutationOf` to require
    distinct results. Example (519): `"ops": ["Solution", "$seq"], "args": [[3, 1], [["flip"], ["flip"], ["flip"]]],
    "output": [null, {"$permutationOf": [[0, 0], [1, 0], [2, 0]]}]`.
  - `$sample` of a `$seq`: args `["$seq", count, [method, ...args], ...]` run those calls as one `$seq` in each of the
    `count` rounds and make a histogram of the resulting lists (`count` times the number of calls is at most 10^6).
    This samples whole sequences, for example every order of a 2 x 2 grid's four flips, with a `reset` (typed
    `"Ignored"`) closing each round: `["$seq", 48000, ["flip"], ["flip"], ["flip"], ["flip"], ["reset"]]` judged with
    `{"$uniformPermutations": [[0, 0], [0, 1], [1, 0], [1, 1]]}`.

### Randomized problems: checks instead of exact values

Any expected value (anywhere in `output` or `accept`, design or not) may be a check object instead of a plain value:

| Check | Accepts |
| --- | --- |
| `{"$oneOf": [v, ...]}` | a result equal to one of the values (one `getRandom` call) |
| `{"$permutationOf": [v, ...]}` | a list with exactly these items in any order (one `shuffle` call) |
| `{"$uniformOver": [v, ...]}` | a `$sample` histogram where every listed value is equally likely and nothing else appears |
| `{"$distribution": [[v, w], ...]}` | a `$sample` histogram where `v` has probability `w / sum(w)` |
| `{"$uniformPermutations": [v, ...]}` | a `$sample` histogram of lists where every ordering of the items' positions is equally likely (at most 8 items; with repeated values, orderings that look the same are merged) |
| `{"$inCircle": [r, x, y]}` | a point `[px, py]` inside or on the circle of radius `r` around `(x, y)` (one `randPoint` call, LeetCode 478); the tolerance scales with the coordinates |
| `{"$inRects": [[a, b, x, y], ...]}` | an integer point `[px, py]` inside one of the rectangles, corners inclusive (one `pick` call, LeetCode 497) |
| `{"$uniformInCircle": [r, x, y]}` | a `$sample` histogram of points that all lie in the circle, spread uniformly by area: 4 rings of equal area (radius `r * sqrt(k/4)`) times 4 quadrants give 16 cells of probability 1/16 each |
| `{"$uniformInRects": [[a, b, x, y], ...]}` | a `$sample` histogram of integer points that all lie in the rectangles, with every integer point equally likely: a rectangle weighs its lattice points `(x-a+1)*(y-b+1)`, not its area. With at most 100 lattice points in all, every point is its own cell; otherwise each rectangle is split at its middle into up to 2 x 2 boxes, each weighted by its own lattice points |

A distribution check fails if a value outside the support appears (for the region checks: a point outside the circle
or the rectangles) or if any value's (or cell's) count is more than
`sigmas` standard deviations (default 7, override with `"sigmas": k` in the same object) away from `n * p`.
`"sigmas": 0` demands the exact count `n * p`: a `$sample` of as many calls as there are values must then return every
value exactly once (all distinct, none missing). Example (519): 100 flips of a 4 x 25 grid judged with
`{"$uniformInRects": [[0, 0, 3, 24]], "sigmas": 0}`, where each of the 100 lattice points is its own cell.
Pick `count` so that `n * p` is in the thousands: then a correct solution fails with probability about 1e-11 per
value, so tests are deterministic in practice, while common biased solutions (the naive shuffle that swaps with any
position, `getRandom` skipping the last element, uniform over distinct values when duplicates must weigh more)
are dozens of deviations off. Example (380):
`{"ops": ["RandomizedSet", "insert", "insert", "getRandom", "$sample"], "args": [[], [1], [2], [], ["getRandom", 20000]],
"output": [null, true, true, {"$oneOf": [1, 2]}, {"$uniformOver": [1, 2]}]}`.

### Many valid answers: named validators (`$check`)

When a problem has too many valid answers to list in `accept`, judge the result by a property with
`{"$check": [name, ...params]}`, again anywhere in `output` or `accept`. The validators live in the
`VALIDATORS` table of `tools/run_tests.py` (judging runs in Python only, so a new validator works for all
four languages at once); add new ones there, document them here and in the `run_tests.py` docstring.
A failing case names the validator and says what is wrong (for example
`$check respectsOrder: got "cabd": 'b' at index 2 comes after 'a' at index 1, but 'b' is before 'a' in order "cba"`);
a malformed check (unknown name, wrong number of params) fails the case as `bad check in tests.json: ...`.

| Validator | Accepts |
| --- | --- |
| `["deBruijn", n, k]` | a string of length `k^n + n - 1` over the digits `0..k-1` whose `n`-digit windows are all distinct, so it holds every `n`-digit code exactly once (753) |
| `["noAdjacentEqual", s]` | a rearrangement of `s` with no two equal neighbours; when none exists (a character occurs more than `ceil(len(s) / 2)` times) only `""` (767). A plain `"output": ""` for the impossible cases works too |
| `["respectsOrder", order, s]` | a rearrangement of `s` in which the characters of `order` keep `order`'s relative order; characters not in `order` may stand anywhere (791) |
| `["uniformInts", lo, hi, excluded]` | a `$sample` histogram whose values are all integers in `lo..hi` not in `excluded`, every such integer equally likely. With at most 100 allowed integers each is its own cell; otherwise `lo..hi` is cut into 16 equal-width buckets weighted by their allowed integers, so a huge range (710 with `n = 10^9`) needs no list of values. Takes `"sigmas"` like the distribution checks |
| `["fibonacciSplit", num]` | a list of at least 3 integers in `0..2^31 - 1`, each the sum of the two before it, whose decimal forms written one after another give `num` (so no piece has a leading zero, except `"0"`); `[]` only when no such split exists (the validator searches for one) (842) |
| `["maxAdvantage", nums1, nums2]` | a permutation of `nums1` that beats `nums2` at as many indexes as any permutation can (`got[i] > nums2[i]`); the optimum is computed greedily from sorted copies (870) |
| `["treeOrders", preorder, postorder]` | with a `TreeNode` return (read back in level order): a binary tree whose preorder and postorder traversals are exactly the two lists, for problems where several trees fit (889) |
| `["parityFirst", nums]` | a permutation of `nums` in which every even value comes before every odd value (905) |
| `["parityByIndex", nums]` | a permutation of `nums` with even values at even indexes and odd values at odd indexes (922) |
| `["beautifulArray", n]` | a permutation of `1..n` with no indexes `i < k < j` where `2 * a[k] == a[i] + a[j]` (checked in O(n^2), fine for `n <= 1000`) (932) |
| `["stampSequence", stamp, target]` | a list of at most `10 * len(target)` positions, each in `0..len(target) - len(stamp)`, whose stamps replayed in order on `len(target)` question marks give `target`; `[]` only when that is impossible (the validator decides with the backwards greedy that un-stamps any window still matching) (936) |
| `["diStringMatch", s]` | a permutation of `0..len(s)` that rises at every `'I'` of `s` and falls at every `'D'` (942) |
| `["shortestSuperstring", words]` | a string that contains every word and has the smallest possible length, which the validator computes with a bitmask DP over the words (943) |
| `["pancakeFlips", arr]` | a list of at most `10 * len(arr)` flip sizes, each in `1..len(arr)`, such that reversing that prefix for each one in turn sorts `arr` (969) |
| `["flipMatchVoyage", root, voyage]` | (`root` in level order, distinct values) the values of the fewest nodes whose children, swapped, make the preorder equal `voyage`, in any order; `[-1]` only when no flips work (971). The minimal set is unique, so this is set equality with the forced flips |
| `["noTripleRun", a, b]` | a string of exactly `a` `'a'`s and `b` `'b'`s with no `"aaa"` and no `"bbb"` (984) |
| `["cellsByDistance", rows, cols, rCenter, cCenter]` | every cell `[r, c]` of the `rows x cols` grid exactly once, in an order whose Manhattan distances to `(rCenter, cCenter)` never decrease (ties in any order) (1030) |
| `["gardenColors", n, paths]` | a list of `n` values, each in `1..4`, in which the two gardens of every path (1-based `[x, y]`) differ (1042) |
| `["noAdjacentEqualList", nums]` | a permutation of the integer list `nums` with no two equal neighbours (1054; for a string use `noAdjacentEqual`) |
| `["shortestSupersequence", a, b]` | a string that has both `a` and `b` as subsequences and the shortest possible length, `len(a) + len(b) - LCS(a, b)` (1092) |
| `["splitParentheses", seq]` | a list of `len(seq)` labels, each `0` or `1`, such that the characters marked `0` and those marked `1` each form a valid parentheses string and the larger of their two depths is `ceil(depth(seq) / 2)`, the smallest possible (1111) |
| `["alphabetBoardPath", target]` | a string of moves `U`, `D`, `L`, `R`, `!` that starts on `'a'` of LeetCode 1138's board (rows `abcde` ... `uvwxy`, then a last row holding only `z`), never leaves the board, spells `target` with its `!` marks and has the shortest length: the Manhattan distances between consecutive letters (starting from `'a'`) plus `len(target)` (1138) |
| `["zeroSumRemoval", values]` | with a `ListNode` return (read back as its values): a list that repeatedly removing consecutive zero-sum runs from `values` can leave, with no zero-sum run left in it. Reachable means `values` with some gaps taken out, each gap (before the first kept item, between two kept items, after the last) summing to zero (1171) |
| `["groupedTopoOrder", n, m, group, beforeItems]` | an order of the items `0..n-1` in which the items of each group (`group[i]` in `0..m-1`; `-1` means no group) stand next to each other and every `j` in `beforeItems[i]` comes before `i`; `[]` exactly when no such order exists, which the validator decides itself (the item graph and the graph between groups, each ungrouped item its own group, must both be acyclic) (1203) |
| `["grayCycle", n, start]` | a permutation of `0..2^n - 1` that starts with `start`, in which every two neighbours, the last and the first included, differ in exactly one bit (1238) |
| `["twoRowMatrix", upper, lower, colsum]` | a `2 x len(colsum)` matrix of 0s and 1s whose rows sum to `upper` and `lower` and whose column `j` sums to `colsum[j]`; `[]` exactly when none exists (the sums disagree, or more columns hold 2 than `upper` or `lower` allows) (1253) |
| `["matrixWithSums", rowSum, colSum]` | a `len(rowSum) x len(colSum)` matrix of non-negative integers whose row `i` sums to `rowSum[i]` and whose column `j` sums to `colSum[j]` (1605) |
| `["sizedGroups", groupSizes]` | a list of groups (lists of people `0..n-1`) holding every person exactly once, each group exactly as large as `groupSizes[p]` for every member `p` (1282) |
| `["zeroSumDistinct", n]` | a list of `n` distinct integers that sum to `0` (1304) |
| `["noZeroPair", n]` | a pair `[a, b]` of positive integers, neither with a digit `0` in decimal, with `a + b = n` (1317) |
| `["oddCounts", n]` | a string of `n` lowercase letters in which every letter that occurs occurs an odd number of times (1374) |
| `["balancedBST", values]` | with a `TreeNode` return (read back in level order), `values` being the input tree in level order (nulls allowed): a binary tree whose in-order values are the non-null `values` sorted (so a BST with exactly those values) and in which, at every node, the two subtrees differ in height by at most 1 (1382) |
| `["happyString", a, b, c]` | a string of at most `a` `'a'`s, `b` `'b'`s and `c` `'c'`s and nothing else, with no `"aaa"`, `"bbb"` or `"ccc"`, whose length is the largest possible. The validator computes that length itself: with the counts sorted `x >= y >= z`, it is `x + y + z` when `x <= 2 * (y + z + 1)` and `2 * (y + z + 1) + y + z` otherwise (checked against an exhaustive search) (1405) |
| `["letterDigitAlternate", s]` | a rearrangement of `s` (lowercase letters and digits) in which letters and digits alternate; `""` exactly when none exists (the number of letters and of digits differ by more than 1) (1417) |
| `["floodPlan", rains]` | a list with one value per day: `-1` on every rain day (`rains[i] > 0`) and a lake number `>= 1` on every dry day (`rains[i] == 0`), such that replaying it never rains on a lake that is still full (drying an empty lake does nothing); `[]` exactly when no plan exists, which the validator decides itself with an earliest-deadline-first sweep (each dry day dries the full lake that rains again soonest) (1488) |
| `["fillQuestionMarks", s]` | a string as long as `s` that keeps every character of `s` other than `'?'` at its index, has a lowercase letter wherever `s` has `'?'`, and has no two equal neighbours (1576) |
| `["peakCell", mat]` | a cell `[i, j]` of `mat` whose value is strictly greater than each of its up to four neighbours, a neighbour outside the grid counting as `-1` (1901) |
| `["noAverageNeighbor", nums]` | a permutation of `nums` in which no inner element equals the average of its two neighbours (`2 * a[i] != a[i - 1] + a[i + 1]`) (1968) |
| `["missingBinaryString", nums]` | a string of `len(nums)` characters, each `'0'` or `'1'`, that is not one of `nums` (1980) |
| `["subsetSumsArray", n, sums]` | an array of `n` integers whose multiset of `2^n` subset sums (the empty subset's `0` included) equals `sums`, in any order (1982) |
| `["missingRolls", rolls, mean, n]` | a list of `n` values, each in `1..6`, that added to `rolls` make the mean of all `len(rolls) + n` values exactly `mean`; `[]` exactly when no such values exist (the missing total is below `n` or above `6 * n`) (2028) |
| `["validArrangement", pairs]` | every pair of `pairs` exactly once (duplicates counted), in an order where each pair's end equals the next pair's start (2097) |
| `["maxSumSubsequence", nums, k]` | a subsequence of `nums` (original order) of length `k` whose sum is the largest possible, the sum of the `k` largest values (2099) |
| `["recoveredArray", nums]` | an array `arr` of `len(nums) / 2` integers for which some positive integer `k` makes the values `arr[i] - k` and `arr[i] + k` together equal `nums` as a multiset; the only `k` that can work is `min(arr) - min(nums)`, which the validator uses (2122) |
| `["maxEvenSplit", finalSum]` | a list of distinct positive even integers summing to `finalSum` whose length is the largest possible, the largest `m` with `2 + 4 + ... + 2m = m * (m + 1) <= finalSum`; `[]` exactly when `finalSum` is odd (2178) |
| `["archeryPlan", numArrows, aliceArrows]` | a list of 12 non-negative integers (Bob's arrows per section `0..11`) summing to exactly `numArrows` whose score, `k` summed over the sections `k` where `got[k] > aliceArrows[k]`, is the largest possible; the validator finds that maximum by trying all `2^12` sets of sections to win (2212) |
| `["conditionMatrix", k, rowConditions, colConditions]` | a `k x k` matrix holding each of `1..k` exactly once and `0` everywhere else, in which every `[above, below]` of `rowConditions` puts `above` in a strictly higher row than `below` and every `[left, right]` of `colConditions` puts `left` in a strictly lower column than `right`; `[]` exactly when no such matrix exists, which the validator decides itself (the conditions on rows and those on columns, each a graph on `1..k`, must both be acyclic) (2392) |
| `["distinctRows", nums]` | a list of rows of integers in which no row repeats a value, that together hold exactly the multiset `nums`, using the fewest rows possible: the highest count of any value in `nums` (2610) |
| `["modifiedEdges", n, edges, source, destination, target]` | every edge of `edges` exactly once (in any order, as `[a, b, w]` or `[b, a, w]`), each positive weight unchanged and each `-1` replaced by an integer in `1..2 * 10^9`, so that the shortest distance from `source` to `destination` is exactly `target`; `[]` exactly when that is impossible, which the validator decides itself (possible if and only if the graph with every `-1` edge at weight 1 has distance at most `target` and the graph without the `-1` edges has distance at least `target`, or no path) (2699) |
| `["goodSubset", grid]` | a non-empty, strictly increasing list of row indexes of the 0/1 `grid` whose column sums are each at most `floor(size / 2)`; `[]` exactly when no such subset exists, which the validator decides with the fact that, for at most 5 columns, one exists if and only if some row is all zeros or two rows share no 1 (2732) |
| `["unequalGroups", words, groups]` | a subsequence of the distinct `words` (original order) in which every two neighbours have different `groups`, of the largest possible length: the number of runs of equal neighbouring groups, since one word per run is the best any subsequence can do (2900) |
| `["hammingGroups", words, groups]` | a subsequence of the distinct `words` (original order) in which every two neighbours have equal length, Hamming distance exactly 1 and different `groups`, of the largest possible length, which the validator computes with an O(n^2) DP (2901) |
| `["indexValueGap", nums, indexDifference, valueDifference]` | a pair `[i, j]` of indexes of `nums` (`i == j` allowed) with `abs(i - j) >= indexDifference` and `abs(nums[i] - nums[j]) >= valueDifference`; `[-1, -1]` exactly when no such pair exists, which the validator decides with a running min and max (2903, 2905) |
| `["tripleGroups", nums, k]` | a list of groups of 3 integers that together hold exactly the multiset `nums`, each group's max minus min at most `k`, with the groups and the values inside them in any order; `[]` exactly when no such division exists, which the validator decides with the sorted greedy (consecutive triples of the sorted values), which is exact (2966) |

Example (753): `{"input": [2, 2], "output": {"$check": ["deBruijn", 2, 2]}}`; in a design case (710):
`"output": [null, {"$check": ["uniformInts", 0, 999999999, [0, 5]]}]`.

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

## Problem statement in the book

A book page (`book/problems/NNNN.md`) opens with `### Bài toán hỏi gì`: the task in our own words, complete enough
to follow without LeetCode and without another page (no bare "like part I"). `tools/build_book.py` then adds
`### Đầu vào, đầu ra và ví dụ` (the signature and up to three examples) from `solution.py` and `tests.json`, see
`tools/book_examples.py`; do not write that section by hand. It shows the first short cases, so keep the most
telling ones at the top of `tests.json`.

After it come two hand-written sections: `### Giải thích ví dụ` (why one of those examples, normally the first, gives
its result; check it again when the first cases of `tests.json` change) and `### Giới hạn` (the input limits).

## Checks

```bash
python3 tools/run_tests.py <folders>   # must pass in all four languages
python3 tools/gen_readme.py            # rebuild README.md and the difficulty indexes
```
