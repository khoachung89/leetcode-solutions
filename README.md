# LeetCode Solutions

Solutions to LeetCode problems in **Python, JavaScript, TypeScript and C#**, each with a write-up of the approach.
Problems are grouped by difficulty: [easy/](easy/README.md), [medium/](medium/README.md), [hard/](hard/README.md).

Each problem folder holds:

- `solution.py`, `solution.js`, `solution.ts`, `Solution.cs`: the same approach in four languages
- `solution.md`: the idea, the steps and the time and space complexity
- `tests.json`: sample and edge cases that every language is run against
- `meta.json`: number, title, difficulty, tags and technique (used to build this index)

Problem statements belong to LeetCode, so each write-up links to the problem instead of copying it.

## Progress

| Difficulty | Solved |
|---|---:|
| Easy | 1 |
| Medium | 1 |
| Hard | 0 |
| **Total** | **2** |

Covered so far: problems 1 to 2. Premium-only problems are skipped for now and listed at the end.

## Running the tests

Needs Python 3.10+, Node 18+, TypeScript (`npm i -g typescript`) and the .NET 8 SDK.

```bash
python3 tools/run_tests.py                       # everything
python3 tools/run_tests.py easy/0001-two-sum     # one problem
python3 tools/run_tests.py medium --lang py,ts   # one difficulty, some languages
python3 tools/gen_readme.py                      # rebuild this index
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the folder conventions and the `tests.json` format.

## All problems

| # | Title | Difficulty | Tags | Technique |
|---:|---|---|---|---|
| 1 | [Two Sum](easy/0001-two-sum/solution.md) | Easy | Array, Hash Table | One pass with a hash map from value to index |
| 2 | [Add Two Numbers](medium/0002-add-two-numbers/solution.md) | Medium | Linked List, Math, Recursion | Digit-by-digit addition with a carry, building a new list |
