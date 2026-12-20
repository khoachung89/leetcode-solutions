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
| Easy | 10 |
| Medium | 30 |
| Hard | 10 |
| **Total** | **50** |

Covered so far: problems 1 to 50. Premium-only problems are skipped for now and listed at the end.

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
| 3 | [Longest Substring Without Repeating Characters](medium/0003-longest-substring-without-repeating-characters/solution.md) | Medium | Hash Table, String, Sliding Window | Sliding window with a last-seen index map |
| 4 | [Median of Two Sorted Arrays](hard/0004-median-of-two-sorted-arrays/solution.md) | Hard | Array, Binary Search, Divide and Conquer | Binary search for the partition point on the shorter array |
| 5 | [Longest Palindromic Substring](medium/0005-longest-palindromic-substring/solution.md) | Medium | Two Pointers, String, Dynamic Programming, Manacher | Expand around every centre (odd and even) |
| 6 | [Zigzag Conversion](medium/0006-zigzag-conversion/solution.md) | Medium | String | Simulate the row index bouncing between top and bottom |
| 7 | [Reverse Integer](medium/0007-reverse-integer/solution.md) | Medium | Math | Pop and push digits with an overflow check before each push |
| 8 | [String to Integer (atoi)](medium/0008-string-to-integer-atoi/solution.md) | Medium | String | Single left-to-right scan with an overflow clamp |
| 9 | [Palindrome Number](easy/0009-palindrome-number/solution.md) | Easy | Math | Reverse the second half of the digits and compare |
| 10 | [Regular Expression Matching](hard/0010-regular-expression-matching/solution.md) | Hard | String, Dynamic Programming, Recursion | Bottom-up DP over suffixes of the string and the pattern |
| 11 | [Container With Most Water](medium/0011-container-with-most-water/solution.md) | Medium | Array, Two Pointers, Greedy | Two pointers from both ends, always moving the shorter wall |
| 12 | [Integer to Roman](medium/0012-integer-to-roman/solution.md) | Medium | Hash Table, Math, String | Greedy over a value table that includes the subtractive pairs |
| 13 | [Roman to Integer](easy/0013-roman-to-integer/solution.md) | Easy | Hash Table, Math, String | Add each symbol, subtract it when a larger symbol follows |
| 14 | [Longest Common Prefix](easy/0014-longest-common-prefix/solution.md) | Easy | Array, String, Trie | Vertical scan, column by column against the first word |
| 15 | [3Sum](medium/0015-3sum/solution.md) | Medium | Array, Two Pointers, Sorting | Sort, then two pointers around each anchor, skipping duplicates |
| 16 | [3Sum Closest](medium/0016-3sum-closest/solution.md) | Medium | Array, Two Pointers, Sorting | Sort, then two pointers per anchor while tracking the nearest sum |
| 17 | [Letter Combinations of a Phone Number](medium/0017-letter-combinations-of-a-phone-number/solution.md) | Medium | Hash Table, String, Backtracking | Backtracking: pick one letter per digit, recurse, undo |
| 18 | [4Sum](medium/0018-4sum/solution.md) | Medium | Array, Two Pointers, Sorting | Sort, fix two values, two pointers for the rest, skipping duplicates |
| 19 | [Remove Nth Node From End of List](medium/0019-remove-nth-node-from-end-of-list/solution.md) | Medium | Linked List, Two Pointers | Fast and slow pointers n apart, with a dummy head |
| 20 | [Valid Parentheses](easy/0020-valid-parentheses/solution.md) | Easy | String, Stack, Bracket Sequences | Stack of open brackets, matched against each closer |
| 21 | [Merge Two Sorted Lists](easy/0021-merge-two-sorted-lists/solution.md) | Easy | Linked List, Recursion | Splice the smaller head onto a dummy-headed tail, then attach the rest |
| 22 | [Generate Parentheses](medium/0022-generate-parentheses/solution.md) | Medium | String, Dynamic Programming, Backtracking, Bracket Sequences | Backtracking with open/close counters that only build valid prefixes |
| 23 | [Merge k Sorted Lists](hard/0023-merge-k-sorted-lists/solution.md) | Hard | Linked List, Divide and Conquer, Heap (Priority Queue), Merge Sort, Tournament Sort | Divide and conquer: merge lists in pairs, doubling the gap each round |
| 24 | [Swap Nodes in Pairs](medium/0024-swap-nodes-in-pairs/solution.md) | Medium | Linked List, Recursion | Iterative pointer rewiring of each pair behind a dummy head |
| 25 | [Reverse Nodes in k-Group](hard/0025-reverse-nodes-in-k-group/solution.md) | Hard | Linked List, Recursion | Check k nodes ahead, reverse that group in place, reconnect, repeat |
| 26 | [Remove Duplicates from Sorted Array](easy/0026-remove-duplicates-from-sorted-array/solution.md) | Easy | Array, Two Pointers | Read/write pointers: copy each new value to the write position |
| 27 | [Remove Element](easy/0027-remove-element/solution.md) | Easy | Array, Two Pointers | Read/write two pointers, compacting kept values to the front |
| 28 | [Find the Index of the First Occurrence in a String](easy/0028-find-the-index-of-the-first-occurrence-in-a-string/solution.md) | Easy | Two Pointers, String, String Matching, Z Algorithm, Knuth–Morris–Pratt Algorithm, Boyer–Moore String-Search Algorithm | Knuth–Morris–Pratt with a prefix-function (LPS) table |
| 29 | [Divide Two Integers](medium/0029-divide-two-integers/solution.md) | Medium | Math, Bit Manipulation | Repeated doubling of the divisor, computed in negative numbers to avoid overflow |
| 30 | [Substring with Concatenation of All Words](hard/0030-substring-with-concatenation-of-all-words/solution.md) | Hard | Hash Table, String, Sliding Window | Word-sized sliding window with count maps, one pass per offset |
| 31 | [Next Permutation](medium/0031-next-permutation/solution.md) | Medium | Array, Two Pointers | Find the rightmost ascent, swap with its successor, reverse the suffix |
| 32 | [Longest Valid Parentheses](hard/0032-longest-valid-parentheses/solution.md) | Hard | String, Dynamic Programming, Stack, Bracket Sequences | Stack of indices with a sentinel marking the last unmatched position |
| 33 | [Search in Rotated Sorted Array](medium/0033-search-in-rotated-sorted-array/solution.md) | Medium | Array, Binary Search | Binary search that keeps the half which is still sorted |
| 34 | [Find First and Last Position of Element in Sorted Array](medium/0034-find-first-and-last-position-of-element-in-sorted-array/solution.md) | Medium | Array, Binary Search | Two lower-bound binary searches (target and target + 1) |
| 35 | [Search Insert Position](easy/0035-search-insert-position/solution.md) | Easy | Array, Binary Search | Lower-bound binary search for the first value >= target |
| 36 | [Valid Sudoku](medium/0036-valid-sudoku/solution.md) | Medium | Array, Hash Table, Matrix | One pass with seen-sets (bitmasks) per row, column and box |
| 37 | [Sudoku Solver](hard/0037-sudoku-solver/solution.md) | Hard | Array, Hash Table, Backtracking, Matrix, Algorithm X, Dancing Links | Backtracking with bitmask candidates, filling the most constrained cell first |
| 38 | [Count and Say](medium/0038-count-and-say/solution.md) | Medium | String | Iterative run-length encoding of the previous term |
| 39 | [Combination Sum](medium/0039-combination-sum/solution.md) | Medium | Array, Backtracking | Backtracking over sorted candidates, reusing the current index |
| 40 | [Combination Sum II](medium/0040-combination-sum-ii/solution.md) | Medium | Array, Backtracking | Backtracking over sorted input, skipping equal values at the same depth |
| 41 | [First Missing Positive](hard/0041-first-missing-positive/solution.md) | Hard | Array, Hash Table | In-place cyclic placement: value v goes to index v - 1 |
| 42 | [Trapping Rain Water](hard/0042-trapping-rain-water/solution.md) | Hard | Array, Two Pointers, Dynamic Programming, Stack, Monotonic Stack | Two pointers moving in from the lower wall, tracking running maxima |
| 43 | [Multiply Strings](medium/0043-multiply-strings/solution.md) | Medium | Math, String, Simulation | Grade-school multiplication into an array of m + n digit positions |
| 44 | [Wildcard Matching](hard/0044-wildcard-matching/solution.md) | Hard | String, Dynamic Programming, Greedy, Recursion | Greedy two pointers, backtracking only to the most recent '*' |
| 45 | [Jump Game II](medium/0045-jump-game-ii/solution.md) | Medium | Array, Dynamic Programming, Greedy | Greedy level-by-level BFS over reachable index windows |
| 46 | [Permutations](medium/0046-permutations/solution.md) | Medium | Array, Backtracking | Backtracking with a used[] flag per position |
| 47 | [Permutations II](medium/0047-permutations-ii/solution.md) | Medium | Array, Backtracking, Sorting | Sort, then backtrack using equal values only in index order |
| 48 | [Rotate Image](medium/0048-rotate-image/solution.md) | Medium | Array, Math, Matrix | Transpose, then reverse each row (in place) |
| 49 | [Group Anagrams](medium/0049-group-anagrams/solution.md) | Medium | Array, Hash Table, String, Sorting | Hash map keyed by each word's sorted letters |
| 50 | [Pow(x, n)](medium/0050-powx-n/solution.md) | Medium | Math, Recursion | Binary exponentiation (repeated squaring), negative n via 1/x |
