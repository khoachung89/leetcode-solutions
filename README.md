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
| Easy | 18 |
| Medium | 63 |
| Hard | 19 |
| **Total** | **100** |

Covered so far: problems 1 to 100. Premium-only problems, and SQL or shell problems that have no Python/JS/TS/C# version, are skipped and listed at the end.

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
| 51 | [N-Queens](hard/0051-n-queens/solution.md) | Hard | Array, Backtracking, Algorithm X | Row-by-row backtracking with column and diagonal occupancy sets |
| 52 | [N-Queens II](hard/0052-n-queens-ii/solution.md) | Hard | Backtracking, Algorithm X | Row-by-row backtracking with bitmasks for attacked columns and diagonals |
| 53 | [Maximum Subarray](medium/0053-maximum-subarray/solution.md) | Medium | Array, Divide and Conquer, Dynamic Programming | Kadane's algorithm: best sum of a run ending at each index |
| 54 | [Spiral Matrix](medium/0054-spiral-matrix/solution.md) | Medium | Array, Matrix, Simulation | Walk the outer ring with four shrinking boundaries |
| 55 | [Jump Game](medium/0055-jump-game/solution.md) | Medium | Array, Dynamic Programming, Greedy | Greedy scan tracking the farthest reachable index |
| 56 | [Merge Intervals](medium/0056-merge-intervals/solution.md) | Medium | Array, Sorting, Quicksort | Sort by start, then extend or open a new interval in one sweep |
| 57 | [Insert Interval](medium/0057-insert-interval/solution.md) | Medium | Array | Three-phase linear scan: copy before, absorb overlaps, copy after |
| 58 | [Length of Last Word](easy/0058-length-of-last-word/solution.md) | Easy | String | Scan from the end: skip trailing spaces, then count letters |
| 59 | [Spiral Matrix II](medium/0059-spiral-matrix-ii/solution.md) | Medium | Array, Matrix, Simulation | Fill ring by ring with four shrinking boundaries |
| 60 | [Permutation Sequence](hard/0060-permutation-sequence/solution.md) | Hard | Math, Recursion | Factorial number system: pick each digit by dividing the rank by (n-1)! |
| 61 | [Rotate List](medium/0061-rotate-list/solution.md) | Medium | Linked List, Two Pointers | Measure length, reduce k mod length, cut at the new tail and relink |
| 62 | [Unique Paths](medium/0062-unique-paths/solution.md) | Medium | Math, Dynamic Programming, Combinatorics | Grid DP with a single rolling row: paths = from above + from the left |
| 63 | [Unique Paths II](medium/0063-unique-paths-ii/solution.md) | Medium | Array, Dynamic Programming, Matrix | Grid DP over one rolling row; blocked cells reset to zero |
| 64 | [Minimum Path Sum](medium/0064-minimum-path-sum/solution.md) | Medium | Array, Dynamic Programming, Matrix | Grid DP over one rolling row: min of top and left plus the cell |
| 65 | [Valid Number](hard/0065-valid-number/solution.md) | Hard | String | Single scan with flags for digit, dot and exponent |
| 66 | [Plus One](easy/0066-plus-one/solution.md) | Easy | Array, Math | Carry from the last digit; all nines grow by one digit |
| 67 | [Add Binary](medium/0067-add-binary/solution.md) | Medium | Math, String, Bit Manipulation, Simulation | Column addition from the right with a carry bit |
| 68 | [Text Justification](hard/0068-text-justification/solution.md) | Hard | Array, String, Simulation | Greedy line packing, then spread spaces with divmod (extra to the left) |
| 69 | [Sqrt(x)](easy/0069-sqrtx/solution.md) | Easy | Math, Binary Search, Newton's Method | Binary search for the largest r with r * r <= x |
| 70 | [Climbing Stairs](easy/0070-climbing-stairs/solution.md) | Easy | Math, Dynamic Programming, Memoization | Fibonacci recurrence with two rolling variables |
| 71 | [Simplify Path](medium/0071-simplify-path/solution.md) | Medium | String, Stack | Split on slashes and keep a stack of directory names |
| 72 | [Edit Distance](medium/0072-edit-distance/solution.md) | Medium | String, Dynamic Programming | Levenshtein DP over prefixes, one rolling row |
| 73 | [Set Matrix Zeroes](medium/0073-set-matrix-zeroes/solution.md) | Medium | Array, Hash Table, Matrix | First row and column as zero markers (O(1) extra space) |
| 74 | [Search a 2D Matrix](medium/0074-search-a-2d-matrix/solution.md) | Medium | Array, Binary Search, Matrix | Binary search over the matrix read as one flat sorted array |
| 75 | [Sort Colors](medium/0075-sort-colors/solution.md) | Medium | Array, Two Pointers, Sorting, Quicksort, Bubble Sort | Dutch national flag: three-way partition in one pass |
| 76 | [Minimum Window Substring](hard/0076-minimum-window-substring/solution.md) | Hard | Hash Table, String, Sliding Window | Sliding window with a need-count table and a missing counter |
| 77 | [Combinations](medium/0077-combinations/solution.md) | Medium | Backtracking | Backtracking over increasing numbers, pruned when too few remain |
| 78 | [Subsets](medium/0078-subsets/solution.md) | Medium | Array, Backtracking, Bit Manipulation | Iterative doubling: copy every subset so far and add the next number |
| 79 | [Word Search](medium/0079-word-search/solution.md) | Medium | Array, String, Backtracking, Depth-First Search, Matrix | DFS backtracking from every cell, marking cells on the current path |
| 80 | [Remove Duplicates from Sorted Array II](medium/0080-remove-duplicates-from-sorted-array-ii/solution.md) | Medium | Array, Two Pointers | Read/write pointers: keep a value unless it equals the one two slots back |
| 81 | [Search in Rotated Sorted Array II](medium/0081-search-in-rotated-sorted-array-ii/solution.md) | Medium | Array, Binary Search | Binary search on the sorted half, shrinking both ends when duplicates hide it |
| 82 | [Remove Duplicates from Sorted List II](medium/0082-remove-duplicates-from-sorted-list-ii/solution.md) | Medium | Linked List, Two Pointers | Dummy head; unlink whole runs of repeated values |
| 83 | [Remove Duplicates from Sorted List](easy/0083-remove-duplicates-from-sorted-list/solution.md) | Easy | Linked List | Single pass, unlinking a node when it repeats its predecessor |
| 84 | [Largest Rectangle in Histogram](hard/0084-largest-rectangle-in-histogram/solution.md) | Hard | Array, Stack, Monotonic Stack, Range Minimum/Maximum Query | Increasing monotonic stack; each popped bar's width runs between its smaller neighbours |
| 85 | [Maximal Rectangle](hard/0085-maximal-rectangle/solution.md) | Hard | Array, Dynamic Programming, Stack, Matrix, Monotonic Stack | Row-by-row column heights, then largest rectangle in a histogram per row |
| 86 | [Partition List](medium/0086-partition-list/solution.md) | Medium | Linked List, Two Pointers | Split into two dummy-headed lists (< x and >= x), then join them |
| 87 | [Scramble String](hard/0087-scramble-string/solution.md) | Hard | String, Dynamic Programming | Interval DP over (length, start in s1, start in s2), trying every split kept or swapped |
| 88 | [Merge Sorted Array](easy/0088-merge-sorted-array/solution.md) | Easy | Array, Two Pointers, Sorting | Three pointers filling nums1 from the back |
| 89 | [Gray Code](medium/0089-gray-code/solution.md) | Medium | Math, Backtracking, Bit Manipulation | Reflected binary code: the i-th value is i XOR (i >> 1) |
| 90 | [Subsets II](medium/0090-subsets-ii/solution.md) | Medium | Array, Backtracking, Bit Manipulation | Sort, then backtrack, skipping a repeated value at the same depth |
| 91 | [Decode Ways](medium/0091-decode-ways/solution.md) | Medium | String, Dynamic Programming | Fibonacci-style DP over one- and two-digit endings |
| 92 | [Reverse Linked List II](medium/0092-reverse-linked-list-ii/solution.md) | Medium | Linked List | Dummy head, then repeatedly move the next node to the front of the section |
| 93 | [Restore IP Addresses](medium/0093-restore-ip-addresses/solution.md) | Medium | String, Backtracking | Backtrack over four 1-3 digit parts, pruning by remaining length |
| 94 | [Binary Tree Inorder Traversal](easy/0094-binary-tree-inorder-traversal/solution.md) | Easy | Stack, Tree, Depth-First Search, Binary Tree | Iterative in-order walk with an explicit stack of left spines |
| 95 | [Unique Binary Search Trees II](medium/0095-unique-binary-search-trees-ii/solution.md) | Medium | Dynamic Programming, Backtracking, Tree, Binary Search Tree, Binary Tree | Pick each root, combine all left and right subtrees of each value range (memoized) |
| 96 | [Unique Binary Search Trees](medium/0096-unique-binary-search-trees/solution.md) | Medium | Math, Dynamic Programming, Tree, Binary Search Tree, Binary Tree | Catalan-number DP: sum over the root of left count times right count |
| 97 | [Interleaving String](medium/0097-interleaving-string/solution.md) | Medium | String, Dynamic Programming | 2D prefix DP (rolled into one row): last char of s3 comes from s1 or s2 |
| 98 | [Validate Binary Search Tree](medium/0098-validate-binary-search-tree/solution.md) | Medium | Tree, Depth-First Search, Binary Search Tree, Binary Tree | DFS passing down the open (low, high) interval each node must fit in |
| 99 | [Recover Binary Search Tree](medium/0099-recover-binary-search-tree/solution.md) | Medium | Tree, Depth-First Search, Binary Search Tree, Binary Tree | Morris in-order walk finds the two inversions, then swap the values |
| 100 | [Same Tree](easy/0100-same-tree/solution.md) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Walk both trees in lockstep, comparing paired nodes |
