# LeetCode Solutions

Solutions to LeetCode problems in **Python, JavaScript, TypeScript and C#**, each with a write-up of the approach.
Problems are grouped by difficulty: [easy/](easy/README.md), [medium/](medium/README.md), [hard/](hard/README.md).

Each problem folder holds:

- `solution.py`, `solution.js`, `solution.ts`, `Solution.cs`: the same approach in four languages
- `solution.md`: the idea, the steps and the time and space complexity
- `tests.json`: sample and edge cases that every language is run against
- `animation.html` (problems marked ▶): the problem and its solution step by step, in Vietnamese and English (VI/EN switch); download it and open it in a browser, because GitHub only shows its source
- `meta.json`: number, title, difficulty, tags and technique (used to build this index)

Problem statements belong to LeetCode, so each write-up links to the problem instead of copying it.

## Progress

| Difficulty | Solved |
|---|---:|
| Easy | 759 |
| Medium | 1640 |
| Hard | 790 |
| **Total** | **3189** |

Covered so far: problems 1 to 4151. Premium-only problems, and SQL or shell problems that have no Python/JS/TS/C# version, are skipped and listed at the end.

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
| 1 | [Two Sum](easy/0001-two-sum/solution.md) · [▶ animation](easy/0001-two-sum/animation.html) | Easy | Array, Hash Table | One pass with a hash map from value to index |
| 2 | [Add Two Numbers](medium/0002-add-two-numbers/solution.md) | Medium | Linked List, Math, Recursion | Digit-by-digit addition with a carry, building a new list |
| 3 | [Longest Substring Without Repeating Characters](medium/0003-longest-substring-without-repeating-characters/solution.md) | Medium | Hash Table, String, Sliding Window | Sliding window with a last-seen index map |
| 4 | [Median of Two Sorted Arrays](hard/0004-median-of-two-sorted-arrays/solution.md) · [▶ animation](hard/0004-median-of-two-sorted-arrays/animation.html) | Hard | Array, Binary Search, Divide and Conquer | Binary search for the partition point on the shorter array |
| 5 | [Longest Palindromic Substring](medium/0005-longest-palindromic-substring/solution.md) | Medium | Two Pointers, String, Dynamic Programming, Manacher | Expand around every centre (odd and even) |
| 6 | [Zigzag Conversion](medium/0006-zigzag-conversion/solution.md) | Medium | String | Simulate the row index bouncing between top and bottom |
| 7 | [Reverse Integer](medium/0007-reverse-integer/solution.md) | Medium | Math | Pop and push digits with an overflow check before each push |
| 8 | [String to Integer (atoi)](medium/0008-string-to-integer-atoi/solution.md) | Medium | String | Single left-to-right scan with an overflow clamp |
| 9 | [Palindrome Number](easy/0009-palindrome-number/solution.md) | Easy | Math | Reverse the second half of the digits and compare |
| 10 | [Regular Expression Matching](hard/0010-regular-expression-matching/solution.md) · [▶ animation](hard/0010-regular-expression-matching/animation.html) | Hard | String, Dynamic Programming, Recursion | Bottom-up DP over suffixes of the string and the pattern |
| 11 | [Container With Most Water](medium/0011-container-with-most-water/solution.md) | Medium | Array, Two Pointers, Greedy | Two pointers from both ends, always moving the shorter wall |
| 12 | [Integer to Roman](medium/0012-integer-to-roman/solution.md) | Medium | Hash Table, Math, String | Greedy over a value table that includes the subtractive pairs |
| 13 | [Roman to Integer](easy/0013-roman-to-integer/solution.md) | Easy | Hash Table, Math, String | Add each symbol, subtract it when a larger symbol follows |
| 14 | [Longest Common Prefix](easy/0014-longest-common-prefix/solution.md) | Easy | Array, String, Trie | Vertical scan, column by column against the first word |
| 15 | [3Sum](medium/0015-3sum/solution.md) | Medium | Array, Two Pointers, Sorting | Sort, then two pointers around each anchor, skipping duplicates |
| 16 | [3Sum Closest](medium/0016-3sum-closest/solution.md) | Medium | Array, Two Pointers, Sorting | Sort, then two pointers per anchor while tracking the nearest sum |
| 17 | [Letter Combinations of a Phone Number](medium/0017-letter-combinations-of-a-phone-number/solution.md) | Medium | Hash Table, String, Backtracking | Backtracking: pick one letter per digit, recurse, undo |
| 18 | [4Sum](medium/0018-4sum/solution.md) | Medium | Array, Two Pointers, Sorting | Sort, fix two values, two pointers for the rest, skipping duplicates |
| 19 | [Remove Nth Node From End of List](medium/0019-remove-nth-node-from-end-of-list/solution.md) | Medium | Linked List, Two Pointers | Fast and slow pointers n apart, with a dummy head |
| 20 | [Valid Parentheses](easy/0020-valid-parentheses/solution.md) · [▶ animation](easy/0020-valid-parentheses/animation.html) | Easy | String, Stack, Bracket Sequences | Stack of open brackets, matched against each closer |
| 21 | [Merge Two Sorted Lists](easy/0021-merge-two-sorted-lists/solution.md) · [▶ animation](easy/0021-merge-two-sorted-lists/animation.html) | Easy | Linked List, Recursion | Splice the smaller head onto a dummy-headed tail, then attach the rest |
| 22 | [Generate Parentheses](medium/0022-generate-parentheses/solution.md) | Medium | String, Dynamic Programming, Backtracking, Bracket Sequences | Backtracking with open/close counters that only build valid prefixes |
| 23 | [Merge k Sorted Lists](hard/0023-merge-k-sorted-lists/solution.md) · [▶ animation](hard/0023-merge-k-sorted-lists/animation.html) | Hard | Linked List, Divide and Conquer, Heap (Priority Queue), Merge Sort, Tournament Sort | Divide and conquer: merge lists in pairs, doubling the gap each round |
| 24 | [Swap Nodes in Pairs](medium/0024-swap-nodes-in-pairs/solution.md) | Medium | Linked List, Recursion | Iterative pointer rewiring of each pair behind a dummy head |
| 25 | [Reverse Nodes in k-Group](hard/0025-reverse-nodes-in-k-group/solution.md) · [▶ animation](hard/0025-reverse-nodes-in-k-group/animation.html) | Hard | Linked List, Recursion | Check k nodes ahead, reverse that group in place, reconnect, repeat |
| 26 | [Remove Duplicates from Sorted Array](easy/0026-remove-duplicates-from-sorted-array/solution.md) · [▶ animation](easy/0026-remove-duplicates-from-sorted-array/animation.html) | Easy | Array, Two Pointers | Read/write pointers: copy each new value to the write position |
| 27 | [Remove Element](easy/0027-remove-element/solution.md) | Easy | Array, Two Pointers | Read/write two pointers, compacting kept values to the front |
| 28 | [Find the Index of the First Occurrence in a String](easy/0028-find-the-index-of-the-first-occurrence-in-a-string/solution.md) | Easy | Two Pointers, String, String Matching, Z Algorithm, Knuth–Morris–Pratt Algorithm, Boyer–Moore String-Search Algorithm | Knuth–Morris–Pratt with a prefix-function (LPS) table |
| 29 | [Divide Two Integers](medium/0029-divide-two-integers/solution.md) | Medium | Math, Bit Manipulation | Repeated doubling of the divisor, computed in negative numbers to avoid overflow |
| 30 | [Substring with Concatenation of All Words](hard/0030-substring-with-concatenation-of-all-words/solution.md) · [▶ animation](hard/0030-substring-with-concatenation-of-all-words/animation.html) | Hard | Hash Table, String, Sliding Window | Word-sized sliding window with count maps, one pass per offset |
| 31 | [Next Permutation](medium/0031-next-permutation/solution.md) | Medium | Array, Two Pointers | Find the rightmost ascent, swap with its successor, reverse the suffix |
| 32 | [Longest Valid Parentheses](hard/0032-longest-valid-parentheses/solution.md) · [▶ animation](hard/0032-longest-valid-parentheses/animation.html) | Hard | String, Dynamic Programming, Stack, Bracket Sequences | Stack of indices with a sentinel marking the last unmatched position |
| 33 | [Search in Rotated Sorted Array](medium/0033-search-in-rotated-sorted-array/solution.md) | Medium | Array, Binary Search | Binary search that keeps the half which is still sorted |
| 34 | [Find First and Last Position of Element in Sorted Array](medium/0034-find-first-and-last-position-of-element-in-sorted-array/solution.md) | Medium | Array, Binary Search | Two lower-bound binary searches (target and target + 1) |
| 35 | [Search Insert Position](easy/0035-search-insert-position/solution.md) · [▶ animation](easy/0035-search-insert-position/animation.html) | Easy | Array, Binary Search | Lower-bound binary search for the first value >= target |
| 36 | [Valid Sudoku](medium/0036-valid-sudoku/solution.md) | Medium | Array, Hash Table, Matrix | One pass with seen-sets (bitmasks) per row, column and box |
| 37 | [Sudoku Solver](hard/0037-sudoku-solver/solution.md) · [▶ animation](hard/0037-sudoku-solver/animation.html) | Hard | Array, Hash Table, Backtracking, Matrix, Algorithm X, Dancing Links | Backtracking with bitmask candidates, filling the most constrained cell first |
| 38 | [Count and Say](medium/0038-count-and-say/solution.md) | Medium | String | Iterative run-length encoding of the previous term |
| 39 | [Combination Sum](medium/0039-combination-sum/solution.md) | Medium | Array, Backtracking | Backtracking over sorted candidates, reusing the current index |
| 40 | [Combination Sum II](medium/0040-combination-sum-ii/solution.md) | Medium | Array, Backtracking | Backtracking over sorted input, skipping equal values at the same depth |
| 41 | [First Missing Positive](hard/0041-first-missing-positive/solution.md) · [▶ animation](hard/0041-first-missing-positive/animation.html) | Hard | Array, Hash Table | In-place cyclic placement: value v goes to index v - 1 |
| 42 | [Trapping Rain Water](hard/0042-trapping-rain-water/solution.md) · [▶ animation](hard/0042-trapping-rain-water/animation.html) | Hard | Array, Two Pointers, Dynamic Programming, Stack, Monotonic Stack | Two pointers moving in from the lower wall, tracking running maxima |
| 43 | [Multiply Strings](medium/0043-multiply-strings/solution.md) | Medium | Math, String, Simulation | Grade-school multiplication into an array of m + n digit positions |
| 44 | [Wildcard Matching](hard/0044-wildcard-matching/solution.md) · [▶ animation](hard/0044-wildcard-matching/animation.html) | Hard | String, Dynamic Programming, Greedy, Recursion | Greedy two pointers, backtracking only to the most recent '*' |
| 45 | [Jump Game II](medium/0045-jump-game-ii/solution.md) | Medium | Array, Dynamic Programming, Greedy | Greedy level-by-level BFS over reachable index windows |
| 46 | [Permutations](medium/0046-permutations/solution.md) | Medium | Array, Backtracking | Backtracking with a used[] flag per position |
| 47 | [Permutations II](medium/0047-permutations-ii/solution.md) | Medium | Array, Backtracking, Sorting | Sort, then backtrack using equal values only in index order |
| 48 | [Rotate Image](medium/0048-rotate-image/solution.md) | Medium | Array, Math, Matrix | Transpose, then reverse each row (in place) |
| 49 | [Group Anagrams](medium/0049-group-anagrams/solution.md) | Medium | Array, Hash Table, String, Sorting | Hash map keyed by each word's sorted letters |
| 50 | [Pow(x, n)](medium/0050-powx-n/solution.md) | Medium | Math, Recursion | Binary exponentiation (repeated squaring), negative n via 1/x |
| 51 | [N-Queens](hard/0051-n-queens/solution.md) · [▶ animation](hard/0051-n-queens/animation.html) | Hard | Array, Backtracking, Algorithm X | Row-by-row backtracking with column and diagonal occupancy sets |
| 52 | [N-Queens II](hard/0052-n-queens-ii/solution.md) · [▶ animation](hard/0052-n-queens-ii/animation.html) | Hard | Backtracking, Algorithm X | Row-by-row backtracking with bitmasks for attacked columns and diagonals |
| 53 | [Maximum Subarray](medium/0053-maximum-subarray/solution.md) | Medium | Array, Divide and Conquer, Dynamic Programming | Kadane's algorithm: best sum of a run ending at each index |
| 54 | [Spiral Matrix](medium/0054-spiral-matrix/solution.md) | Medium | Array, Matrix, Simulation | Walk the outer ring with four shrinking boundaries |
| 55 | [Jump Game](medium/0055-jump-game/solution.md) | Medium | Array, Dynamic Programming, Greedy | Greedy scan tracking the farthest reachable index |
| 56 | [Merge Intervals](medium/0056-merge-intervals/solution.md) | Medium | Array, Sorting, Quicksort | Sort by start, then extend or open a new interval in one sweep |
| 57 | [Insert Interval](medium/0057-insert-interval/solution.md) | Medium | Array | Three-phase linear scan: copy before, absorb overlaps, copy after |
| 58 | [Length of Last Word](easy/0058-length-of-last-word/solution.md) | Easy | String | Scan from the end: skip trailing spaces, then count letters |
| 59 | [Spiral Matrix II](medium/0059-spiral-matrix-ii/solution.md) | Medium | Array, Matrix, Simulation | Fill ring by ring with four shrinking boundaries |
| 60 | [Permutation Sequence](hard/0060-permutation-sequence/solution.md) · [▶ animation](hard/0060-permutation-sequence/animation.html) | Hard | Math, Recursion | Factorial number system: pick each digit by dividing the rank by (n-1)! |
| 61 | [Rotate List](medium/0061-rotate-list/solution.md) | Medium | Linked List, Two Pointers | Measure length, reduce k mod length, cut at the new tail and relink |
| 62 | [Unique Paths](medium/0062-unique-paths/solution.md) | Medium | Math, Dynamic Programming, Combinatorics | Grid DP with a single rolling row: paths = from above + from the left |
| 63 | [Unique Paths II](medium/0063-unique-paths-ii/solution.md) | Medium | Array, Dynamic Programming, Matrix | Grid DP over one rolling row; blocked cells reset to zero |
| 64 | [Minimum Path Sum](medium/0064-minimum-path-sum/solution.md) | Medium | Array, Dynamic Programming, Matrix | Grid DP over one rolling row: min of top and left plus the cell |
| 65 | [Valid Number](hard/0065-valid-number/solution.md) · [▶ animation](hard/0065-valid-number/animation.html) | Hard | String | Single scan with flags for digit, dot and exponent |
| 66 | [Plus One](easy/0066-plus-one/solution.md) | Easy | Array, Math | Carry from the last digit; all nines grow by one digit |
| 67 | [Add Binary](medium/0067-add-binary/solution.md) | Medium | Math, String, Bit Manipulation, Simulation | Column addition from the right with a carry bit |
| 68 | [Text Justification](hard/0068-text-justification/solution.md) · [▶ animation](hard/0068-text-justification/animation.html) | Hard | Array, String, Simulation | Greedy line packing, then spread spaces with divmod (extra to the left) |
| 69 | [Sqrt(x)](easy/0069-sqrtx/solution.md) | Easy | Math, Binary Search, Newton's Method | Binary search for the largest r with r * r <= x |
| 70 | [Climbing Stairs](easy/0070-climbing-stairs/solution.md) · [▶ animation](easy/0070-climbing-stairs/animation.html) | Easy | Math, Dynamic Programming, Memoization | Fibonacci recurrence with two rolling variables |
| 71 | [Simplify Path](medium/0071-simplify-path/solution.md) | Medium | String, Stack | Split on slashes and keep a stack of directory names |
| 72 | [Edit Distance](medium/0072-edit-distance/solution.md) | Medium | String, Dynamic Programming | Levenshtein DP over prefixes, one rolling row |
| 73 | [Set Matrix Zeroes](medium/0073-set-matrix-zeroes/solution.md) | Medium | Array, Hash Table, Matrix | First row and column as zero markers (O(1) extra space) |
| 74 | [Search a 2D Matrix](medium/0074-search-a-2d-matrix/solution.md) | Medium | Array, Binary Search, Matrix | Binary search over the matrix read as one flat sorted array |
| 75 | [Sort Colors](medium/0075-sort-colors/solution.md) | Medium | Array, Two Pointers, Sorting, Quicksort, Bubble Sort | Dutch national flag: three-way partition in one pass |
| 76 | [Minimum Window Substring](hard/0076-minimum-window-substring/solution.md) · [▶ animation](hard/0076-minimum-window-substring/animation.html) | Hard | Hash Table, String, Sliding Window | Sliding window with a need-count table and a missing counter |
| 77 | [Combinations](medium/0077-combinations/solution.md) | Medium | Backtracking | Backtracking over increasing numbers, pruned when too few remain |
| 78 | [Subsets](medium/0078-subsets/solution.md) | Medium | Array, Backtracking, Bit Manipulation | Iterative doubling: copy every subset so far and add the next number |
| 79 | [Word Search](medium/0079-word-search/solution.md) | Medium | Array, String, Backtracking, Depth-First Search, Matrix | DFS backtracking from every cell, marking cells on the current path |
| 80 | [Remove Duplicates from Sorted Array II](medium/0080-remove-duplicates-from-sorted-array-ii/solution.md) | Medium | Array, Two Pointers | Read/write pointers: keep a value unless it equals the one two slots back |
| 81 | [Search in Rotated Sorted Array II](medium/0081-search-in-rotated-sorted-array-ii/solution.md) | Medium | Array, Binary Search | Binary search on the sorted half, shrinking both ends when duplicates hide it |
| 82 | [Remove Duplicates from Sorted List II](medium/0082-remove-duplicates-from-sorted-list-ii/solution.md) | Medium | Linked List, Two Pointers | Dummy head; unlink whole runs of repeated values |
| 83 | [Remove Duplicates from Sorted List](easy/0083-remove-duplicates-from-sorted-list/solution.md) | Easy | Linked List | Single pass, unlinking a node when it repeats its predecessor |
| 84 | [Largest Rectangle in Histogram](hard/0084-largest-rectangle-in-histogram/solution.md) · [▶ animation](hard/0084-largest-rectangle-in-histogram/animation.html) | Hard | Array, Stack, Monotonic Stack, Range Minimum/Maximum Query | Increasing monotonic stack; each popped bar's width runs between its smaller neighbours |
| 85 | [Maximal Rectangle](hard/0085-maximal-rectangle/solution.md) · [▶ animation](hard/0085-maximal-rectangle/animation.html) | Hard | Array, Dynamic Programming, Stack, Matrix, Monotonic Stack | Row-by-row column heights, then largest rectangle in a histogram per row |
| 86 | [Partition List](medium/0086-partition-list/solution.md) | Medium | Linked List, Two Pointers | Split into two dummy-headed lists (< x and >= x), then join them |
| 87 | [Scramble String](hard/0087-scramble-string/solution.md) · [▶ animation](hard/0087-scramble-string/animation.html) | Hard | String, Dynamic Programming | Interval DP over (length, start in s1, start in s2), trying every split kept or swapped |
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
| 101 | [Symmetric Tree](easy/0101-symmetric-tree/solution.md) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Walk mirrored pairs of nodes with a stack |
| 102 | [Binary Tree Level Order Traversal](medium/0102-binary-tree-level-order-traversal/solution.md) | Medium | Tree, Breadth-First Search, Binary Tree | BFS one level at a time |
| 103 | [Binary Tree Zigzag Level Order Traversal](medium/0103-binary-tree-zigzag-level-order-traversal/solution.md) | Medium | Tree, Breadth-First Search, Binary Tree | BFS by levels, reversing every other level's values |
| 104 | [Maximum Depth of Binary Tree](easy/0104-maximum-depth-of-binary-tree/solution.md) · [▶ animation](easy/0104-maximum-depth-of-binary-tree/animation.html) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | BFS counting levels |
| 105 | [Construct Binary Tree from Preorder and Inorder Traversal](medium/0105-construct-binary-tree-from-preorder-and-inorder-traversal/solution.md) | Medium | Array, Hash Table, Divide and Conquer, Tree, Binary Tree | Divide and conquer on index ranges with a value-to-inorder-index map |
| 106 | [Construct Binary Tree from Inorder and Postorder Traversal](medium/0106-construct-binary-tree-from-inorder-and-postorder-traversal/solution.md) | Medium | Array, Hash Table, Divide and Conquer, Tree, Binary Tree | Divide and conquer on index ranges with a value-to-inorder-index map |
| 107 | [Binary Tree Level Order Traversal II](medium/0107-binary-tree-level-order-traversal-ii/solution.md) | Medium | Tree, Breadth-First Search, Binary Tree | BFS by levels, then reverse the list of levels |
| 108 | [Convert Sorted Array to Binary Search Tree](easy/0108-convert-sorted-array-to-binary-search-tree/solution.md) | Easy | Array, Divide and Conquer, Tree, Binary Search Tree, Binary Tree | Divide and conquer: middle element as root |
| 109 | [Convert Sorted List to Binary Search Tree](medium/0109-convert-sorted-list-to-binary-search-tree/solution.md) | Medium | Linked List, Divide and Conquer, Tree, Binary Search Tree, Binary Tree | Inorder simulation: build the tree by position while walking the list once |
| 110 | [Balanced Binary Tree](easy/0110-balanced-binary-tree/solution.md) | Easy | Tree, Depth-First Search, Binary Tree | Post-order DFS computing heights bottom-up, stopping at the first imbalance |
| 111 | [Minimum Depth of Binary Tree](easy/0111-minimum-depth-of-binary-tree/solution.md) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Level-order BFS that stops at the first leaf |
| 112 | [Path Sum](easy/0112-path-sum/solution.md) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | DFS carrying the remaining sum down to each leaf |
| 113 | [Path Sum II](medium/0113-path-sum-ii/solution.md) | Medium | Backtracking, Tree, Depth-First Search, Binary Tree | DFS backtracking with one shared path list |
| 114 | [Flatten Binary Tree to Linked List](medium/0114-flatten-binary-tree-to-linked-list/solution.md) | Medium | Linked List, Stack, Tree, Depth-First Search, Binary Tree | Morris-style rewiring: splice the left subtree in before the right one |
| 115 | [Distinct Subsequences](hard/0115-distinct-subsequences/solution.md) · [▶ animation](hard/0115-distinct-subsequences/animation.html) | Hard | String, Dynamic Programming | Prefix-count DP on a 1D array, updated right to left |
| 116 | [Populating Next Right Pointers in Each Node](medium/0116-populating-next-right-pointers-in-each-node/solution.md) | Medium | Linked List, Tree, Depth-First Search, Breadth-First Search, Binary Tree | Level walk over next pointers already set, O(1) space |
| 117 | [Populating Next Right Pointers in Each Node II](medium/0117-populating-next-right-pointers-in-each-node-ii/solution.md) | Medium | Linked List, Tree, Depth-First Search, Breadth-First Search, Binary Tree | Level walk over next pointers, building the next level behind a dummy head |
| 118 | [Pascal's Triangle](easy/0118-pascals-triangle/solution.md) | Easy | Array, Dynamic Programming | Build each row from the previous one |
| 119 | [Pascal's Triangle II](easy/0119-pascals-triangle-ii/solution.md) | Easy | Array, Dynamic Programming | One array updated in place from right to left |
| 120 | [Triangle](medium/0120-triangle/solution.md) | Medium | Array, Dynamic Programming | Bottom-up DP from the last row, one row of memory |
| 121 | [Best Time to Buy and Sell Stock](easy/0121-best-time-to-buy-and-sell-stock/solution.md) · [▶ animation](easy/0121-best-time-to-buy-and-sell-stock/animation.html) | Easy | Array, Dynamic Programming | One pass tracking the running minimum price |
| 122 | [Best Time to Buy and Sell Stock II](medium/0122-best-time-to-buy-and-sell-stock-ii/solution.md) | Medium | Array, Dynamic Programming, Greedy | Greedy: sum every positive day-to-day difference |
| 123 | [Best Time to Buy and Sell Stock III](hard/0123-best-time-to-buy-and-sell-stock-iii/solution.md) · [▶ animation](hard/0123-best-time-to-buy-and-sell-stock-iii/animation.html) | Hard | Array, Dynamic Programming | State-machine DP with four running balances |
| 124 | [Binary Tree Maximum Path Sum](hard/0124-binary-tree-maximum-path-sum/solution.md) · [▶ animation](hard/0124-binary-tree-maximum-path-sum/animation.html) | Hard | Dynamic Programming, Tree, Depth-First Search, Binary Tree, DP on Trees | Post-order DFS: best downward gain per node, answer bends at some node |
| 125 | [Valid Palindrome](easy/0125-valid-palindrome/solution.md) · [▶ animation](easy/0125-valid-palindrome/animation.html) | Easy | Two Pointers, String | Two pointers skipping non-alphanumeric characters |
| 126 | [Word Ladder II](hard/0126-word-ladder-ii/solution.md) · [▶ animation](hard/0126-word-ladder-ii/animation.html) | Hard | Hash Table, String, Backtracking, Breadth-First Search, Bidirectional Search | Level BFS recording parents, then backtrack from the end word |
| 127 | [Word Ladder](hard/0127-word-ladder/solution.md) · [▶ animation](hard/0127-word-ladder/animation.html) | Hard | Hash Table, String, Breadth-First Search, Bidirectional Search | Bidirectional BFS over one-letter changes |
| 128 | [Longest Consecutive Sequence](medium/0128-longest-consecutive-sequence/solution.md) | Medium | Array, Hash Table, Union-Find | Hash set, counting runs only from their smallest value |
| 129 | [Sum Root to Leaf Numbers](medium/0129-sum-root-to-leaf-numbers/solution.md) | Medium | Tree, Depth-First Search, Binary Tree | DFS carrying the number built so far (value * 10 + digit) |
| 130 | [Surrounded Regions](medium/0130-surrounded-regions/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix | Flood fill from the border, then flip what was not reached |
| 131 | [Palindrome Partitioning](medium/0131-palindrome-partitioning/solution.md) | Medium | String, Dynamic Programming, Backtracking | Backtracking over cut points with a precomputed palindrome table |
| 132 | [Palindrome Partitioning II](hard/0132-palindrome-partitioning-ii/solution.md) · [▶ animation](hard/0132-palindrome-partitioning-ii/animation.html) | Hard | String, Dynamic Programming | Prefix DP on minimum cuts, palindromes found by expanding around centers |
| 133 | [Clone Graph](medium/0133-clone-graph/solution.md) | Medium | Hash Table, Depth-First Search, Breadth-First Search, Graph Theory | BFS with an original-to-copy hash map |
| 134 | [Gas Station](medium/0134-gas-station/solution.md) | Medium | Array, Greedy | Greedy single pass: reset the start when the tank goes negative |
| 135 | [Candy](hard/0135-candy/solution.md) · [▶ animation](hard/0135-candy/animation.html) | Hard | Array, Greedy | Two greedy passes, left-to-right then right-to-left |
| 136 | [Single Number](easy/0136-single-number/solution.md) · [▶ animation](easy/0136-single-number/animation.html) | Easy | Array, Bit Manipulation | XOR of all elements |
| 137 | [Single Number II](medium/0137-single-number-ii/solution.md) | Medium | Array, Bit Manipulation | Per-bit counting modulo 3 with two bit masks |
| 138 | [Copy List with Random Pointer](medium/0138-copy-list-with-random-pointer/solution.md) | Medium | Hash Table, Linked List | Interleave copies with originals, then split (O(1) extra space) |
| 139 | [Word Break](medium/0139-word-break/solution.md) | Medium | Array, Hash Table, String, Dynamic Programming, Trie, Memoization, Brute-Force Search | Prefix DP over end positions, trying each word length |
| 140 | [Word Break II](hard/0140-word-break-ii/solution.md) · [▶ animation](hard/0140-word-break-ii/animation.html) | Hard | Array, Hash Table, String, Dynamic Programming, Backtracking, Trie, Memoization | Backtracking with memoization on the suffix start index |
| 141 | [Linked List Cycle](easy/0141-linked-list-cycle/solution.md) · [▶ animation](easy/0141-linked-list-cycle/animation.html) | Easy | Hash Table, Linked List, Two Pointers, Floyd's Cycle Finding Algorithm | Floyd's slow and fast pointers |
| 142 | [Linked List Cycle II](medium/0142-linked-list-cycle-ii/solution.md) | Medium | Hash Table, Linked List, Two Pointers, Floyd's Cycle Finding Algorithm | Floyd's cycle detection, then a second walk from the head to the entry |
| 143 | [Reorder List](medium/0143-reorder-list/solution.md) | Medium | Linked List, Two Pointers, Stack, Recursion | Find the middle, reverse the second half, merge alternately |
| 144 | [Binary Tree Preorder Traversal](easy/0144-binary-tree-preorder-traversal/solution.md) | Easy | Stack, Tree, Depth-First Search, Binary Tree | Iterative DFS with an explicit stack (push right, then left) |
| 145 | [Binary Tree Postorder Traversal](easy/0145-binary-tree-postorder-traversal/solution.md) | Easy | Stack, Tree, Depth-First Search, Binary Tree | Iterative DFS with a stack and a last-visited pointer |
| 146 | [LRU Cache](medium/0146-lru-cache/solution.md) | Medium | Hash Table, Linked List, Design, Doubly-Linked List | Hash map plus doubly linked list ordered by recency |
| 147 | [Insertion Sort List](medium/0147-insertion-sort-list/solution.md) | Medium | Linked List, Sorting | Insertion sort with a dummy head and a sorted-tail shortcut |
| 148 | [Sort List](medium/0148-sort-list/solution.md) | Medium | Linked List, Two Pointers, Divide and Conquer, Sorting, Merge Sort | Bottom-up merge sort on the list (O(1) extra space) |
| 149 | [Max Points on a Line](hard/0149-max-points-on-a-line/solution.md) · [▶ animation](hard/0149-max-points-on-a-line/animation.html) | Hard | Array, Hash Table, Math, Geometry, Euclidean Algorithm, Greatest Common Divisor | Fix an anchor point and count reduced slopes in a hash map |
| 150 | [Evaluate Reverse Polish Notation](medium/0150-evaluate-reverse-polish-notation/solution.md) | Medium | Array, Math, Stack | Operand stack: pop two on each operator |
| 151 | [Reverse Words in a String](medium/0151-reverse-words-in-a-string/solution.md) | Medium | Two Pointers, String | Scan from the right, cutting out each word with two pointers |
| 152 | [Maximum Product Subarray](medium/0152-maximum-product-subarray/solution.md) | Medium | Array, Dynamic Programming | DP tracking both the largest and smallest product ending here |
| 153 | [Find Minimum in Rotated Sorted Array](medium/0153-find-minimum-in-rotated-sorted-array/solution.md) | Medium | Array, Binary Search | Binary search comparing the middle with the right end |
| 154 | [Find Minimum in Rotated Sorted Array II](hard/0154-find-minimum-in-rotated-sorted-array-ii/solution.md) · [▶ animation](hard/0154-find-minimum-in-rotated-sorted-array-ii/animation.html) | Hard | Array, Binary Search | Binary search against the right end, shrinking by one on ties |
| 155 | [Min Stack](medium/0155-min-stack/solution.md) | Medium | Stack, Design | Stack of (value, running minimum) pairs |
| 160 | [Intersection of Two Linked Lists](easy/0160-intersection-of-two-linked-lists/solution.md) | Easy | Hash Table, Linked List, Two Pointers | Two pointers that switch lists to cancel the length difference |
| 162 | [Find Peak Element](medium/0162-find-peak-element/solution.md) | Medium | Array, Binary Search | Binary search on the slope (compare mid with mid + 1) |
| 164 | [Maximum Gap](medium/0164-maximum-gap/solution.md) | Medium | Array, Sorting, Bucket Sort, Radix Sort, Pigeonhole Principle | Pigeonhole buckets keeping only each bucket's min and max |
| 165 | [Compare Version Numbers](medium/0165-compare-version-numbers/solution.md) | Medium | Two Pointers, String | Two pointers parsing one revision at a time |
| 166 | [Fraction to Recurring Decimal](medium/0166-fraction-to-recurring-decimal/solution.md) | Medium | Hash Table, Math, String | Long division, remembering where each remainder first appeared |
| 167 | [Two Sum II - Input Array Is Sorted](medium/0167-two-sum-ii-input-array-is-sorted/solution.md) | Medium | Array, Two Pointers, Binary Search | Two pointers moving inward from both ends |
| 168 | [Excel Sheet Column Title](easy/0168-excel-sheet-column-title/solution.md) | Easy | Math, String | Bijective base-26 conversion (subtract 1 before each digit) |
| 169 | [Majority Element](easy/0169-majority-element/solution.md) · [▶ animation](easy/0169-majority-element/animation.html) | Easy | Array, Hash Table, Divide and Conquer, Sorting, Counting, Boyer–Moore Majority Vote Algorithm | Boyer-Moore majority vote |
| 171 | [Excel Sheet Column Number](easy/0171-excel-sheet-column-number/solution.md) | Easy | Math, String | Horner's rule in bijective base 26 |
| 172 | [Factorial Trailing Zeroes](medium/0172-factorial-trailing-zeroes/solution.md) | Medium | Math | Count factors of 5 (Legendre's formula) |
| 173 | [Binary Search Tree Iterator](medium/0173-binary-search-tree-iterator/solution.md) | Medium | Stack, Tree, Design, Binary Search Tree, Binary Tree, Iterator | Controlled in-order traversal with an explicit stack |
| 174 | [Dungeon Game](hard/0174-dungeon-game/solution.md) · [▶ animation](hard/0174-dungeon-game/animation.html) | Hard | Array, Dynamic Programming, Matrix | Backward DP from the goal, one row of state |
| 179 | [Largest Number](medium/0179-largest-number/solution.md) | Medium | Array, String, Greedy, Sorting | Sort by the concatenation comparator a+b vs b+a |
| 187 | [Repeated DNA Sequences](medium/0187-repeated-dna-sequences/solution.md) | Medium | Hash Table, String, Bit Manipulation, Sliding Window, Rolling Hash, Hash Function, Z Algorithm, Boyer–Moore String-Search Algorithm | Sliding window with a 2-bit rolling encoding and hash sets |
| 188 | [Best Time to Buy and Sell Stock IV](hard/0188-best-time-to-buy-and-sell-stock-iv/solution.md) · [▶ animation](hard/0188-best-time-to-buy-and-sell-stock-iv/animation.html) | Hard | Array, Dynamic Programming | State-machine DP with k buy/sell pairs |
| 189 | [Rotate Array](medium/0189-rotate-array/solution.md) | Medium | Array, Math, Two Pointers | Three reversals in place |
| 190 | [Reverse Bits](easy/0190-reverse-bits/solution.md) | Easy | Divide and Conquer, Bit Manipulation | Shift bits out of n and into the result, 32 times |
| 191 | [Number of 1 Bits](easy/0191-number-of-1-bits/solution.md) | Easy | Divide and Conquer, Bit Manipulation | Clear the lowest set bit with n & (n - 1) until n is 0 |
| 198 | [House Robber](medium/0198-house-robber/solution.md) | Medium | Array, Dynamic Programming | Bottom-up DP keeping only the last two best totals |
| 199 | [Binary Tree Right Side View](medium/0199-binary-tree-right-side-view/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Binary Tree | BFS by level, keeping the last node of each level |
| 200 | [Number of Islands](medium/0200-number-of-islands/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix | Flood fill (iterative DFS) that sinks each island when first found |
| 201 | [Bitwise AND of Numbers Range](medium/0201-bitwise-and-of-numbers-range/solution.md) | Medium | Bit Manipulation | Common binary prefix of the two bounds |
| 202 | [Happy Number](easy/0202-happy-number/solution.md) | Easy | Hash Table, Math, Two Pointers, Floyd's Cycle Finding Algorithm | Floyd's cycle detection on the digit-square sequence |
| 203 | [Remove Linked List Elements](easy/0203-remove-linked-list-elements/solution.md) | Easy | Linked List, Recursion | Dummy head and a trailing pointer |
| 204 | [Count Primes](medium/0204-count-primes/solution.md) | Medium | Array, Math, Enumeration, Number Theory, Primality Test, Sieve Theory, Prime Number Sieve | Sieve of Eratosthenes starting each prime's sweep at its square |
| 205 | [Isomorphic Strings](easy/0205-isomorphic-strings/solution.md) | Easy | Hash Table, String | Two hash maps checking the character mapping in both directions |
| 206 | [Reverse Linked List](easy/0206-reverse-linked-list/solution.md) · [▶ animation](easy/0206-reverse-linked-list/animation.html) | Easy | Linked List, Recursion | Iterative pointer reversal with prev/cur |
| 207 | [Course Schedule](medium/0207-course-schedule/solution.md) | Medium | Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Directed Acyclic Graph | Kahn's topological sort (BFS on in-degrees) |
| 208 | [Implement Trie (Prefix Tree)](medium/0208-implement-trie-prefix-tree/solution.md) | Medium | Hash Table, String, Design, Trie | Trie of child links with an end-of-word flag |
| 209 | [Minimum Size Subarray Sum](medium/0209-minimum-size-subarray-sum/solution.md) | Medium | Array, Binary Search, Sliding Window, Prefix Sum | Variable-size sliding window |
| 210 | [Course Schedule II](medium/0210-course-schedule-ii/solution.md) | Medium | Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort | Kahn's topological sort (BFS on in-degrees) |
| 211 | [Design Add and Search Words Data Structure](medium/0211-design-add-and-search-words-data-structure/solution.md) | Medium | String, Depth-First Search, Design, Trie | Trie with depth-first search branching on wildcards |
| 212 | [Word Search II](hard/0212-word-search-ii/solution.md) · [▶ animation](hard/0212-word-search-ii/animation.html) | Hard | Array, String, Backtracking, Trie, Matrix | Trie-guided backtracking with branch pruning |
| 213 | [House Robber II](medium/0213-house-robber-ii/solution.md) | Medium | Array, Dynamic Programming | Linear house-robber DP run twice, excluding the first or the last house |
| 214 | [Shortest Palindrome](hard/0214-shortest-palindrome/solution.md) · [▶ animation](hard/0214-shortest-palindrome/animation.html) | Hard | String, Rolling Hash, String Matching, Hash Function, Manacher, Z Algorithm, Knuth–Morris–Pratt Algorithm | KMP failure function on s + '#' + reverse(s) |
| 215 | [Kth Largest Element in an Array](medium/0215-kth-largest-element-in-an-array/solution.md) | Medium | Array, Divide and Conquer, Sorting, Heap (Priority Queue), Quickselect | Quickselect with a random pivot and three-way partition |
| 216 | [Combination Sum III](medium/0216-combination-sum-iii/solution.md) | Medium | Array, Backtracking | Backtracking over increasing digits with sum pruning |
| 217 | [Contains Duplicate](easy/0217-contains-duplicate/solution.md) | Easy | Array, Hash Table, Sorting | Hash set of values seen so far |
| 218 | [The Skyline Problem](hard/0218-the-skyline-problem/solution.md) · [▶ animation](hard/0218-the-skyline-problem/animation.html) | Hard | Array, Divide and Conquer, Binary Indexed Tree, Segment Tree, Sweep Line, Sorting, Heap (Priority Queue), Ordered Set | Divide and conquer: merge two skylines like merge sort |
| 219 | [Contains Duplicate II](easy/0219-contains-duplicate-ii/solution.md) | Easy | Array, Hash Table, Sliding Window | Hash map of each value's latest index |
| 220 | [Contains Duplicate III](hard/0220-contains-duplicate-iii/solution.md) · [▶ animation](hard/0220-contains-duplicate-iii/animation.html) | Hard | Array, Sliding Window, Sorting, Bucket Sort, Ordered Set | Sliding window of value buckets of width valueDiff + 1 |
| 221 | [Maximal Square](medium/0221-maximal-square/solution.md) | Medium | Array, Dynamic Programming, Matrix | Bottom-up DP on the square ending at each cell, one rolling row |
| 222 | [Count Complete Tree Nodes](medium/0222-count-complete-tree-nodes/solution.md) | Medium | Binary Search, Bit Manipulation, Tree, Binary Tree | Compare subtree heights to skip a perfect half at each level |
| 223 | [Rectangle Area](medium/0223-rectangle-area/solution.md) | Medium | Math, Geometry | Inclusion-exclusion with the clamped overlap rectangle |
| 224 | [Basic Calculator](hard/0224-basic-calculator/solution.md) · [▶ animation](hard/0224-basic-calculator/animation.html) | Hard | Math, String, Stack, Recursion | Running sum with a stack saving (result, sign) at each parenthesis |
| 225 | [Implement Stack using Queues](easy/0225-implement-stack-using-queues/solution.md) | Easy | Stack, Design, Queue | Single queue rotated after each push |
| 226 | [Invert Binary Tree](easy/0226-invert-binary-tree/solution.md) · [▶ animation](easy/0226-invert-binary-tree/animation.html) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Swap the children of every node during a traversal |
| 227 | [Basic Calculator II](medium/0227-basic-calculator-ii/solution.md) | Medium | Math, String, Stack | One pass keeping the pending term instead of a stack |
| 228 | [Summary Ranges](easy/0228-summary-ranges/solution.md) | Easy | Array | Linear scan grouping runs of consecutive values |
| 229 | [Majority Element II](medium/0229-majority-element-ii/solution.md) | Medium | Array, Hash Table, Sorting, Counting, Boyer–Moore Majority Vote Algorithm | Boyer-Moore voting with two candidates, then a verification pass |
| 230 | [Kth Smallest Element in a BST](medium/0230-kth-smallest-element-in-a-bst/solution.md) | Medium | Tree, Depth-First Search, Binary Search Tree, Binary Tree | Iterative in-order traversal stopping at the k-th node |
| 231 | [Power of Two](easy/0231-power-of-two/solution.md) | Easy | Math, Bit Manipulation, Recursion | Single set bit check with n & (n - 1) |
| 232 | [Implement Queue using Stacks](easy/0232-implement-queue-using-stacks/solution.md) | Easy | Stack, Design, Queue | Inbox and outbox stacks, refill outbox only when empty |
| 233 | [Number of Digit One](hard/0233-number-of-digit-one/solution.md) · [▶ animation](hard/0233-number-of-digit-one/animation.html) | Hard | Math, Dynamic Programming, Recursion | Count ones per decimal position from the high, current and low parts |
| 234 | [Palindrome Linked List](easy/0234-palindrome-linked-list/solution.md) | Easy | Linked List, Two Pointers, Stack, Recursion | Fast/slow pointers to the middle, reverse the second half, compare |
| 235 | [Lowest Common Ancestor of a Binary Search Tree](medium/0235-lowest-common-ancestor-of-a-binary-search-tree/solution.md) | Medium | Tree, Depth-First Search, Binary Search Tree, Binary Tree, Binary Lifting, Lowest Common Ancestor | Walk down from the root until p and q fall on different sides |
| 236 | [Lowest Common Ancestor of a Binary Tree](medium/0236-lowest-common-ancestor-of-a-binary-tree/solution.md) | Medium | Tree, Depth-First Search, Binary Tree, Binary Lifting, Lowest Common Ancestor | Parent map from an iterative DFS, then intersect the ancestor chains |
| 237 | [Delete Node in a Linked List](medium/0237-delete-node-in-a-linked-list/solution.md) | Medium | Linked List | Copy the next node's value, then unlink the next node |
| 238 | [Product of Array Except Self](medium/0238-product-of-array-except-self/solution.md) | Medium | Array, Prefix Sum | Prefix and suffix products in two passes, no division |
| 239 | [Sliding Window Maximum](hard/0239-sliding-window-maximum/solution.md) · [▶ animation](hard/0239-sliding-window-maximum/animation.html) | Hard | Array, Queue, Sliding Window, Heap (Priority Queue), Monotonic Queue, Range Minimum/Maximum Query | Monotonic deque of indices with decreasing values |
| 240 | [Search a 2D Matrix II](medium/0240-search-a-2d-matrix-ii/solution.md) | Medium | Array, Binary Search, Divide and Conquer, Matrix | Staircase search from the top-right corner |
| 241 | [Different Ways to Add Parentheses](medium/0241-different-ways-to-add-parentheses/solution.md) | Medium | Math, String, Dynamic Programming, Recursion, Memoization, Bracket Sequences | Divide at each operator as the last one applied, memoised on token ranges |
| 242 | [Valid Anagram](easy/0242-valid-anagram/solution.md) | Easy | Hash Table, String, Sorting | Letter count array: add for one string, subtract for the other |
| 257 | [Binary Tree Paths](easy/0257-binary-tree-paths/solution.md) | Easy | String, Backtracking, Tree, Depth-First Search, Binary Tree | DFS carrying the path text, record it at each leaf |
| 258 | [Add Digits](easy/0258-add-digits/solution.md) | Easy | Math, Simulation, Number Theory | Digital root formula (mod 9) |
| 260 | [Single Number III](medium/0260-single-number-iii/solution.md) | Medium | Array, Bit Manipulation | XOR, then split by the lowest differing bit |
| 263 | [Ugly Number](easy/0263-ugly-number/solution.md) | Easy | Math | Divide out the factors 2, 3 and 5 |
| 264 | [Ugly Number II](medium/0264-ugly-number-ii/solution.md) | Medium | Hash Table, Math, Dynamic Programming, Heap (Priority Queue) | DP with three pointers merging the x2, x3, x5 sequences |
| 268 | [Missing Number](easy/0268-missing-number/solution.md) | Easy | Array, Hash Table, Math, Binary Search, Bit Manipulation, Sorting | XOR of indices and values |
| 273 | [Integer to English Words](hard/0273-integer-to-english-words/solution.md) · [▶ animation](hard/0273-integer-to-english-words/animation.html) | Hard | Math, String, Recursion | Split into 3-digit groups with scale words |
| 274 | [H-Index](medium/0274-h-index/solution.md) | Medium | Array, Sorting, Counting Sort | Counting sort with counts capped at n |
| 275 | [H-Index II](medium/0275-h-index-ii/solution.md) | Medium | Array, Binary Search | Binary search for the first i with citations[i] >= n - i |
| 278 | [First Bad Version](easy/0278-first-bad-version/solution.md) | Easy | Binary Search, Interactive | Binary search for the first true of a monotone predicate |
| 279 | [Perfect Squares](medium/0279-perfect-squares/solution.md) | Medium | Math, Dynamic Programming, Breadth-First Search, Knapsack Problem, Complete Knapsack | Bottom-up DP (complete knapsack over square numbers) |
| 282 | [Expression Add Operators](hard/0282-expression-add-operators/solution.md) · [▶ animation](hard/0282-expression-add-operators/animation.html) | Hard | Math, String, Backtracking | Backtracking that tracks the running value and the last term |
| 283 | [Move Zeroes](easy/0283-move-zeroes/solution.md) · [▶ animation](easy/0283-move-zeroes/animation.html) | Easy | Array, Two Pointers | Read/write pointers, swapping non-zeros forward |
| 284 | [Peeking Iterator](medium/0284-peeking-iterator/solution.md) | Medium | Array, Design, Iterator | Read one item ahead into a buffer |
| 287 | [Find the Duplicate Number](medium/0287-find-the-duplicate-number/solution.md) | Medium | Array, Two Pointers, Binary Search, Bit Manipulation, Pigeonhole Principle, Floyd's Cycle Finding Algorithm | Floyd's cycle detection on index -> value links |
| 289 | [Game of Life](medium/0289-game-of-life/solution.md) | Medium | Array, Matrix, Simulation | In-place simulation storing the next state in a second bit |
| 290 | [Word Pattern](easy/0290-word-pattern/solution.md) | Easy | Hash Table, String | Two hash maps enforcing a one-to-one mapping |
| 292 | [Nim Game](easy/0292-nim-game/solution.md) | Easy | Math, Brainteaser, Minimax, Game Theory, Nim Game, Impartial Game | Game theory: losing positions are multiples of 4 |
| 295 | [Find Median from Data Stream](hard/0295-find-median-from-data-stream/solution.md) · [▶ animation](hard/0295-find-median-from-data-stream/animation.html) | Hard | Two Pointers, Design, Sorting, Heap (Priority Queue), Data Stream | Two heaps: max-heap for the lower half, min-heap for the upper half |
| 297 | [Serialize and Deserialize Binary Tree](hard/0297-serialize-and-deserialize-binary-tree/solution.md) · [▶ animation](hard/0297-serialize-and-deserialize-binary-tree/animation.html) | Hard | String, Tree, Depth-First Search, Breadth-First Search, Design, Binary Tree | Level-order encoding with a null marker, rebuilt with a queue |
| 299 | [Bulls and Cows](medium/0299-bulls-and-cows/solution.md) | Medium | Hash Table, String, Counting | One pass with a signed digit balance |
| 300 | [Longest Increasing Subsequence](medium/0300-longest-increasing-subsequence/solution.md) | Medium | Array, Binary Search, Dynamic Programming, Longest Increasing Subsequence | Patience sorting: smallest tails plus binary search |
| 301 | [Remove Invalid Parentheses](hard/0301-remove-invalid-parentheses/solution.md) · [▶ animation](hard/0301-remove-invalid-parentheses/animation.html) | Hard | String, Backtracking, Breadth-First Search | Count the required removals, then backtrack keep/drop with a set |
| 303 | [Range Sum Query - Immutable](easy/0303-range-sum-query-immutable/solution.md) | Easy | Array, Design, Prefix Sum | Prefix sums; a range is a difference of two prefixes |
| 304 | [Range Sum Query 2D - Immutable](medium/0304-range-sum-query-2d-immutable/solution.md) | Medium | Array, Design, Matrix, Prefix Sum | 2D prefix sums with inclusion-exclusion |
| 306 | [Additive Number](medium/0306-additive-number/solution.md) | Medium | String, Backtracking | Try every length of the first two numbers, then the sequence is forced |
| 307 | [Range Sum Query - Mutable](medium/0307-range-sum-query-mutable/solution.md) | Medium | Array, Divide and Conquer, Design, Binary Indexed Tree, Segment Tree, Sqrt Decomposition | Fenwick tree (binary indexed tree) for point update and prefix sum |
| 309 | [Best Time to Buy and Sell Stock with Cooldown](medium/0309-best-time-to-buy-and-sell-stock-with-cooldown/solution.md) | Medium | Array, Dynamic Programming | State-machine DP (hold, sold, rest) |
| 310 | [Minimum Height Trees](medium/0310-minimum-height-trees/solution.md) | Medium | Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort | Trim leaves layer by layer (topological peeling) to reach the centre |
| 312 | [Burst Balloons](hard/0312-burst-balloons/solution.md) · [▶ animation](hard/0312-burst-balloons/animation.html) | Hard | Array, Dynamic Programming | Interval DP choosing the last balloon burst in each interval |
| 313 | [Super Ugly Number](medium/0313-super-ugly-number/solution.md) | Medium | Array, Math, Dynamic Programming | One pointer per prime merging the sorted multiples (k-way merge DP) |
| 315 | [Count of Smaller Numbers After Self](hard/0315-count-of-smaller-numbers-after-self/solution.md) · [▶ animation](hard/0315-count-of-smaller-numbers-after-self/animation.html) | Hard | Array, Binary Search, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Ordered Set, Treap | Right-to-left scan with a Fenwick tree over compressed values |
| 316 | [Remove Duplicate Letters](medium/0316-remove-duplicate-letters/solution.md) | Medium | String, Stack, Greedy, Monotonic Stack | Greedy monotonic stack using each letter's last occurrence |
| 318 | [Maximum Product of Word Lengths](medium/0318-maximum-product-of-word-lengths/solution.md) | Medium | Array, String, Bit Manipulation | 26-bit letter masks; disjoint words have AND equal to 0 |
| 319 | [Bulb Switcher](medium/0319-bulb-switcher/solution.md) | Medium | Math, Brainteaser | Count perfect squares: answer is the integer square root of n |
| 321 | [Create Maximum Number](hard/0321-create-maximum-number/solution.md) · [▶ animation](hard/0321-create-maximum-number/animation.html) | Hard | Array, Two Pointers, Stack, Greedy, Monotonic Stack | Split k, monotonic-stack pick, greedy suffix merge |
| 322 | [Coin Change](medium/0322-coin-change/solution.md) | Medium | Array, Dynamic Programming, Breadth-First Search, Knapsack Problem, Complete Knapsack | Bottom-up DP over amounts (unbounded knapsack) |
| 324 | [Wiggle Sort II](medium/0324-wiggle-sort-ii/solution.md) | Medium | Array, Divide and Conquer, Greedy, Sorting, Quickselect | Sort, then interleave both halves in reverse |
| 326 | [Power of Three](easy/0326-power-of-three/solution.md) | Easy | Math, Recursion | Divisor of the largest 32-bit power of three |
| 327 | [Count of Range Sum](hard/0327-count-of-range-sum/solution.md) · [▶ animation](hard/0327-count-of-range-sum/animation.html) | Hard | Array, Binary Search, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Ordered Set, Treap | Merge sort on prefix sums, counting across halves |
| 328 | [Odd Even Linked List](medium/0328-odd-even-linked-list/solution.md) | Medium | Linked List | Two interleaved chains, then link odd tail to even head |
| 329 | [Longest Increasing Path in a Matrix](hard/0329-longest-increasing-path-in-a-matrix/solution.md) · [▶ animation](hard/0329-longest-increasing-path-in-a-matrix/animation.html) | Hard | Array, Dynamic Programming, Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Memoization, Matrix, Directed Acyclic Graph | Topological sort by layers on the cell DAG |
| 330 | [Patching Array](hard/0330-patching-array/solution.md) · [▶ animation](hard/0330-patching-array/animation.html) | Hard | Array, Greedy | Greedy reach of covered sums [1, miss) |
| 331 | [Verify Preorder Serialization of a Binary Tree](medium/0331-verify-preorder-serialization-of-a-binary-tree/solution.md) | Medium | String, Stack, Tree, Binary Tree | Count open child slots |
| 332 | [Reconstruct Itinerary](hard/0332-reconstruct-itinerary/solution.md) · [▶ animation](hard/0332-reconstruct-itinerary/animation.html) | Hard | Array, String, Depth-First Search, Graph Theory, Sorting, Heap (Priority Queue), Eulerian Circuit, Eulerian Path, Semi-Eulerian Graph | Hierholzer's Eulerian path with sorted adjacency |
| 334 | [Increasing Triplet Subsequence](medium/0334-increasing-triplet-subsequence/solution.md) | Medium | Array, Greedy, Longest Increasing Subsequence | Greedy: track smallest first and second |
| 335 | [Self Crossing](hard/0335-self-crossing/solution.md) · [▶ animation](hard/0335-self-crossing/animation.html) | Hard | Array, Math, Geometry | Check the three local crossing patterns |
| 336 | [Palindrome Pairs](hard/0336-palindrome-pairs/solution.md) · [▶ animation](hard/0336-palindrome-pairs/animation.html) | Hard | Array, Hash Table, String, Trie, Hash Function | Hash map of reversed words, split each word at every cut |
| 337 | [House Robber III](medium/0337-house-robber-iii/solution.md) | Medium | Dynamic Programming, Tree, Depth-First Search, Binary Tree, DP on Trees | Post-order tree DP returning (take, skip) per node |
| 338 | [Counting Bits](easy/0338-counting-bits/solution.md) | Easy | Dynamic Programming, Bit Manipulation | DP on bits: bits(i) = bits(i >> 1) + (i & 1) |
| 341 | [Flatten Nested List Iterator](medium/0341-flatten-nested-list-iterator/solution.md) | Medium | Stack, Tree, Depth-First Search, Design, Queue, Iterator | Lazy DFS with an explicit stack of (list, index) frames |
| 342 | [Power of Four](easy/0342-power-of-four/solution.md) | Easy | Math, Bit Manipulation, Recursion | Single set bit at an even position (bit mask 0x55555555) |
| 343 | [Integer Break](medium/0343-integer-break/solution.md) | Medium | Math, Dynamic Programming | Greedy split into as many 3s as possible (derived from the DP) |
| 344 | [Reverse String](easy/0344-reverse-string/solution.md) | Easy | Two Pointers, String | Two pointers swapping from both ends |
| 345 | [Reverse Vowels of a String](easy/0345-reverse-vowels-of-a-string/solution.md) | Easy | Two Pointers, String | Two pointers that skip non-vowels and swap vowels |
| 347 | [Top K Frequent Elements](medium/0347-top-k-frequent-elements/solution.md) | Medium | Array, Hash Table, Divide and Conquer, Sorting, Heap (Priority Queue), Bucket Sort, Counting, Quickselect | Count with a hash map, then bucket sort by frequency |
| 349 | [Intersection of Two Arrays](easy/0349-intersection-of-two-arrays/solution.md) | Easy | Array, Hash Table, Two Pointers, Binary Search, Sorting | Hash set of one array, remove on first match |
| 350 | [Intersection of Two Arrays II](easy/0350-intersection-of-two-arrays-ii/solution.md) | Easy | Array, Hash Table, Two Pointers, Binary Search, Sorting | Count the shorter array, consume counts while scanning the other |
| 352 | [Data Stream as Disjoint Intervals](hard/0352-data-stream-as-disjoint-intervals/solution.md) · [▶ animation](hard/0352-data-stream-as-disjoint-intervals/animation.html) | Hard | Hash Table, Binary Search, Union-Find, Design, Data Stream, Ordered Set | Sorted list of disjoint intervals, binary search and merge with neighbours |
| 354 | [Russian Doll Envelopes](hard/0354-russian-doll-envelopes/solution.md) · [▶ animation](hard/0354-russian-doll-envelopes/animation.html) | Hard | Array, Binary Search, Dynamic Programming, Sorting, Longest Increasing Subsequence | Sort by width asc / height desc, then LIS on heights with binary search |
| 355 | [Design Twitter](medium/0355-design-twitter/solution.md) | Medium | Hash Table, Linked List, Design, Heap (Priority Queue) | Per-user timestamped tweet lists merged with a max-heap (k-way merge) |
| 357 | [Count Numbers with Unique Digits](medium/0357-count-numbers-with-unique-digits/solution.md) | Medium | Math, Dynamic Programming, Backtracking | Counting by length: 9 * 9 * 8 * ... per number of digits |
| 363 | [Max Sum of Rectangle No Larger Than K](hard/0363-max-sum-of-rectangle-no-larger-than-k/solution.md) · [▶ animation](hard/0363-max-sum-of-rectangle-no-larger-than-k/animation.html) | Hard | Array, Binary Search, Matrix, Prefix Sum, Ordered Set | Row band compression + sorted prefix sums with binary search |
| 365 | [Water and Jug Problem](medium/0365-water-and-jug-problem/solution.md) | Medium | Math, Depth-First Search, Breadth-First Search, Bézout's Lemma, Euclidean Algorithm, Greatest Common Divisor, Extended Euclidean Algorithm | Bézout's lemma: target must be a multiple of gcd and fit in both jugs |
| 367 | [Valid Perfect Square](easy/0367-valid-perfect-square/solution.md) | Easy | Math, Binary Search | Binary search on the root |
| 368 | [Largest Divisible Subset](medium/0368-largest-divisible-subset/solution.md) | Medium | Array, Math, Dynamic Programming, Sorting | Sort + LIS-style DP with parent pointers |
| 371 | [Sum of Two Integers](medium/0371-sum-of-two-integers/solution.md) | Medium | Math, Bit Manipulation | XOR for the sum, AND-shift for the carry |
| 372 | [Super Pow](medium/0372-super-pow/solution.md) | Medium | Math, Divide and Conquer, Euler's Totient Function, Euler's Theorem | Modular exponentiation digit by digit (Horner on the exponent) |
| 373 | [Find K Pairs with Smallest Sums](medium/0373-find-k-pairs-with-smallest-sums/solution.md) | Medium | Array, Heap (Priority Queue) | K-way merge with a min-heap |
| 374 | [Guess Number Higher or Lower](easy/0374-guess-number-higher-or-lower/solution.md) | Easy | Binary Search, Interactive | Binary search on a three-way answer |
| 375 | [Guess Number Higher or Lower II](medium/0375-guess-number-higher-or-lower-ii/solution.md) | Medium | Math, Dynamic Programming, Minimax, Game Theory | Interval DP with minimax |
| 376 | [Wiggle Subsequence](medium/0376-wiggle-subsequence/solution.md) | Medium | Array, Dynamic Programming, Greedy | Two-state DP (last step up / down) in O(1) space |
| 377 | [Combination Sum IV](medium/0377-combination-sum-iv/solution.md) | Medium | Array, Dynamic Programming | Bottom-up DP over the target, counting ordered sequences |
| 378 | [Kth Smallest Element in a Sorted Matrix](medium/0378-kth-smallest-element-in-a-sorted-matrix/solution.md) | Medium | Array, Binary Search, Sorting, Heap (Priority Queue), Matrix | Binary search on the value + staircase count |
| 380 | [Insert Delete GetRandom O(1)](medium/0380-insert-delete-getrandom-o1/solution.md) | Medium | Array, Hash Table, Math, Design, Randomized | Array plus value-to-index map, swap with last on delete |
| 381 | [Insert Delete GetRandom O(1) - Duplicates allowed](hard/0381-insert-delete-getrandom-o1-duplicates-allowed/solution.md) · [▶ animation](hard/0381-insert-delete-getrandom-o1-duplicates-allowed/animation.html) | Hard | Array, Hash Table, Math, Design, Randomized | Array plus value-to-index-set map, swap with last on delete |
| 382 | [Linked List Random Node](medium/0382-linked-list-random-node/solution.md) | Medium | Linked List, Math, Reservoir Sampling, Randomized | Reservoir sampling (keep the k-th item with probability 1/k) |
| 383 | [Ransom Note](easy/0383-ransom-note/solution.md) | Easy | Hash Table, String, Counting | Letter counting with a 26-slot array |
| 384 | [Shuffle an Array](medium/0384-shuffle-an-array/solution.md) | Medium | Array, Math, Design, Randomized | Fisher-Yates shuffle |
| 385 | [Mini Parser](medium/0385-mini-parser/solution.md) | Medium | String, Stack, Depth-First Search | Stack of open lists while scanning the string |
| 386 | [Lexicographical Numbers](medium/0386-lexicographical-numbers/solution.md) | Medium | Depth-First Search, Trie | Iterative pre-order walk of the implicit digit trie |
| 387 | [First Unique Character in a String](easy/0387-first-unique-character-in-a-string/solution.md) | Easy | Hash Table, String, Queue, Counting | Two passes with a letter count |
| 388 | [Longest Absolute File Path](medium/0388-longest-absolute-file-path/solution.md) | Medium | String, Stack, Depth-First Search | Stack of path lengths indexed by depth |
| 389 | [Find the Difference](easy/0389-find-the-difference/solution.md) | Easy | Hash Table, String, Bit Manipulation, Sorting | XOR of all character codes |
| 390 | [Elimination Game](medium/0390-elimination-game/solution.md) | Medium | Math, Recursion | Track the head of an arithmetic sequence |
| 391 | [Perfect Rectangle](hard/0391-perfect-rectangle/solution.md) · [▶ animation](hard/0391-perfect-rectangle/animation.html) | Hard | Array, Hash Table, Math, Geometry, Sweep Line | Area sum plus odd-corner set |
| 392 | [Is Subsequence](easy/0392-is-subsequence/solution.md) | Easy | Two Pointers, String, Dynamic Programming | Greedy two pointers |
| 393 | [UTF-8 Validation](medium/0393-utf-8-validation/solution.md) | Medium | Array, Bit Manipulation | Count pending continuation bytes with bit masks |
| 394 | [Decode String](medium/0394-decode-string/solution.md) | Medium | String, Stack, Recursion | Stack of (prefix, count) frames |
| 395 | [Longest Substring with At Least K Repeating Characters](medium/0395-longest-substring-with-at-least-k-repeating-characters/solution.md) | Medium | Hash Table, String, Divide and Conquer, Sliding Window | Divide and conquer on letters that occur fewer than k times |
| 396 | [Rotate Function](medium/0396-rotate-function/solution.md) | Medium | Array, Math, Dynamic Programming | Recurrence between consecutive rotations |
| 397 | [Integer Replacement](medium/0397-integer-replacement/solution.md) | Medium | Dynamic Programming, Greedy, Bit Manipulation, Memoization | Greedy on the last two bits |
| 398 | [Random Pick Index](medium/0398-random-pick-index/solution.md) | Medium | Hash Table, Math, Reservoir Sampling, Randomized | Value-to-indexes hash map (reservoir sampling as the O(1)-memory variant) |
| 399 | [Evaluate Division](medium/0399-evaluate-division/solution.md) | Medium | Array, String, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Shortest Path, Bellman–Ford Algorithm, Floyd–Warshall Algorithm | Weighted union-find (ratio to root) |
| 400 | [Nth Digit](medium/0400-nth-digit/solution.md) | Medium | Math, Binary Search | Skip blocks of equal-length numbers |
| 401 | [Binary Watch](easy/0401-binary-watch/solution.md) | Easy | Backtracking, Bit Manipulation | Enumerate all times and count set bits |
| 402 | [Remove K Digits](medium/0402-remove-k-digits/solution.md) | Medium | String, Stack, Greedy, Monotonic Stack | Greedy monotonic increasing stack |
| 403 | [Frog Jump](hard/0403-frog-jump/solution.md) · [▶ animation](hard/0403-frog-jump/animation.html) | Hard | Array, Dynamic Programming | DP over (stone, last jump) with hash sets |
| 404 | [Sum of Left Leaves](easy/0404-sum-of-left-leaves/solution.md) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | DFS carrying an is-left-child flag |
| 405 | [Convert a Number to Hexadecimal](easy/0405-convert-a-number-to-hexadecimal/solution.md) | Easy | Math, String, Bit Manipulation | Read 4 bits at a time from the unsigned 32-bit value |
| 406 | [Queue Reconstruction by Height](medium/0406-queue-reconstruction-by-height/solution.md) | Medium | Array, Binary Indexed Tree, Segment Tree, Sorting | Sort tallest first, insert at index k |
| 407 | [Trapping Rain Water II](hard/0407-trapping-rain-water-ii/solution.md) · [▶ animation](hard/0407-trapping-rain-water-ii/animation.html) | Hard | Array, Breadth-First Search, Heap (Priority Queue), Matrix | Min-heap flood fill from the border inward |
| 409 | [Longest Palindrome](easy/0409-longest-palindrome/solution.md) | Easy | Hash Table, String, Greedy | Count letters, use all pairs plus one center |
| 410 | [Split Array Largest Sum](hard/0410-split-array-largest-sum/solution.md) · [▶ animation](hard/0410-split-array-largest-sum/animation.html) | Hard | Array, Binary Search, Dynamic Programming, Greedy, Prefix Sum | Binary search on the answer with a greedy check |
| 412 | [Fizz Buzz](easy/0412-fizz-buzz/solution.md) | Easy | Math, String, Simulation | Simulation by concatenating labels |
| 413 | [Arithmetic Slices](medium/0413-arithmetic-slices/solution.md) | Medium | Array, Dynamic Programming, Sliding Window | DP on slices ending at each index |
| 414 | [Third Maximum Number](easy/0414-third-maximum-number/solution.md) | Easy | Array, Sorting | One pass keeping the top three distinct values |
| 415 | [Add Strings](easy/0415-add-strings/solution.md) | Easy | Math, String, Simulation | Digit-by-digit addition with carry |
| 416 | [Partition Equal Subset Sum](medium/0416-partition-equal-subset-sum/solution.md) | Medium | Array, Dynamic Programming, Knapsack Problem, 0-1 Knapsack | 0/1 knapsack subset-sum DP on one array |
| 417 | [Pacific Atlantic Water Flow](medium/0417-pacific-atlantic-water-flow/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Matrix | Reverse DFS uphill from each ocean, then intersect |
| 419 | [Battleships in a Board](medium/0419-battleships-in-a-board/solution.md) | Medium | Array, Depth-First Search, Matrix | Count ship heads in one pass |
| 420 | [Strong Password Checker](hard/0420-strong-password-checker/solution.md) · [▶ animation](hard/0420-strong-password-checker/animation.html) | Hard | String, Greedy, Heap (Priority Queue) | Case analysis on length with greedy deletions on runs by length mod 3 |
| 421 | [Maximum XOR of Two Numbers in an Array](medium/0421-maximum-xor-of-two-numbers-in-an-array/solution.md) | Medium | Array, Hash Table, Bit Manipulation, Trie | Greedy bit by bit with a hash set of prefixes |
| 423 | [Reconstruct Original Digits from English](medium/0423-reconstruct-original-digits-from-english/solution.md) | Medium | Hash Table, Math, String | Letter counting with letters unique to each digit word |
| 424 | [Longest Repeating Character Replacement](medium/0424-longest-repeating-character-replacement/solution.md) | Medium | Hash Table, String, Sliding Window | Sliding window that never shrinks, tracking the top letter count |
| 427 | [Construct Quad Tree](medium/0427-construct-quad-tree/solution.md) | Medium | Array, Divide and Conquer, Tree, Matrix | Divide and conquer, merging four equal leaves bottom-up |
| 429 | [N-ary Tree Level Order Traversal](medium/0429-n-ary-tree-level-order-traversal/solution.md) | Medium | Tree, Breadth-First Search | BFS one level at a time |
| 430 | [Flatten a Multilevel Doubly Linked List](medium/0430-flatten-a-multilevel-doubly-linked-list/solution.md) | Medium | Linked List, Depth-First Search, Doubly-Linked List | Splice each child level in place while walking (O(1) extra space) |
| 432 | [All O`one Data Structure](hard/0432-all-oone-data-structure/solution.md) · [▶ animation](hard/0432-all-oone-data-structure/animation.html) | Hard | Hash Table, Linked List, Design, Doubly-Linked List | Hash map into a doubly linked list of count buckets |
| 433 | [Minimum Genetic Mutation](medium/0433-minimum-genetic-mutation/solution.md) | Medium | Hash Table, String, Breadth-First Search, Bidirectional Search | Level-by-level BFS over one-letter changes |
| 434 | [Number of Segments in a String](easy/0434-number-of-segments-in-a-string/solution.md) | Easy | String | Count positions where a segment starts |
| 435 | [Non-overlapping Intervals](medium/0435-non-overlapping-intervals/solution.md) | Medium | Array, Dynamic Programming, Greedy, Sorting | Greedy: sort by end, keep the earliest-ending compatible interval |
| 436 | [Find Right Interval](medium/0436-find-right-interval/solution.md) | Medium | Array, Binary Search, Sorting | Sort starts with indices, binary search each end |
| 437 | [Path Sum III](medium/0437-path-sum-iii/solution.md) | Medium | Tree, Depth-First Search, Binary Tree | DFS with a hash map of prefix sums on the current path |
| 438 | [Find All Anagrams in a String](medium/0438-find-all-anagrams-in-a-string/solution.md) | Medium | Hash Table, String, Sliding Window | Fixed-size sliding window with a count of matched letters |
| 440 | [K-th Smallest in Lexicographical Order](hard/0440-k-th-smallest-in-lexicographical-order/solution.md) · [▶ animation](hard/0440-k-th-smallest-in-lexicographical-order/animation.html) | Hard | Trie | Walk an implicit denary trie, skipping whole subtrees by size |
| 441 | [Arranging Coins](easy/0441-arranging-coins/solution.md) | Easy | Math, Binary Search | Binary search on the number of full rows |
| 442 | [Find All Duplicates in an Array](medium/0442-find-all-duplicates-in-an-array/solution.md) | Medium | Array, Hash Table, Sorting | Mark seen values by flipping the sign at index value - 1 |
| 443 | [String Compression](medium/0443-string-compression/solution.md) | Medium | Two Pointers, String | Read and write pointers over runs, in place |
| 445 | [Add Two Numbers II](medium/0445-add-two-numbers-ii/solution.md) | Medium | Linked List, Math, Stack | Stacks to add from the least significant digit, prepend result nodes |
| 446 | [Arithmetic Slices II - Subsequence](hard/0446-arithmetic-slices-ii-subsequence/solution.md) · [▶ animation](hard/0446-arithmetic-slices-ii-subsequence/animation.html) | Hard | Array, Dynamic Programming | DP over (end index, difference) with hash maps |
| 447 | [Number of Boomerangs](medium/0447-number-of-boomerangs/solution.md) | Medium | Array, Hash Table, Math | Hash map of squared distances per anchor point |
| 448 | [Find All Numbers Disappeared in an Array](easy/0448-find-all-numbers-disappeared-in-an-array/solution.md) | Easy | Array, Hash Table | In-place sign marking |
| 449 | [Serialize and Deserialize BST](medium/0449-serialize-and-deserialize-bst/solution.md) | Medium | String, Tree, Depth-First Search, Breadth-First Search, Design, Binary Search Tree, Binary Tree | Preorder encoding rebuilt with value bounds |
| 450 | [Delete Node in a BST](medium/0450-delete-node-in-a-bst/solution.md) | Medium | Tree, Binary Search Tree, Binary Tree | Iterative BST search, replace with in-order successor |
| 451 | [Sort Characters By Frequency](medium/0451-sort-characters-by-frequency/solution.md) | Medium | Hash Table, String, Sorting, Heap (Priority Queue), Bucket Sort, Counting | Counting and bucket sort by frequency |
| 452 | [Minimum Number of Arrows to Burst Balloons](medium/0452-minimum-number-of-arrows-to-burst-balloons/solution.md) | Medium | Array, Greedy, Sorting | Greedy by earliest end after sorting |
| 453 | [Minimum Moves to Equal Array Elements](medium/0453-minimum-moves-to-equal-array-elements/solution.md) | Medium | Array, Math | Math: raise n-1 equals lower one |
| 454 | [4Sum II](medium/0454-4sum-ii/solution.md) | Medium | Array, Hash Table | Hash map of pair sums (meet in the middle) |
| 455 | [Assign Cookies](easy/0455-assign-cookies/solution.md) | Easy | Array, Two Pointers, Greedy, Sorting, Quicksort | Greedy two pointers after sorting |
| 456 | [132 Pattern](medium/0456-132-pattern/solution.md) | Medium | Array, Binary Search, Stack, Monotonic Stack, Ordered Set | Monotonic stack from the right |
| 457 | [Circular Array Loop](medium/0457-circular-array-loop/solution.md) | Medium | Array, Hash Table, Two Pointers, Floyd's Cycle Finding Algorithm | Floyd cycle detection with direction check |
| 458 | [Poor Pigs](hard/0458-poor-pigs/solution.md) · [▶ animation](hard/0458-poor-pigs/animation.html) | Hard | Math, Dynamic Programming, Combinatorics | Math: each pig is a base-(T+1) digit |
| 459 | [Repeated Substring Pattern](easy/0459-repeated-substring-pattern/solution.md) | Easy | String, String Matching, Z Algorithm, Knuth–Morris–Pratt Algorithm | KMP prefix function |
| 460 | [LFU Cache](hard/0460-lfu-cache/solution.md) · [▶ animation](hard/0460-lfu-cache/animation.html) | Hard | Hash Table, Linked List, Design, Doubly-Linked List | Hash maps of key nodes and frequency lists |
| 461 | [Hamming Distance](easy/0461-hamming-distance/solution.md) | Easy | Bit Manipulation | XOR and bit count |
| 462 | [Minimum Moves to Equal Array Elements II](medium/0462-minimum-moves-to-equal-array-elements-ii/solution.md) | Medium | Array, Math, Sorting | Sort and move everything to the median |
| 463 | [Island Perimeter](easy/0463-island-perimeter/solution.md) | Easy | Array, Depth-First Search, Breadth-First Search, Matrix | Count land cells and shared edges |
| 464 | [Can I Win](medium/0464-can-i-win/solution.md) | Medium | Math, Dynamic Programming, Bit Manipulation, Memoization, Game Theory, Bitmask | Minimax over a bitmask of used numbers with memoization |
| 466 | [Count The Repetitions](hard/0466-count-the-repetitions/solution.md) · [▶ animation](hard/0466-count-the-repetitions/animation.html) | Hard | Two Pointers, String, Dynamic Programming | Greedy matching with cycle detection on the position in s2 |
| 467 | [Unique Substrings in Wraparound String](medium/0467-unique-substrings-in-wraparound-string/solution.md) | Medium | String, Dynamic Programming | Longest consecutive run ending at each letter |
| 468 | [Validate IP Address](medium/0468-validate-ip-address/solution.md) | Medium | String | Split on the separator and check each part |
| 470 | [Implement Rand10() Using Rand7()](medium/0470-implement-rand10-using-rand7/solution.md) | Medium | Math, Rejection Sampling, Randomized, Probability and Statistics | Rejection sampling on a 7 x 7 grid, reusing the rejected remainder |
| 472 | [Concatenated Words](hard/0472-concatenated-words/solution.md) · [▶ animation](hard/0472-concatenated-words/animation.html) | Hard | Array, String, Dynamic Programming, Depth-First Search, Trie, Sorting | Sort by length, then word-break DP against shorter words |
| 473 | [Matchsticks to Square](medium/0473-matchsticks-to-square/solution.md) | Medium | Array, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask | Backtracking into four sides, longest sticks first, skipping equal sides |
| 474 | [Ones and Zeroes](medium/0474-ones-and-zeroes/solution.md) | Medium | Array, String, Dynamic Programming, Knapsack Problem, 0-1 Knapsack | 0/1 knapsack with two capacities |
| 475 | [Heaters](medium/0475-heaters/solution.md) | Medium | Array, Two Pointers, Binary Search, Sorting | Sort both lists, two pointers to the nearest heater |
| 476 | [Number Complement](easy/0476-number-complement/solution.md) | Easy | Bit Manipulation | XOR with an all-ones mask of the same width |
| 477 | [Total Hamming Distance](medium/0477-total-hamming-distance/solution.md) | Medium | Array, Math, Bit Manipulation | Count ones per bit position |
| 478 | [Generate Random Point in a Circle](medium/0478-generate-random-point-in-a-circle/solution.md) | Medium | Math, Geometry, Rejection Sampling, Randomized | Polar sampling with distance r * sqrt(u) (inverse transform) |
| 479 | [Largest Palindrome Product](hard/0479-largest-palindrome-product/solution.md) · [▶ animation](hard/0479-largest-palindrome-product/animation.html) | Hard | Math, Enumeration | Enumerate palindromes from the top and solve a quadratic for the factors |
| 480 | [Sliding Window Median](hard/0480-sliding-window-median/solution.md) · [▶ animation](hard/0480-sliding-window-median/animation.html) | Hard | Array, Hash Table, Sliding Window, Heap (Priority Queue), Treap | Two heaps with lazy deletion |
| 481 | [Magical String](medium/0481-magical-string/solution.md) | Medium | Two Pointers, String | Generate the string with a read pointer and a write end |
| 482 | [License Key Formatting](easy/0482-license-key-formatting/solution.md) | Easy | String | Strip dashes, then group from the right |
| 483 | [Smallest Good Base](hard/0483-smallest-good-base/solution.md) · [▶ animation](hard/0483-smallest-good-base/animation.html) | Hard | Math, Binary Search | Try each digit count, binary search the base |
| 485 | [Max Consecutive Ones](easy/0485-max-consecutive-ones/solution.md) | Easy | Array | Single pass counting the current run |
| 486 | [Predict the Winner](medium/0486-predict-the-winner/solution.md) | Medium | Array, Math, Dynamic Programming, Recursion, Minimax, Game Theory, Zero-Sum Game | Interval DP on score difference |
| 488 | [Zuma Game](hard/0488-zuma-game/solution.md) · [▶ animation](hard/0488-zuma-game/animation.html) | Hard | String, Dynamic Programming, Stack, Breadth-First Search, Memoization | BFS over board states with pruned insertions |
| 491 | [Non-decreasing Subsequences](medium/0491-non-decreasing-subsequences/solution.md) | Medium | Array, Hash Table, Backtracking, Bit Manipulation | Backtracking with a per-level used set |
| 492 | [Construct the Rectangle](easy/0492-construct-the-rectangle/solution.md) | Easy | Math | Scan widths down from the square root |
| 493 | [Reverse Pairs](hard/0493-reverse-pairs/solution.md) · [▶ animation](hard/0493-reverse-pairs/animation.html) | Hard | Array, Binary Search, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Ordered Set, Treap | Merge sort counting across halves |
| 494 | [Target Sum](medium/0494-target-sum/solution.md) | Medium | Array, Dynamic Programming, Backtracking, Knapsack Problem, 0-1 Knapsack | Reduce to subset sum, 0/1 knapsack count |
| 495 | [Teemo Attacking](easy/0495-teemo-attacking/solution.md) | Easy | Array, Simulation | Add the non-overlapping part of each interval |
| 496 | [Next Greater Element I](easy/0496-next-greater-element-i/solution.md) | Easy | Array, Hash Table, Stack, Monotonic Stack | Monotonic stack plus hash map |
| 497 | [Random Point in Non-overlapping Rectangles](medium/0497-random-point-in-non-overlapping-rectangles/solution.md) | Medium | Array, Math, Binary Search, Reservoir Sampling, Prefix Sum, Ordered Set, Randomized | Prefix sums of point counts plus binary search on one random ticket |
| 498 | [Diagonal Traverse](medium/0498-diagonal-traverse/solution.md) | Medium | Array, Matrix, Simulation | Walk diagonals by r + c, alternating direction |
| 500 | [Keyboard Row](easy/0500-keyboard-row/solution.md) | Easy | Array, Hash Table, String | Map each letter to its keyboard row |
| 501 | [Find Mode in Binary Search Tree](easy/0501-find-mode-in-binary-search-tree/solution.md) | Easy | Tree, Depth-First Search, Binary Search Tree, Binary Tree | In-order traversal counting runs of equal values |
| 502 | [IPO](hard/0502-ipo/solution.md) · [▶ animation](hard/0502-ipo/animation.html) | Hard | Array, Greedy, Sorting, Heap (Priority Queue) | Greedy: sort by capital, max-heap of affordable profits |
| 503 | [Next Greater Element II](medium/0503-next-greater-element-ii/solution.md) | Medium | Array, Stack, Monotonic Stack | Monotonic stack over two passes of the circular array |
| 504 | [Base 7](easy/0504-base-7/solution.md) | Easy | Math, String | Repeated division by 7 |
| 506 | [Relative Ranks](easy/0506-relative-ranks/solution.md) | Easy | Array, Sorting, Heap (Priority Queue) | Sort indices by score, write each place back |
| 507 | [Perfect Number](easy/0507-perfect-number/solution.md) | Easy | Math | Sum divisors in pairs up to the square root |
| 508 | [Most Frequent Subtree Sum](medium/0508-most-frequent-subtree-sum/solution.md) | Medium | Hash Table, Tree, Depth-First Search, Binary Tree, DP on Trees | Post-order subtree sums counted in a hash map |
| 509 | [Fibonacci Number](easy/0509-fibonacci-number/solution.md) | Easy | Math, Dynamic Programming, Recursion, Memoization | Bottom-up DP with two rolling variables |
| 513 | [Find Bottom Left Tree Value](medium/0513-find-bottom-left-tree-value/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Right-to-left BFS, the last node dequeued |
| 514 | [Freedom Trail](hard/0514-freedom-trail/solution.md) · [▶ animation](hard/0514-freedom-trail/animation.html) | Hard | String, Dynamic Programming, Depth-First Search, Breadth-First Search | DP over key letters and ring positions of each letter |
| 515 | [Find Largest Value in Each Tree Row](medium/0515-find-largest-value-in-each-tree-row/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Level-order BFS keeping each row's maximum |
| 516 | [Longest Palindromic Subsequence](medium/0516-longest-palindromic-subsequence/solution.md) | Medium | String, Dynamic Programming | Interval DP with a rolling row |
| 517 | [Super Washing Machines](hard/0517-super-washing-machines/solution.md) · [▶ animation](hard/0517-super-washing-machines/animation.html) | Hard | Array, Greedy | Greedy bound on boundary flow and per-machine surplus |
| 518 | [Coin Change II](medium/0518-coin-change-ii/solution.md) | Medium | Array, Dynamic Programming, Knapsack Problem, Complete Knapsack | Unbounded knapsack counting, coins in the outer loop |
| 519 | [Random Flip Matrix](medium/0519-random-flip-matrix/solution.md) | Medium | Hash Table, Math, Reservoir Sampling, Randomized | Virtual Fisher-Yates shuffle with a hash map of moved slots |
| 520 | [Detect Capital](easy/0520-detect-capital/solution.md) | Easy | String | Count capitals and check the three allowed patterns |
| 521 | [Longest Uncommon Subsequence I](easy/0521-longest-uncommon-subsequence-i/solution.md) | Easy | String | Case analysis: equal strings or the longer string |
| 522 | [Longest Uncommon Subsequence II](medium/0522-longest-uncommon-subsequence-ii/solution.md) | Medium | Array, Hash Table, Two Pointers, String, Sorting | Check each whole string with a two-pointer subsequence test |
| 523 | [Continuous Subarray Sum](medium/0523-continuous-subarray-sum/solution.md) | Medium | Array, Hash Table, Math, Prefix Sum, Pigeonhole Principle | Prefix sums modulo k with the earliest index per remainder |
| 524 | [Longest Word in Dictionary through Deleting](medium/0524-longest-word-in-dictionary-through-deleting/solution.md) | Medium | Array, Two Pointers, String, Sorting | Two-pointer subsequence check, keep the best candidate |
| 525 | [Contiguous Array](medium/0525-contiguous-array/solution.md) | Medium | Array, Hash Table, Prefix Sum | Map 0 to -1, earliest index of each prefix sum |
| 526 | [Beautiful Arrangement](medium/0526-beautiful-arrangement/solution.md) | Medium | Array, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask | Bitmask DP over the set of used numbers |
| 528 | [Random Pick with Weight](medium/0528-random-pick-with-weight/solution.md) | Medium | Array, Math, Binary Search, Prefix Sum, Randomized | Prefix sums plus binary search on one random ticket |
| 529 | [Minesweeper](medium/0529-minesweeper/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Matrix | BFS flood fill that stops at numbered squares |
| 530 | [Minimum Absolute Difference in BST](easy/0530-minimum-absolute-difference-in-bst/solution.md) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Search Tree, Binary Tree | In-order traversal comparing consecutive values |
| 532 | [K-diff Pairs in an Array](medium/0532-k-diff-pairs-in-an-array/solution.md) | Medium | Array, Hash Table, Two Pointers, Binary Search, Sorting | Frequency map; look up x + k for each distinct value |
| 535 | [Encode and Decode TinyURL](medium/0535-encode-and-decode-tinyurl/solution.md) | Medium | Hash Table, String, Design, Hash Function | Counter in base 62 with two hash maps |
| 537 | [Complex Number Multiplication](medium/0537-complex-number-multiplication/solution.md) | Medium | Math, String, Simulation | Parse both parts, apply (ac - bd) + (ad + bc)i |
| 538 | [Convert BST to Greater Tree](medium/0538-convert-bst-to-greater-tree/solution.md) | Medium | Tree, Depth-First Search, Binary Search Tree, Binary Tree | Reverse in-order traversal with a running sum |
| 539 | [Minimum Time Difference](medium/0539-minimum-time-difference/solution.md) | Medium | Array, Math, String, Sorting | Bucket the 1440 minutes; compare neighbours and the wrap-around gap |
| 540 | [Single Element in a Sorted Array](medium/0540-single-element-in-a-sorted-array/solution.md) | Medium | Array, Binary Search | Binary search on even indices by pair alignment |
| 541 | [Reverse String II](easy/0541-reverse-string-ii/solution.md) | Easy | Two Pointers, String | Step by 2k; reverse the first k of each block with two pointers |
| 542 | [01 Matrix](medium/0542-01-matrix/solution.md) | Medium | Array, Dynamic Programming, Breadth-First Search, Matrix | Multi-source BFS starting from every 0 |
| 543 | [Diameter of Binary Tree](easy/0543-diameter-of-binary-tree/solution.md) | Easy | Tree, Depth-First Search, Binary Tree, DP on Trees | Post-order depths; best left + right depth at any node |
| 546 | [Remove Boxes](hard/0546-remove-boxes/solution.md) · [▶ animation](hard/0546-remove-boxes/animation.html) | Hard | Array, Dynamic Programming, Memoization | Interval DP with an extra 'glued boxes' dimension (memoized) |
| 547 | [Number of Provinces](medium/0547-number-of-provinces/solution.md) | Medium | Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Union-Find; count successful unions |
| 551 | [Student Attendance Record I](easy/0551-student-attendance-record-i/solution.md) | Easy | String | One pass counting absences and the current late streak |
| 552 | [Student Attendance Record II](hard/0552-student-attendance-record-ii/solution.md) · [▶ animation](hard/0552-student-attendance-record-ii/animation.html) | Hard | Dynamic Programming | Bottom-up DP over (absences, trailing lates) states |
| 553 | [Optimal Division](medium/0553-optimal-division/solution.md) | Medium | Array, Math, Dynamic Programming | Math observation: divide by the smallest denominator |
| 554 | [Brick Wall](medium/0554-brick-wall/solution.md) | Medium | Array, Hash Table | Hash map counting brick-edge positions |
| 556 | [Next Greater Element III](medium/0556-next-greater-element-iii/solution.md) | Medium | Math, Two Pointers, String | Next permutation of the digits |
| 557 | [Reverse Words in a String III](easy/0557-reverse-words-in-a-string-iii/solution.md) | Easy | Two Pointers, String | Two pointers reversing each word |
| 558 | [Logical OR of Two Binary Grids Represented as Quad-Trees](medium/0558-logical-or-of-two-binary-grids-represented-as-quad-trees/solution.md) | Medium | Divide and Conquer, Tree | Recursion on both trees, leaf shortcuts, merge four equal leaves |
| 559 | [Maximum Depth of N-ary Tree](easy/0559-maximum-depth-of-n-ary-tree/solution.md) | Easy | Tree, Depth-First Search, Breadth-First Search | BFS counting levels |
| 560 | [Subarray Sum Equals K](medium/0560-subarray-sum-equals-k/solution.md) | Medium | Array, Hash Table, Prefix Sum | Prefix sum with a hash map of counts |
| 561 | [Array Partition](easy/0561-array-partition/solution.md) | Easy | Array, Greedy, Sorting, Counting Sort | Sort and sum every other element |
| 563 | [Binary Tree Tilt](easy/0563-binary-tree-tilt/solution.md) | Easy | Tree, Depth-First Search, Binary Tree, DP on Trees | Post-order DFS returning subtree sums |
| 564 | [Find the Closest Palindrome](hard/0564-find-the-closest-palindrome/solution.md) · [▶ animation](hard/0564-find-the-closest-palindrome/animation.html) | Hard | Math, String | Candidate palindromes from the mirrored left half |
| 565 | [Array Nesting](medium/0565-array-nesting/solution.md) | Medium | Array, Depth-First Search | Cycle decomposition of a permutation |
| 566 | [Reshape the Matrix](easy/0566-reshape-the-matrix/solution.md) | Easy | Array, Matrix, Simulation | Row-major index mapping |
| 567 | [Permutation in String](medium/0567-permutation-in-string/solution.md) | Medium | Hash Table, Two Pointers, String, Sliding Window | Fixed-size sliding window with letter counts |
| 572 | [Subtree of Another Tree](easy/0572-subtree-of-another-tree/solution.md) | Easy | Tree, Depth-First Search, String Matching, Binary Tree, Hash Function | DFS over every node plus a same-tree check |
| 575 | [Distribute Candies](easy/0575-distribute-candies/solution.md) | Easy | Array, Hash Table | Count distinct values with a hash set |
| 576 | [Out of Boundary Paths](medium/0576-out-of-boundary-paths/solution.md) | Medium | Dynamic Programming | DP over moves: count ways per cell, layer by layer |
| 581 | [Shortest Unsorted Continuous Subarray](medium/0581-shortest-unsorted-continuous-subarray/solution.md) | Medium | Array, Two Pointers, Stack, Greedy, Sorting, Monotonic Stack | Two passes with running max and running min |
| 583 | [Delete Operation for Two Strings](medium/0583-delete-operation-for-two-strings/solution.md) | Medium | String, Dynamic Programming, Longest Common Subsequence | Longest common subsequence DP (one row) |
| 587 | [Erect the Fence](hard/0587-erect-the-fence/solution.md) · [▶ animation](hard/0587-erect-the-fence/animation.html) | Hard | Array, Math, Geometry, Convex Hull, Polygons | Andrew's monotone chain keeping collinear points |
| 589 | [N-ary Tree Preorder Traversal](easy/0589-n-ary-tree-preorder-traversal/solution.md) | Easy | Stack, Tree, Depth-First Search | Iterative DFS with an explicit stack |
| 590 | [N-ary Tree Postorder Traversal](easy/0590-n-ary-tree-postorder-traversal/solution.md) | Easy | Stack, Tree, Depth-First Search | Iterative DFS: mirrored preorder, then reverse |
| 591 | [Tag Validator](hard/0591-tag-validator/solution.md) · [▶ animation](hard/0591-tag-validator/animation.html) | Hard | String, Stack | Left-to-right parser with a stack of open tags |
| 592 | [Fraction Addition and Subtraction](medium/0592-fraction-addition-and-subtraction/solution.md) | Medium | Math, String, Simulation, Euclidean Algorithm, Greatest Common Divisor | Parse fractions and keep a reduced running sum with gcd |
| 593 | [Valid Square](medium/0593-valid-square/solution.md) | Medium | Math, Geometry | Sort the six squared pairwise distances |
| 594 | [Longest Harmonious Subsequence](easy/0594-longest-harmonious-subsequence/solution.md) | Easy | Array, Hash Table, Sliding Window, Sorting, Counting | Count values, then pair each x with x + 1 |
| 598 | [Range Addition II](easy/0598-range-addition-ii/solution.md) | Easy | Array, Math | Intersect the rectangles: min rows times min columns |
| 599 | [Minimum Index Sum of Two Lists](easy/0599-minimum-index-sum-of-two-lists/solution.md) | Easy | Array, Hash Table, String | Hash map of first-list indices, track the minimum sum |
| 600 | [Non-negative Integers without Consecutive Ones](hard/0600-non-negative-integers-without-consecutive-ones/solution.md) · [▶ animation](hard/0600-non-negative-integers-without-consecutive-ones/animation.html) | Hard | Dynamic Programming | Digit DP on bits with Fibonacci counts |
| 605 | [Can Place Flowers](easy/0605-can-place-flowers/solution.md) | Easy | Array, Greedy | Greedy left-to-right planting at every legal empty plot |
| 606 | [Construct String from Binary Tree](medium/0606-construct-string-from-binary-tree/solution.md) | Medium | String, Tree, Depth-First Search, Binary Tree | Preorder DFS that keeps empty () only before a right child |
| 609 | [Find Duplicate File in System](medium/0609-find-duplicate-file-in-system/solution.md) | Medium | Array, Hash Table, String | Parse each entry and group full paths in a hash map keyed by content |
| 611 | [Valid Triangle Number](medium/0611-valid-triangle-number/solution.md) | Medium | Array, Two Pointers, Binary Search, Greedy, Sorting | Sort, fix the largest side, count pairs with two pointers |
| 617 | [Merge Two Binary Trees](easy/0617-merge-two-binary-trees/solution.md) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Simultaneous DFS over both trees, reusing a subtree when the other side is empty |
| 621 | [Task Scheduler](medium/0621-task-scheduler/solution.md) | Medium | Array, Hash Table, Greedy, Sorting, Heap (Priority Queue), Counting | Counting formula: frames built around the most frequent task |
| 622 | [Design Circular Queue](medium/0622-design-circular-queue/solution.md) | Medium | Array, Linked List, Design, Queue | Ring buffer with head index and count |
| 623 | [Add One Row to Tree](medium/0623-add-one-row-to-tree/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Level-order walk to depth - 1, then splice new nodes between parents and children |
| 624 | [Maximum Distance in Arrays](medium/0624-maximum-distance-in-arrays/solution.md) | Medium | Array, Greedy | One pass pairing each array's ends with the running min and max of earlier arrays |
| 628 | [Maximum Product of Three Numbers](easy/0628-maximum-product-of-three-numbers/solution.md) | Easy | Array, Math, Sorting | One pass tracking the three largest and two smallest values |
| 629 | [K Inverse Pairs Array](hard/0629-k-inverse-pairs-array/solution.md) · [▶ animation](hard/0629-k-inverse-pairs-array/animation.html) | Hard | Dynamic Programming | DP over inserting the largest number, with a sliding-window sum |
| 630 | [Course Schedule III](hard/0630-course-schedule-iii/solution.md) · [▶ animation](hard/0630-course-schedule-iii/animation.html) | Hard | Array, Greedy, Sorting, Heap (Priority Queue) | Sort by deadline, max-heap of durations, drop the longest when late |
| 632 | [Smallest Range Covering Elements from K Lists](hard/0632-smallest-range-covering-elements-from-k-lists/solution.md) · [▶ animation](hard/0632-smallest-range-covering-elements-from-k-lists/animation.html) | Hard | Array, Hash Table, Greedy, Sliding Window, Sorting, Heap (Priority Queue) | K-way merge with a min-heap and a running maximum |
| 633 | [Sum of Square Numbers](medium/0633-sum-of-square-numbers/solution.md) | Medium | Math, Two Pointers, Binary Search | Two pointers over square roots |
| 636 | [Exclusive Time of Functions](medium/0636-exclusive-time-of-functions/solution.md) | Medium | Array, Stack | Call stack simulation with a running timestamp |
| 637 | [Average of Levels in Binary Tree](easy/0637-average-of-levels-in-binary-tree/solution.md) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Level-order traversal (BFS by levels) |
| 638 | [Shopping Offers](medium/0638-shopping-offers/solution.md) | Medium | Array, Dynamic Programming, Backtracking, Bit Manipulation, Memoization, Bitmask, Knapsack Problem, Complete Knapsack | DFS with memoization over remaining needs |
| 639 | [Decode Ways II](hard/0639-decode-ways-ii/solution.md) · [▶ animation](hard/0639-decode-ways-ii/animation.html) | Hard | String, Dynamic Programming | Linear DP with per-character and per-pair counts |
| 640 | [Solve the Equation](medium/0640-solve-the-equation/solution.md) | Medium | Math, String, Simulation, Linear Algebra | Parse each side into (x coefficient, constant) |
| 641 | [Design Circular Deque](medium/0641-design-circular-deque/solution.md) | Medium | Array, Linked List, Design, Queue | Ring buffer with head index and count |
| 643 | [Maximum Average Subarray I](easy/0643-maximum-average-subarray-i/solution.md) | Easy | Array, Sliding Window | Fixed-size sliding window sum |
| 645 | [Set Mismatch](easy/0645-set-mismatch/solution.md) | Easy | Array, Hash Table, Bit Manipulation, Sorting | Counting array over values 1..n |
| 646 | [Maximum Length of Pair Chain](medium/0646-maximum-length-of-pair-chain/solution.md) | Medium | Array, Dynamic Programming, Greedy, Sorting, Longest Increasing Subsequence | Greedy by earliest right end (interval scheduling) |
| 647 | [Palindromic Substrings](medium/0647-palindromic-substrings/solution.md) | Medium | Two Pointers, String, Dynamic Programming | Expand around every center |
| 648 | [Replace Words](medium/0648-replace-words/solution.md) | Medium | Array, Hash Table, String, Trie | Trie lookup of the shortest prefix |
| 649 | [Dota2 Senate](medium/0649-dota2-senate/solution.md) | Medium | String, Greedy, Queue | Two queues of turn indices (greedy ban of the next opponent) |
| 650 | [2 Keys Keyboard](medium/0650-2-keys-keyboard/solution.md) | Medium | Math, Dynamic Programming | Sum of prime factors |
| 652 | [Find Duplicate Subtrees](medium/0652-find-duplicate-subtrees/solution.md) | Medium | Hash Table, Tree, Depth-First Search, Binary Tree | Post-order hashing: give each subtree shape an id from (left id, value, right id) |
| 653 | [Two Sum IV - Input is a BST](easy/0653-two-sum-iv-input-is-a-bst/solution.md) | Easy | Hash Table, Two Pointers, Tree, Depth-First Search, Breadth-First Search, Binary Search Tree, Binary Tree | Tree traversal with a hash set of seen values |
| 654 | [Maximum Binary Tree](medium/0654-maximum-binary-tree/solution.md) | Medium | Array, Divide and Conquer, Stack, Tree, Monotonic Stack, Binary Tree, Cartesian Tree | Monotonic decreasing stack building a Cartesian tree in one pass |
| 655 | [Print Binary Tree](medium/0655-print-binary-tree/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Compute the height, then place each node at the middle of its column range |
| 657 | [Robot Return to Origin](easy/0657-robot-return-to-origin/solution.md) | Easy | String, Simulation | Track the net displacement on both axes |
| 658 | [Find K Closest Elements](medium/0658-find-k-closest-elements/solution.md) | Medium | Array, Two Pointers, Binary Search, Sliding Window, Sorting, Heap (Priority Queue) | Binary search on the left edge of the k-wide window |
| 659 | [Split Array into Consecutive Subsequences](medium/0659-split-array-into-consecutive-subsequences/solution.md) | Medium | Array, Hash Table, Greedy, Heap (Priority Queue) | Greedy with counts of unused values and of runs ending at each value |
| 661 | [Image Smoother](easy/0661-image-smoother/solution.md) | Easy | Array, Matrix | Clamp the 3x3 neighbourhood to the grid and average it |
| 662 | [Maximum Width of Binary Tree](medium/0662-maximum-width-of-binary-tree/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Binary Tree | BFS with heap positions re-based on every level |
| 664 | [Strange Printer](hard/0664-strange-printer/solution.md) · [▶ animation](hard/0664-strange-printer/animation.html) | Hard | String, Dynamic Programming | Interval DP: the last letter joins the turn of an earlier equal letter |
| 665 | [Non-decreasing Array](medium/0665-non-decreasing-array/solution.md) | Medium | Array | Greedy single pass: at the one drop, lower the left value if possible, else raise the right |
| 667 | [Beautiful Arrangement II](medium/0667-beautiful-arrangement-ii/solution.md) | Medium | Array, Math | Constructive: ascending prefix, then a low-high zigzag for k distinct gaps |
| 668 | [Kth Smallest Number in Multiplication Table](hard/0668-kth-smallest-number-in-multiplication-table/solution.md) · [▶ animation](hard/0668-kth-smallest-number-in-multiplication-table/animation.html) | Hard | Math, Binary Search | Binary search on the answer, counting entries <= mid row by row |
| 669 | [Trim a Binary Search Tree](medium/0669-trim-a-binary-search-tree/solution.md) | Medium | Tree, Depth-First Search, Binary Search Tree, Binary Tree | Use the BST order to drop whole subtrees that fall outside the range |
| 670 | [Maximum Swap](medium/0670-maximum-swap/solution.md) | Medium | Math, Greedy | Greedy: first digit that has a bigger digit later, swapped with that digit's last copy |
| 671 | [Second Minimum Node In a Binary Tree](easy/0671-second-minimum-node-in-a-binary-tree/solution.md) | Easy | Tree, Depth-First Search, Binary Tree | DFS that stops at the first value above the root's minimum on each path |
| 672 | [Bulb Switcher II](medium/0672-bulb-switcher-ii/solution.md) | Medium | Math, Bit Manipulation, Depth-First Search, Breadth-First Search | Only button parities matter; enumerate the 16 parity choices on the first 6 bulbs |
| 673 | [Number of Longest Increasing Subsequence](medium/0673-number-of-longest-increasing-subsequence/solution.md) | Medium | Array, Dynamic Programming, Binary Indexed Tree, Segment Tree, Longest Increasing Subsequence | O(n^2) DP keeping both the best length and its count for each end index |
| 674 | [Longest Continuous Increasing Subsequence](easy/0674-longest-continuous-increasing-subsequence/solution.md) | Easy | Array | One pass tracking the length of the current rising run |
| 675 | [Cut Off Trees for Golf Event](hard/0675-cut-off-trees-for-golf-event/solution.md) · [▶ animation](hard/0675-cut-off-trees-for-golf-event/animation.html) | Hard | Array, Breadth-First Search, Heap (Priority Queue), Matrix | Sort trees by height, then BFS for the shortest walk between consecutive targets |
| 676 | [Implement Magic Dictionary](medium/0676-implement-magic-dictionary/solution.md) | Medium | Hash Table, String, Depth-First Search, Design, Trie | Wildcard pattern counts in a hash map |
| 677 | [Map Sum Pairs](medium/0677-map-sum-pairs/solution.md) | Medium | Hash Table, String, Design, Trie | Trie with prefix sums updated by the change in value |
| 678 | [Valid Parenthesis String](medium/0678-valid-parenthesis-string/solution.md) | Medium | String, Dynamic Programming, Stack, Greedy, Bracket Sequences | Greedy: track the range [lo, hi] of possible open-bracket counts |
| 679 | [24 Game](hard/0679-24-game/solution.md) · [▶ animation](hard/0679-24-game/animation.html) | Hard | Array, Math, Backtracking | Backtracking: merge any two numbers with any operation until one value is left |
| 680 | [Valid Palindrome II](easy/0680-valid-palindrome-ii/solution.md) | Easy | Two Pointers, String, Greedy | Two pointers; at the first mismatch try skipping either side once |
| 682 | [Baseball Game](easy/0682-baseball-game/solution.md) | Easy | Array, Stack, Simulation | Simulate the record with a stack of scores |
| 684 | [Redundant Connection](medium/0684-redundant-connection/solution.md) | Medium | Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Union-Find: the first edge joining two already connected nodes |
| 685 | [Redundant Connection II](hard/0685-redundant-connection-ii/solution.md) · [▶ animation](hard/0685-redundant-connection-ii/animation.html) | Hard | Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Two-parent candidates plus union-find cycle check |
| 686 | [Repeated String Match](medium/0686-repeated-string-match/solution.md) | Medium | String, String Matching, Z Algorithm, Knuth–Morris–Pratt Algorithm, Boyer–Moore String-Search Algorithm | KMP over the virtually repeated string |
| 687 | [Longest Univalue Path](medium/0687-longest-univalue-path/solution.md) | Medium | Tree, Depth-First Search, Binary Tree, DP on Trees | Post-order DFS returning one-sided arm length |
| 688 | [Knight Probability in Chessboard](medium/0688-knight-probability-in-chessboard/solution.md) | Medium | Dynamic Programming | Probability DP over moves, one board layer per step |
| 689 | [Maximum Sum of 3 Non-Overlapping Subarrays](hard/0689-maximum-sum-of-3-non-overlapping-subarrays/solution.md) · [▶ animation](hard/0689-maximum-sum-of-3-non-overlapping-subarrays/animation.html) | Hard | Array, Dynamic Programming, Sliding Window, Prefix Sum | Window sums with best-left and best-right arrays |
| 690 | [Employee Importance](medium/0690-employee-importance/solution.md) | Medium | Array, Hash Table, Tree, Depth-First Search, Breadth-First Search | Hash map by id + DFS over subordinates |
| 691 | [Stickers to Spell Word](hard/0691-stickers-to-spell-word/solution.md) · [▶ animation](hard/0691-stickers-to-spell-word/animation.html) | Hard | Array, Hash Table, String, Dynamic Programming, Backtracking, Bit Manipulation, Memoization, Bitmask | Bitmask DP over covered target positions |
| 692 | [Top K Frequent Words](medium/0692-top-k-frequent-words/solution.md) | Medium | Array, Hash Table, String, Trie, Sorting, Heap (Priority Queue), Bucket Sort, Counting | Count with a hash map, order by (count desc, word asc) |
| 693 | [Binary Number with Alternating Bits](easy/0693-binary-number-with-alternating-bits/solution.md) | Easy | Bit Manipulation | XOR with a shifted copy, then all-ones test |
| 695 | [Max Area of Island](medium/0695-max-area-of-island/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix | Flood fill with an explicit stack |
| 696 | [Count Binary Substrings](easy/0696-count-binary-substrings/solution.md) | Easy | Two Pointers, String | Run-length groups, add min of neighbouring runs |
| 697 | [Degree of an Array](easy/0697-degree-of-an-array/solution.md) | Easy | Array, Hash Table | One pass tracking first index and count per value |
| 698 | [Partition to K Equal Sum Subsets](medium/0698-partition-to-k-equal-sum-subsets/solution.md) | Medium | Array, Dynamic Programming, Backtracking, Bit Manipulation, Memoization, Bitmask | Bitmask DP filling buckets one at a time |
| 699 | [Falling Squares](hard/0699-falling-squares/solution.md) · [▶ animation](hard/0699-falling-squares/animation.html) | Hard | Array, Segment Tree, Ordered Set | Coordinate compression + segment tree with range assign / range max |
| 700 | [Search in a Binary Search Tree](easy/0700-search-in-a-binary-search-tree/solution.md) | Easy | Tree, Binary Search Tree, Binary Tree | Walk down the BST, one side per step |
| 701 | [Insert into a Binary Search Tree](medium/0701-insert-into-a-binary-search-tree/solution.md) | Medium | Tree, Binary Search Tree, Binary Tree | Walk down the BST and attach a new leaf at the empty spot |
| 703 | [Kth Largest Element in a Stream](easy/0703-kth-largest-element-in-a-stream/solution.md) | Easy | Tree, Design, Binary Search Tree, Heap (Priority Queue), Binary Tree, Data Stream | Min-heap of size k |
| 704 | [Binary Search](easy/0704-binary-search/solution.md) | Easy | Array, Binary Search | Classic binary search on a closed interval |
| 705 | [Design HashSet](easy/0705-design-hashset/solution.md) | Easy | Array, Hash Table, Linked List, Design, Hash Function | Bucket array with separate chaining |
| 706 | [Design HashMap](easy/0706-design-hashmap/solution.md) | Easy | Array, Hash Table, Linked List, Design, Hash Function | Bucket array with separate chaining of key-value pairs |
| 707 | [Design Linked List](medium/0707-design-linked-list/solution.md) | Medium | Linked List, Design | Singly linked list with a sentinel head and a size counter |
| 709 | [To Lower Case](easy/0709-to-lower-case/solution.md) | Easy | String | ASCII offset for 'A'..'Z' |
| 710 | [Random Pick with Blacklist](hard/0710-random-pick-with-blacklist/solution.md) · [▶ animation](hard/0710-random-pick-with-blacklist/animation.html) | Hard | Array, Hash Table, Math, Binary Search, Sorting, Randomized | Draw from a shrunk range and remap blacklisted numbers to the tail |
| 712 | [Minimum ASCII Delete Sum for Two Strings](medium/0712-minimum-ascii-delete-sum-for-two-strings/solution.md) | Medium | String, Dynamic Programming, Longest Common Subsequence | LCS-style 2D DP on prefixes, kept in one row |
| 713 | [Subarray Product Less Than K](medium/0713-subarray-product-less-than-k/solution.md) | Medium | Array, Binary Search, Sliding Window, Prefix Sum | Variable-size sliding window on the product |
| 714 | [Best Time to Buy and Sell Stock with Transaction Fee](medium/0714-best-time-to-buy-and-sell-stock-with-transaction-fee/solution.md) | Medium | Array, Dynamic Programming, Greedy | Two-state DP (cash / hold) in O(1) space |
| 715 | [Range Module](hard/0715-range-module/solution.md) · [▶ animation](hard/0715-range-module/animation.html) | Hard | Design, Segment Tree, Ordered Set | Sorted disjoint intervals, merge on add and split on remove |
| 717 | [1-bit and 2-bit Characters](easy/0717-1-bit-and-2-bit-characters/solution.md) | Easy | Array | Linear decode, jump 1 or 2 bits |
| 718 | [Maximum Length of Repeated Subarray](medium/0718-maximum-length-of-repeated-subarray/solution.md) | Medium | Array, Binary Search, Dynamic Programming, Sliding Window, Rolling Hash, Hash Function | Longest common substring DP, one row filled right to left |
| 719 | [Find K-th Smallest Pair Distance](hard/0719-find-k-th-smallest-pair-distance/solution.md) · [▶ animation](hard/0719-find-k-th-smallest-pair-distance/animation.html) | Hard | Array, Two Pointers, Binary Search, Sorting | Binary search on the answer with a sliding-window count |
| 720 | [Longest Word in Dictionary](medium/0720-longest-word-in-dictionary/solution.md) | Medium | Array, Hash Table, String, Trie, Sorting | Sorting with a set of buildable prefixes |
| 721 | [Accounts Merge](medium/0721-accounts-merge/solution.md) | Medium | Array, Hash Table, String, Depth-First Search, Breadth-First Search, Union-Find, Sorting | Union-find over emails |
| 722 | [Remove Comments](medium/0722-remove-comments/solution.md) | Medium | Array, String | Character scan with a block-comment state |
| 724 | [Find Pivot Index](easy/0724-find-pivot-index/solution.md) | Easy | Array, Prefix Sum | Prefix sum against the total |
| 725 | [Split Linked List in Parts](medium/0725-split-linked-list-in-parts/solution.md) | Medium | Linked List | Count the length, then cut into sized parts |
| 726 | [Number of Atoms](hard/0726-number-of-atoms/solution.md) · [▶ animation](hard/0726-number-of-atoms/animation.html) | Hard | Hash Table, String, Stack, Sorting | Stack of counters for nested groups |
| 728 | [Self Dividing Numbers](easy/0728-self-dividing-numbers/solution.md) | Easy | Math | Digit check by brute force |
| 729 | [My Calendar I](medium/0729-my-calendar-i/solution.md) | Medium | Array, Binary Search, Design, Segment Tree, Ordered Set | Sorted disjoint intervals, binary search for the neighbours |
| 730 | [Count Different Palindromic Subsequences](hard/0730-count-different-palindromic-subsequences/solution.md) · [▶ animation](hard/0730-count-different-palindromic-subsequences/animation.html) | Hard | String, Dynamic Programming | Interval DP over distinct palindromes |
| 731 | [My Calendar II](medium/0731-my-calendar-ii/solution.md) | Medium | Array, Binary Search, Design, Segment Tree, Prefix Sum, Ordered Set | Keep bookings and their pairwise overlaps; reject anything touching an overlap |
| 732 | [My Calendar III](hard/0732-my-calendar-iii/solution.md) · [▶ animation](hard/0732-my-calendar-iii/animation.html) | Hard | Binary Search, Design, Segment Tree, Prefix Sum, Ordered Set | Sweep line over a sorted map of +1/-1 events |
| 733 | [Flood Fill](easy/0733-flood-fill/solution.md) | Easy | Array, Depth-First Search, Breadth-First Search, Matrix | Iterative DFS on the grid |
| 735 | [Asteroid Collision](medium/0735-asteroid-collision/solution.md) | Medium | Array, Stack, Simulation | Stack simulation |
| 736 | [Parse Lisp Expression](hard/0736-parse-lisp-expression/solution.md) · [▶ animation](hard/0736-parse-lisp-expression/animation.html) | Hard | Hash Table, String, Stack, Recursion | Recursive descent parser with a scope stack |
| 738 | [Monotone Increasing Digits](medium/0738-monotone-increasing-digits/solution.md) | Medium | Math, Greedy | Greedy digit scan from the right |
| 739 | [Daily Temperatures](medium/0739-daily-temperatures/solution.md) | Medium | Array, Stack, Monotonic Stack | Monotonic decreasing stack of indices |
| 740 | [Delete and Earn](medium/0740-delete-and-earn/solution.md) | Medium | Array, Hash Table, Dynamic Programming | Value buckets plus House Robber DP |
| 741 | [Cherry Pickup](hard/0741-cherry-pickup/solution.md) · [▶ animation](hard/0741-cherry-pickup/animation.html) | Hard | Array, Dynamic Programming, Matrix | DP on two simultaneous walkers by step count |
| 743 | [Network Delay Time](medium/0743-network-delay-time/solution.md) | Medium | Depth-First Search, Breadth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path, Dijkstra's Algorithm | Dijkstra's shortest paths (dense version) |
| 744 | [Find Smallest Letter Greater Than Target](easy/0744-find-smallest-letter-greater-than-target/solution.md) | Easy | Array, Binary Search | Binary search for the first greater letter with wrap-around |
| 745 | [Prefix and Suffix Search](hard/0745-prefix-and-suffix-search/solution.md) · [▶ animation](hard/0745-prefix-and-suffix-search/animation.html) | Hard | Array, Hash Table, String, Design, Trie | Hash map of every prefix#suffix pair |
| 746 | [Min Cost Climbing Stairs](easy/0746-min-cost-climbing-stairs/solution.md) | Easy | Array, Dynamic Programming | Bottom-up DP with two rolling values |
| 747 | [Largest Number At Least Twice of Others](easy/0747-largest-number-at-least-twice-of-others/solution.md) | Easy | Array, Sorting | One pass tracking the largest and second largest |
| 748 | [Shortest Completing Word](easy/0748-shortest-completing-word/solution.md) | Easy | Array, Hash Table, String | Letter count comparison |
| 749 | [Contain Virus](hard/0749-contain-virus/solution.md) · [▶ animation](hard/0749-contain-virus/animation.html) | Hard | Array, Depth-First Search, Breadth-First Search, Matrix, Simulation | Repeated flood fill simulation |
| 752 | [Open the Lock](medium/0752-open-the-lock/solution.md) | Medium | Array, Hash Table, String, Breadth-First Search, Bidirectional Search | Breadth-first search over lock states |
| 753 | [Cracking the Safe](hard/0753-cracking-the-safe/solution.md) · [▶ animation](hard/0753-cracking-the-safe/animation.html) | Hard | String, Depth-First Search, Graph Theory, Eulerian Circuit, Eulerian Path, Eulerian Graph | Euler circuit on the de Bruijn graph (Hierholzer) |
| 754 | [Reach a Number](medium/0754-reach-a-number/solution.md) | Medium | Math, Binary Search | Grow the sum 1+2+...+k until it reaches the target with even excess |
| 756 | [Pyramid Transition Matrix](medium/0756-pyramid-transition-matrix/solution.md) | Medium | Hash Table, String, Backtracking, Bit Manipulation | DFS building each row from allowed blocks, memoizing failed rows |
| 757 | [Set Intersection Size At Least Two](hard/0757-set-intersection-size-at-least-two/solution.md) · [▶ animation](hard/0757-set-intersection-size-at-least-two/animation.html) | Hard | Array, Greedy, Sorting | Greedy by right end, keeping the two largest chosen points |
| 761 | [Special Binary String](hard/0761-special-binary-string/solution.md) · [▶ animation](hard/0761-special-binary-string/animation.html) | Hard | String, Divide and Conquer, Sorting | Divide and conquer: split into top-level special blocks, recurse, sort descending |
| 762 | [Prime Number of Set Bits in Binary Representation](easy/0762-prime-number-of-set-bits-in-binary-representation/solution.md) | Easy | Math, Bit Manipulation, Primality Test | Popcount checked against a bitmask of small primes |
| 763 | [Partition Labels](medium/0763-partition-labels/solution.md) | Medium | Hash Table, Two Pointers, String, Greedy | Greedy scan using each letter's last occurrence |
| 764 | [Largest Plus Sign](medium/0764-largest-plus-sign/solution.md) | Medium | Array, Dynamic Programming | Four-direction DP of consecutive ones arm lengths |
| 765 | [Couples Holding Hands](hard/0765-couples-holding-hands/solution.md) · [▶ animation](hard/0765-couples-holding-hands/animation.html) | Hard | Greedy, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Greedy swap with a position index (cycles of couples) |
| 766 | [Toeplitz Matrix](easy/0766-toeplitz-matrix/solution.md) | Easy | Array, Matrix | Compare each cell with its upper-left neighbour |
| 767 | [Reorganize String](medium/0767-reorganize-string/solution.md) | Medium | Hash Table, String, Greedy, Sorting, Heap (Priority Queue), Counting | Count letters, fill even slots then odd slots starting with the commonest |
| 768 | [Max Chunks To Make Sorted II](hard/0768-max-chunks-to-make-sorted-ii/solution.md) · [▶ animation](hard/0768-max-chunks-to-make-sorted-ii/animation.html) | Hard | Array, Stack, Greedy, Sorting, Monotonic Stack | Monotonic stack of chunk maxima |
| 769 | [Max Chunks To Make Sorted](medium/0769-max-chunks-to-make-sorted/solution.md) | Medium | Array, Stack, Greedy, Sorting, Monotonic Stack | Prefix maximum equals index |
| 770 | [Basic Calculator IV](hard/0770-basic-calculator-iv/solution.md) · [▶ animation](hard/0770-basic-calculator-iv/animation.html) | Hard | Hash Table, Math, String, Stack, Recursion | Recursive descent parser over polynomials keyed by sorted variable lists |
| 771 | [Jewels and Stones](easy/0771-jewels-and-stones/solution.md) | Easy | Hash Table, String | Hash set membership count |
| 773 | [Sliding Puzzle](hard/0773-sliding-puzzle/solution.md) · [▶ animation](hard/0773-sliding-puzzle/animation.html) | Hard | Array, Dynamic Programming, Backtracking, Breadth-First Search, Memoization, Matrix, Heuristic Search, Bidirectional Search, A* Search | BFS over board states |
| 775 | [Global and Local Inversions](medium/0775-global-and-local-inversions/solution.md) | Medium | Array, Math | Distance of each value from its index |
| 777 | [Swap Adjacent in LR String](medium/0777-swap-adjacent-in-lr-string/solution.md) | Medium | Two Pointers, String | Two pointers over the non-X characters |
| 778 | [Swim in Rising Water](hard/0778-swim-in-rising-water/solution.md) · [▶ animation](hard/0778-swim-in-rising-water/animation.html) | Hard | Array, Binary Search, Depth-First Search, Breadth-First Search, Union-Find, Minimax, Heap (Priority Queue), Matrix, Dijkstra's Algorithm | Union-find, flooding cells in order of elevation |
| 779 | [K-th Symbol in Grammar](medium/0779-k-th-symbol-in-grammar/solution.md) | Medium | Math, Bit Manipulation, Recursion | Parity of set bits in k - 1 |
| 780 | [Reaching Points](hard/0780-reaching-points/solution.md) · [▶ animation](hard/0780-reaching-points/animation.html) | Hard | Math, Euclidean Algorithm, Greatest Common Divisor | Work backwards with modulo (Euclid style) |
| 781 | [Rabbits in Forest](medium/0781-rabbits-in-forest/solution.md) | Medium | Array, Hash Table, Math, Greedy | Greedy grouping by answer value |
| 782 | [Transform to Chessboard](hard/0782-transform-to-chessboard/solution.md) | Hard | Array, Math, Bit Manipulation, Matrix | Row/column pattern checks and mismatch counting |
| 783 | [Minimum Distance Between BST Nodes](easy/0783-minimum-distance-between-bst-nodes/solution.md) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Search Tree, Binary Tree | In-order traversal, compare neighbours |
| 784 | [Letter Case Permutation](medium/0784-letter-case-permutation/solution.md) | Medium | String, Backtracking, Bit Manipulation | Iterative expansion of prefixes |
| 785 | [Is Graph Bipartite?](medium/0785-is-graph-bipartite/solution.md) | Medium | Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Graph Coloring, Bipartite Graph | BFS two-colouring |
| 786 | [K-th Smallest Prime Fraction](medium/0786-k-th-smallest-prime-fraction/solution.md) | Medium | Array, Two Pointers, Binary Search, Sorting, Heap (Priority Queue) | Binary search on the fraction value with a two-pointer count |
| 787 | [Cheapest Flights Within K Stops](medium/0787-cheapest-flights-within-k-stops/solution.md) | Medium | Dynamic Programming, Depth-First Search, Breadth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path | Bellman-Ford limited to k + 1 rounds |
| 788 | [Rotated Digits](medium/0788-rotated-digits/solution.md) | Medium | Math, Dynamic Programming | DP on numbers: classify x from x / 10 and its last digit |
| 789 | [Escape The Ghosts](medium/0789-escape-the-ghosts/solution.md) | Medium | Array, Math | Compare Manhattan distances to the target |
| 790 | [Domino and Tromino Tiling](medium/0790-domino-and-tromino-tiling/solution.md) | Medium | Dynamic Programming | Linear DP with the recurrence f(n) = 2 f(n-1) + f(n-3) |
| 791 | [Custom Sort String](medium/0791-custom-sort-string/solution.md) | Medium | Hash Table, String, Sorting | Counting sort over a custom alphabet |
| 792 | [Number of Matching Subsequences](medium/0792-number-of-matching-subsequences/solution.md) | Medium | Array, Hash Table, String, Binary Search, Dynamic Programming, Trie, Sorting | One scan of s with words waiting in buckets by their next letter |
| 793 | [Preimage Size of Factorial Zeroes Function](hard/0793-preimage-size-of-factorial-zeroes-function/solution.md) | Hard | Math, Binary Search | Binary search on a monotone function (lower bounds of k and k + 1) |
| 794 | [Valid Tic-Tac-Toe State](medium/0794-valid-tic-tac-toe-state/solution.md) | Medium | Array, Matrix | Check move counts against who has a winning line |
| 795 | [Number of Subarrays with Bounded Maximum](medium/0795-number-of-subarrays-with-bounded-maximum/solution.md) | Medium | Array, Two Pointers | One pass tracking the last too-big and last in-range index |
| 796 | [Rotate String](easy/0796-rotate-string/solution.md) | Easy | String, String Matching | Search goal inside s + s |
| 797 | [All Paths From Source to Target](medium/0797-all-paths-from-source-to-target/solution.md) | Medium | Backtracking, Depth-First Search, Breadth-First Search, Graph Theory, Directed Acyclic Graph | Backtracking DFS on a DAG |
| 798 | [Smallest Rotation with Highest Score](hard/0798-smallest-rotation-with-highest-score/solution.md) · [▶ animation](hard/0798-smallest-rotation-with-highest-score/animation.html) | Hard | Array, Prefix Sum | Difference array over rotations (each element scores on a cyclic range of k) |
| 799 | [Champagne Tower](medium/0799-champagne-tower/solution.md) | Medium | Dynamic Programming | Row-by-row simulation of the overflow (Pascal-triangle DP) |
| 801 | [Minimum Swaps To Make Sequences Increasing](hard/0801-minimum-swaps-to-make-sequences-increasing/solution.md) · [▶ animation](hard/0801-minimum-swaps-to-make-sequences-increasing/animation.html) | Hard | Array, Dynamic Programming | DP with two states per index: keep or swap |
| 802 | [Find Eventual Safe States](medium/0802-find-eventual-safe-states/solution.md) | Medium | Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Kosaraju's Algorithm, Tarjan's SCC Algorithm | Reverse-graph topological peeling (Kahn's algorithm) |
| 803 | [Bricks Falling When Hit](hard/0803-bricks-falling-when-hit/solution.md) · [▶ animation](hard/0803-bricks-falling-when-hit/animation.html) | Hard | Array, Union-Find, Matrix | Reverse the hits and union-find with a roof node |
| 804 | [Unique Morse Code Words](easy/0804-unique-morse-code-words/solution.md) | Easy | Array, Hash Table, String | Hash set of encoded strings |
| 805 | [Split Array With Same Average](hard/0805-split-array-with-same-average/solution.md) · [▶ animation](hard/0805-split-array-with-same-average/animation.html) | Hard | Array, Hash Table, Math, Dynamic Programming, Bit Manipulation, Meet in the Middle, Bitmask | Meet in the middle on shifted subset sums |
| 806 | [Number of Lines To Write String](easy/0806-number-of-lines-to-write-string/solution.md) | Easy | Array, String | Greedy line filling simulation |
| 807 | [Max Increase to Keep City Skyline](medium/0807-max-increase-to-keep-city-skyline/solution.md) | Medium | Array, Greedy, Matrix | Row and column maxima |
| 808 | [Soup Servings](medium/0808-soup-servings/solution.md) | Medium | Math, Dynamic Programming, Probability and Statistics | Probability DP in 25 ml units with a large-n cutoff |
| 809 | [Expressive Words](medium/0809-expressive-words/solution.md) | Medium | Array, Two Pointers, String | Run-length comparison with two pointers |
| 810 | [Chalkboard XOR Game](hard/0810-chalkboard-xor-game/solution.md) · [▶ animation](hard/0810-chalkboard-xor-game/animation.html) | Hard | Array, Math, Bit Manipulation, Brainteaser, Game Theory, Zero-Sum Game, Impartial Game | Parity argument (game theory) |
| 811 | [Subdomain Visit Count](medium/0811-subdomain-visit-count/solution.md) | Medium | Array, Hash Table, String, Counting | Hash map counting over domain suffixes |
| 812 | [Largest Triangle Area](easy/0812-largest-triangle-area/solution.md) | Easy | Array, Math, Geometry, Polygons | Brute force over triples with the shoelace formula |
| 813 | [Largest Sum of Averages](medium/0813-largest-sum-of-averages/solution.md) | Medium | Array, Dynamic Programming, Prefix Sum | Interval-partition DP over suffixes with prefix sums |
| 814 | [Binary Tree Pruning](medium/0814-binary-tree-pruning/solution.md) | Medium | Tree, Depth-First Search, Binary Tree | Post-order DFS that drops 0-leaves bottom-up |
| 815 | [Bus Routes](hard/0815-bus-routes/solution.md) · [▶ animation](hard/0815-bus-routes/animation.html) | Hard | Array, Hash Table, Breadth-First Search | Level BFS where one level is one bus ride; each route expanded once |
| 816 | [Ambiguous Coordinates](medium/0816-ambiguous-coordinates/solution.md) | Medium | String, Backtracking, Enumeration | Enumerate the comma split, then the valid decimal forms of each side |
| 817 | [Linked List Components](medium/0817-linked-list-components/solution.md) | Medium | Array, Hash Table, Linked List | Hash set plus counting where a run of wanted nodes ends |
| 818 | [Race Car](hard/0818-race-car/solution.md) · [▶ animation](hard/0818-race-car/animation.html) | Hard | Dynamic Programming, Heuristic Search, A* Search | Bottom-up DP over distance: overshoot to 2^n - 1 or stop at 2^(n-1) - 1 and back up |
| 819 | [Most Common Word](easy/0819-most-common-word/solution.md) | Easy | Array, Hash Table, String, Counting | Normalize, split on non-letters, count with a hash map |
| 820 | [Short Encoding of Words](medium/0820-short-encoding-of-words/solution.md) | Medium | Array, Hash Table, String, Trie | Hash set: drop every word that is a proper suffix of another |
| 821 | [Shortest Distance to a Character](easy/0821-shortest-distance-to-a-character/solution.md) | Easy | Array, Two Pointers, String | Two passes: nearest occurrence on the left, then on the right |
| 822 | [Card Flipping Game](medium/0822-card-flipping-game/solution.md) | Medium | Array, Hash Table | Hash set of numbers on both sides of a card; smallest other number |
| 823 | [Binary Trees With Factors](medium/0823-binary-trees-with-factors/solution.md) | Medium | Array, Hash Table, Dynamic Programming, Sorting | DP over sorted values: trees(root) = 1 + sum trees(a) * trees(root / a) |
| 824 | [Goat Latin](easy/0824-goat-latin/solution.md) | Easy | String | String simulation word by word |
| 825 | [Friends Of Appropriate Ages](medium/0825-friends-of-appropriate-ages/solution.md) | Medium | Array, Two Pointers, Binary Search, Sorting | Counting sort by age plus prefix sums over the allowed age window |
| 826 | [Most Profit Assigning Work](medium/0826-most-profit-assigning-work/solution.md) | Medium | Array, Two Pointers, Binary Search, Greedy, Sorting | Sort jobs and workers, sweep with a running best profit |
| 827 | [Making A Large Island](hard/0827-making-a-large-island/solution.md) · [▶ animation](hard/0827-making-a-large-island/animation.html) | Hard | Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix | Label islands with their sizes, then try each water cell with its distinct neighbours |
| 828 | [Count Unique Characters of All Substrings of a Given String](hard/0828-count-unique-characters-of-all-substrings-of-a-given-string/solution.md) · [▶ animation](hard/0828-count-unique-characters-of-all-substrings-of-a-given-string/animation.html) | Hard | Hash Table, String, Dynamic Programming | Contribution counting with previous and next occurrence |
| 829 | [Consecutive Numbers Sum](hard/0829-consecutive-numbers-sum/solution.md) · [▶ animation](hard/0829-consecutive-numbers-sum/animation.html) | Hard | Math, Enumeration | Enumerate the length of the run up to sqrt(2n) |
| 830 | [Positions of Large Groups](easy/0830-positions-of-large-groups/solution.md) | Easy | String | Single scan over runs of equal letters |
| 831 | [Masking Personal Information](medium/0831-masking-personal-information/solution.md) | Medium | String | Case analysis and string building |
| 832 | [Flipping an Image](easy/0832-flipping-an-image/solution.md) | Easy | Array, Two Pointers, Bit Manipulation, Matrix, Simulation | Two pointers per row with XOR inversion |
| 833 | [Find And Replace in String](medium/0833-find-and-replace-in-string/solution.md) | Medium | Array, Hash Table, String, Sorting | Mark matches by position, then rebuild in one scan |
| 834 | [Sum of Distances in Tree](hard/0834-sum-of-distances-in-tree/solution.md) · [▶ animation](hard/0834-sum-of-distances-in-tree/animation.html) | Hard | Dynamic Programming, Tree, Depth-First Search, Graph Theory, DP on Trees | Re-rooting DP with subtree sizes |
| 835 | [Image Overlap](medium/0835-image-overlap/solution.md) | Medium | Array, Matrix | Count shift vectors between pairs of ones |
| 836 | [Rectangle Overlap](easy/0836-rectangle-overlap/solution.md) | Easy | Math, Geometry | Intersect the x and y intervals separately |
| 837 | [New 21 Game](medium/0837-new-21-game/solution.md) | Medium | Math, Dynamic Programming, Sliding Window, Probability and Statistics | Probability DP with a sliding window sum |
| 838 | [Push Dominoes](medium/0838-push-dominoes/solution.md) | Medium | Two Pointers, String, Dynamic Programming | Segments between pushed dominoes with virtual ends |
| 839 | [Similar String Groups](hard/0839-similar-string-groups/solution.md) · [▶ animation](hard/0839-similar-string-groups/animation.html) | Hard | Array, Hash Table, String, Depth-First Search, Breadth-First Search, Union-Find | Union-find over all similar pairs |
| 840 | [Magic Squares In Grid](medium/0840-magic-squares-in-grid/solution.md) | Medium | Array, Hash Table, Math, Matrix | Check every 3x3 window, filtering on the centre 5 |
| 841 | [Keys and Rooms](medium/0841-keys-and-rooms/solution.md) | Medium | Depth-First Search, Breadth-First Search, Graph Theory | Graph reachability with an iterative DFS |
| 842 | [Split Array into Fibonacci Sequence](medium/0842-split-array-into-fibonacci-sequence/solution.md) | Medium | String, Backtracking | Backtracking where the first two numbers fix the rest |
| 843 | [Guess the Word](hard/0843-guess-the-word/solution.md) · [▶ animation](hard/0843-guess-the-word/animation.html) | Hard | Array, Math, String, Minimax, Interactive, Game Theory | Minimax guess, then keep only words consistent with the reply |
| 844 | [Backspace String Compare](easy/0844-backspace-string-compare/solution.md) | Easy | Two Pointers, String, Stack, Simulation | Two pointers from the end, skipping deleted characters |
| 845 | [Longest Mountain in Array](medium/0845-longest-mountain-in-array/solution.md) | Medium | Array, Two Pointers, Dynamic Programming, Enumeration | One pass: climb up, then down, from each left foot |
| 846 | [Hand of Straights](medium/0846-hand-of-straights/solution.md) | Medium | Array, Hash Table, Greedy, Sorting | Greedy: the smallest card left must start a group |
| 847 | [Shortest Path Visiting All Nodes](hard/0847-shortest-path-visiting-all-nodes/solution.md) · [▶ animation](hard/0847-shortest-path-visiting-all-nodes/animation.html) | Hard | Dynamic Programming, Bit Manipulation, Breadth-First Search, Graph Theory, Bitmask | Multi-source BFS over (node, visited bitmask) states |
| 848 | [Shifting Letters](medium/0848-shifting-letters/solution.md) | Medium | Array, String, Prefix Sum | Suffix sum of shifts, kept modulo 26 |
| 849 | [Maximize Distance to Closest Person](medium/0849-maximize-distance-to-closest-person/solution.md) | Medium | Array | One pass over gaps between occupied seats, with the two walls as special cases |
| 850 | [Rectangle Area II](hard/0850-rectangle-area-ii/solution.md) · [▶ animation](hard/0850-rectangle-area-ii/animation.html) | Hard | Array, Segment Tree, Sweep Line, Ordered Set | Sweep line over x with coordinate-compressed y coverage counts |
| 851 | [Loud and Rich](medium/0851-loud-and-rich/solution.md) | Medium | Array, Depth-First Search, Graph Theory, Topological Sort, Directed Acyclic Graph | Topological order (Kahn) from richest down, propagating the quietest candidate |
| 852 | [Peak Index in a Mountain Array](medium/0852-peak-index-in-a-mountain-array/solution.md) | Medium | Array, Binary Search, Ternary Search | Binary search on the slope: compare arr[mid] with arr[mid + 1] |
| 853 | [Car Fleet](medium/0853-car-fleet/solution.md) | Medium | Array, Stack, Sorting, Monotonic Stack | Sort by position from the target back, count strictly slower arrival times |
| 854 | [K-Similar Strings](hard/0854-k-similar-strings/solution.md) · [▶ animation](hard/0854-k-similar-strings/animation.html) | Hard | Hash Table, String, Breadth-First Search | BFS over strings, only swapping to fix the first wrong position |
| 855 | [Exam Room](medium/0855-exam-room/solution.md) | Medium | Design, Heap (Priority Queue), Ordered Set | Sorted list of taken seats; scan the gaps and the two ends on each seat |
| 856 | [Score of Parentheses](medium/0856-score-of-parentheses/solution.md) | Medium | String, Stack, Bracket Sequences | Count depth: each innermost "()" adds 2^depth |
| 857 | [Minimum Cost to Hire K Workers](hard/0857-minimum-cost-to-hire-k-workers/solution.md) · [▶ animation](hard/0857-minimum-cost-to-hire-k-workers/animation.html) | Hard | Array, Greedy, Sorting, Heap (Priority Queue) | Sort by wage/quality ratio, max-heap keeps the k smallest qualities |
| 858 | [Mirror Reflection](medium/0858-mirror-reflection/solution.md) | Medium | Math, Geometry, Number Theory, Least Common Multiple, Greatest Common Divisor | Unfold the reflections: reduce p and q by their gcd and check parities |
| 859 | [Buddy Strings](easy/0859-buddy-strings/solution.md) | Easy | Hash Table, String | Count mismatched positions; equal strings need a repeated letter |
| 860 | [Lemonade Change](easy/0860-lemonade-change/solution.md) | Easy | Array, Greedy | Greedy change-making, paying back a 10 before two 5s |
| 861 | [Score After Flipping Matrix](medium/0861-score-after-flipping-matrix/solution.md) | Medium | Array, Greedy, Bit Manipulation, Matrix | Greedy: make every row start with 1, then flip columns to a majority of 1s |
| 862 | [Shortest Subarray with Sum at Least K](hard/0862-shortest-subarray-with-sum-at-least-k/solution.md) · [▶ animation](hard/0862-shortest-subarray-with-sum-at-least-k/animation.html) | Hard | Array, Binary Search, Queue, Sliding Window, Heap (Priority Queue), Prefix Sum, Monotonic Queue | Prefix sums with a monotonic deque of increasing prefix values |
| 863 | [All Nodes Distance K in Binary Tree](medium/0863-all-nodes-distance-k-in-binary-tree/solution.md) | Medium | Hash Table, Tree, Depth-First Search, Breadth-First Search, Binary Tree | Parent map turns the tree into a graph, then BFS k steps from the target |
| 864 | [Shortest Path to Get All Keys](hard/0864-shortest-path-to-get-all-keys/solution.md) | Hard | Array, Bit Manipulation, Breadth-First Search, Matrix | BFS over (cell, collected-keys bitmask) states |
| 865 | [Smallest Subtree with all the Deepest Nodes](medium/0865-smallest-subtree-with-all-the-deepest-nodes/solution.md) | Medium | Hash Table, Tree, Depth-First Search, Breadth-First Search, Binary Tree, Binary Lifting, Lowest Common Ancestor, DP on Trees | Post-order DFS returning (depth, answer subtree) for each node |
| 866 | [Prime Palindrome](medium/0866-prime-palindrome/solution.md) | Medium | Math, Number Theory, Primality Test | Generate odd-length palindromes in increasing order and test primality |
| 867 | [Transpose Matrix](easy/0867-transpose-matrix/solution.md) | Easy | Array, Matrix, Simulation | Build the n x m result with result[j][i] = matrix[i][j] |
| 868 | [Binary Gap](easy/0868-binary-gap/solution.md) | Easy | Bit Manipulation | Scan the bits, tracking the position of the previous 1 |
| 869 | [Reordered Power of 2](medium/0869-reordered-power-of-2/solution.md) | Medium | Hash Table, Math, Sorting, Counting, Enumeration | Compare the sorted digit signature with every power of two |
| 870 | [Advantage Shuffle](medium/0870-advantage-shuffle/solution.md) | Medium | Array, Two Pointers, Greedy, Sorting | Greedy: strongest beats strongest it can, else sacrifice the weakest |
| 871 | [Minimum Number of Refueling Stops](hard/0871-minimum-number-of-refueling-stops/solution.md) | Hard | Array, Dynamic Programming, Greedy, Heap (Priority Queue) | Greedy with a max-heap of passed stations |
| 872 | [Leaf-Similar Trees](easy/0872-leaf-similar-trees/solution.md) | Easy | Tree, Depth-First Search, Binary Tree | DFS leaf sequence comparison |
| 873 | [Length of Longest Fibonacci Subsequence](medium/0873-length-of-longest-fibonacci-subsequence/solution.md) | Medium | Array, Hash Table, Dynamic Programming | DP on the last two elements with a value index |
| 874 | [Walking Robot Simulation](medium/0874-walking-robot-simulation/solution.md) | Medium | Array, Hash Table, Simulation | Direction-vector simulation with a hash set of obstacles |
| 875 | [Koko Eating Bananas](medium/0875-koko-eating-bananas/solution.md) | Medium | Array, Binary Search | Binary search on the answer |
| 876 | [Middle of the Linked List](easy/0876-middle-of-the-linked-list/solution.md) | Easy | Linked List, Two Pointers | Slow and fast pointers |
| 877 | [Stone Game](medium/0877-stone-game/solution.md) | Medium | Array, Math, Dynamic Programming, Minimax, Game Theory, Zero-Sum Game | Interval DP on score difference |
| 878 | [Nth Magical Number](hard/0878-nth-magical-number/solution.md) · [▶ animation](hard/0878-nth-magical-number/animation.html) | Hard | Math, Binary Search, Least Common Multiple, Inclusion-Exclusion Principle | Binary search on the answer with inclusion-exclusion |
| 879 | [Profitable Schemes](hard/0879-profitable-schemes/solution.md) · [▶ animation](hard/0879-profitable-schemes/animation.html) | Hard | Array, Dynamic Programming, Knapsack Problem, 0-1 Knapsack | 0/1 knapsack DP with capped profit |
| 880 | [Decoded String at Index](medium/0880-decoded-string-at-index/solution.md) | Medium | String, Stack | Track decoded length, then unwind backwards with modulo |
| 881 | [Boats to Save People](medium/0881-boats-to-save-people/solution.md) | Medium | Array, Two Pointers, Greedy, Sorting, Timsort | Sort and greedy two pointers |
| 882 | [Reachable Nodes In Subdivided Graph](hard/0882-reachable-nodes-in-subdivided-graph/solution.md) · [▶ animation](hard/0882-reachable-nodes-in-subdivided-graph/animation.html) | Hard | Graph Theory, Heap (Priority Queue), Shortest Path, Dijkstra's Algorithm | Dijkstra, then count partial walks along each edge |
| 883 | [Projection Area of 3D Shapes](easy/0883-projection-area-of-3d-shapes/solution.md) | Easy | Array, Math, Geometry, Matrix | Count cells and row/column maxima |
| 884 | [Uncommon Words from Two Sentences](easy/0884-uncommon-words-from-two-sentences/solution.md) | Easy | Hash Table, String, Counting | Word counting across both sentences |
| 885 | [Spiral Matrix III](medium/0885-spiral-matrix-iii/solution.md) | Medium | Array, Matrix, Simulation | Simulate the spiral with run lengths 1,1,2,2,3,3,... and keep only in-grid cells |
| 886 | [Possible Bipartition](medium/0886-possible-bipartition/solution.md) | Medium | Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Graph Coloring, Bipartite Graph | BFS two-coloring of the dislike graph |
| 887 | [Super Egg Drop](hard/0887-super-egg-drop/solution.md) · [▶ animation](hard/0887-super-egg-drop/animation.html) | Hard | Math, Binary Search, Dynamic Programming | Reverse DP: floors coverable with m moves and j eggs |
| 888 | [Fair Candy Swap](easy/0888-fair-candy-swap/solution.md) | Easy | Array, Hash Table, Binary Search, Sorting | Fixed difference y - x from the sums, then a hash-set lookup |
| 889 | [Construct Binary Tree from Preorder and Postorder Traversal](medium/0889-construct-binary-tree-from-preorder-and-postorder-traversal/solution.md) | Medium | Array, Hash Table, Divide and Conquer, Tree, Binary Tree | Divide and conquer: the left child's postorder index gives the subtree size |
| 890 | [Find and Replace Pattern](medium/0890-find-and-replace-pattern/solution.md) | Medium | Array, Hash Table, String | Two hash maps to check a letter bijection |
| 891 | [Sum of Subsequence Widths](hard/0891-sum-of-subsequence-widths/solution.md) | Hard | Array, Math, Sorting | Sort, then count each element's contribution as max minus as min with powers of two |
| 892 | [Surface Area of 3D Shapes](easy/0892-surface-area-of-3d-shapes/solution.md) | Easy | Array, Math, Geometry, Matrix | Add each tower's area, subtract faces shared with right and lower neighbours |
| 893 | [Groups of Special-Equivalent Strings](medium/0893-groups-of-special-equivalent-strings/solution.md) | Medium | Array, Hash Table, String, Sorting | Canonical key: sorted even-index letters plus sorted odd-index letters |
| 894 | [All Possible Full Binary Trees](medium/0894-all-possible-full-binary-trees/solution.md) | Medium | Dynamic Programming, Tree, Recursion, Memoization, Binary Tree | Memoized recursion over odd left-subtree sizes |
| 895 | [Maximum Frequency Stack](hard/0895-maximum-frequency-stack/solution.md) · [▶ animation](hard/0895-maximum-frequency-stack/animation.html) | Hard | Hash Table, Stack, Design, Ordered Set | One stack per frequency level plus a count map |
| 896 | [Monotonic Array](easy/0896-monotonic-array/solution.md) | Easy | Array | One pass with two flags (can still be non-decreasing / non-increasing) |
| 897 | [Increasing Order Search Tree](easy/0897-increasing-order-search-tree/solution.md) | Easy | Stack, Tree, Depth-First Search, Binary Search Tree, Binary Tree | In-order traversal relinking nodes onto a tail pointer |
| 898 | [Bitwise ORs of Subarrays](medium/0898-bitwise-ors-of-subarrays/solution.md) | Medium | Array, Dynamic Programming, Bit Manipulation | Set of ORs of subarrays ending here (at most ~30 values), rolled forward |
| 899 | [Orderly Queue](hard/0899-orderly-queue/solution.md) · [▶ animation](hard/0899-orderly-queue/animation.html) | Hard | Math, String, Sorting, Lexicographically Minimal String Rotation | Case split: k = 1 gives the minimal rotation, k >= 2 allows sorting |
| 900 | [RLE Iterator](medium/0900-rle-iterator/solution.md) | Medium | Array, Design, Counting, Iterator | Pointer into the run-length pairs, consuming counts in place |
| 901 | [Online Stock Span](medium/0901-online-stock-span/solution.md) | Medium | Stack, Design, Monotonic Stack, Data Stream | Monotonic decreasing stack of (price, span) pairs |
| 902 | [Numbers At Most N Given Digit Set](hard/0902-numbers-at-most-n-given-digit-set/solution.md) | Hard | Array, Math, String, Binary Search, Dynamic Programming | Count shorter numbers by powers, then walk the digits of n |
| 903 | [Valid Permutations for DI Sequence](hard/0903-valid-permutations-for-di-sequence/solution.md) | Hard | String, Dynamic Programming, Prefix Sum | DP over the rank of the last element with prefix sums |
| 904 | [Fruit Into Baskets](medium/0904-fruit-into-baskets/solution.md) | Medium | Array, Hash Table, Sliding Window | Sliding window holding at most two fruit types |
| 905 | [Sort Array By Parity](easy/0905-sort-array-by-parity/solution.md) | Easy | Array, Two Pointers, Sorting | Two pointers swapping evens to the front in place |
| 906 | [Super Palindromes](hard/0906-super-palindromes/solution.md) · [▶ animation](hard/0906-super-palindromes/animation.html) | Hard | Math, String, Enumeration | Enumerate palindromic roots from their halves and test the squares |
| 907 | [Sum of Subarray Minimums](medium/0907-sum-of-subarray-minimums/solution.md) | Medium | Array, Dynamic Programming, Stack, Monotonic Stack | Monotonic stack: count subarrays where each element is the minimum |
| 908 | [Smallest Range I](easy/0908-smallest-range-i/solution.md) | Easy | Array, Math | Math: shrink the gap between max and min by 2k |
| 909 | [Snakes and Ladders](medium/0909-snakes-and-ladders/solution.md) | Medium | Array, Breadth-First Search, Matrix | BFS over squares with boustrophedon index mapping |
| 910 | [Smallest Range II](medium/0910-smallest-range-ii/solution.md) | Medium | Array, Math, Greedy, Sorting | Sort, then try every split point between raised and lowered parts |
| 911 | [Online Election](medium/0911-online-election/solution.md) | Medium | Array, Hash Table, Binary Search, Design | Precompute the leader at each vote time, binary search per query |
| 912 | [Sort an Array](medium/0912-sort-an-array/solution.md) | Medium | Array, Divide and Conquer, Sorting, Heap (Priority Queue), Merge Sort, Bucket Sort, Radix Sort, Counting Sort | Merge sort with a reusable buffer |
| 913 | [Cat and Mouse](hard/0913-cat-and-mouse/solution.md) · [▶ animation](hard/0913-cat-and-mouse/animation.html) | Hard | Math, Dynamic Programming, Graph Theory, Topological Sort, Memoization, Minimax, Game Theory, Zero-Sum Game | Retrograde BFS over (mouse, cat, turn) states |
| 914 | [X of a Kind in a Deck of Cards](easy/0914-x-of-a-kind-in-a-deck-of-cards/solution.md) | Easy | Array, Hash Table, Math, Counting, Number Theory, Euclidean Algorithm, Greatest Common Divisor | GCD of the card counts |
| 915 | [Partition Array into Disjoint Intervals](medium/0915-partition-array-into-disjoint-intervals/solution.md) | Medium | Array | One pass tracking left-part max and running max |
| 916 | [Word Subsets](medium/0916-word-subsets/solution.md) | Medium | Array, Hash Table, String | Merge requirements into per-letter max counts |
| 917 | [Reverse Only Letters](easy/0917-reverse-only-letters/solution.md) | Easy | Two Pointers, String | Two pointers skipping non-letters |
| 918 | [Maximum Sum Circular Subarray](medium/0918-maximum-sum-circular-subarray/solution.md) | Medium | Array, Divide and Conquer, Dynamic Programming, Queue, Monotonic Queue | Kadane for max and min, wrap = total - min |
| 919 | [Complete Binary Tree Inserter](medium/0919-complete-binary-tree-inserter/solution.md) | Medium | Tree, Breadth-First Search, Design, Binary Tree | Level-order array of nodes; parent of index i is (i - 1) / 2 |
| 920 | [Number of Music Playlists](hard/0920-number-of-music-playlists/solution.md) · [▶ animation](hard/0920-number-of-music-playlists/animation.html) | Hard | Math, Dynamic Programming, Combinatorics | DP over length and distinct songs used |
| 921 | [Minimum Add to Make Parentheses Valid](medium/0921-minimum-add-to-make-parentheses-valid/solution.md) | Medium | String, Stack, Greedy, Bracket Sequences | Greedy balance counter |
| 922 | [Sort Array By Parity II](easy/0922-sort-array-by-parity-ii/solution.md) | Easy | Array, Two Pointers, Sorting | Two pointers over even and odd indexes, swapping misplaced pairs |
| 923 | [3Sum With Multiplicity](medium/0923-3sum-with-multiplicity/solution.md) | Medium | Array, Hash Table, Two Pointers, Sorting, Counting | Count values, enumerate value triples, combinatorics |
| 924 | [Minimize Malware Spread](hard/0924-minimize-malware-spread/solution.md) · [▶ animation](hard/0924-minimize-malware-spread/animation.html) | Hard | Array, Hash Table, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Union-find components, count infected per component |
| 925 | [Long Pressed Name](easy/0925-long-pressed-name/solution.md) | Easy | Two Pointers, String | Two pointers, extra chars must repeat the previous one |
| 926 | [Flip String to Monotone Increasing](medium/0926-flip-string-to-monotone-increasing/solution.md) | Medium | String, Dynamic Programming | One-pass DP with count of ones |
| 927 | [Three Equal Parts](hard/0927-three-equal-parts/solution.md) · [▶ animation](hard/0927-three-equal-parts/animation.html) | Hard | Array, Math | Count ones, align three pointers from each part's first one |
| 928 | [Minimize Malware Spread II](hard/0928-minimize-malware-spread-ii/solution.md) · [▶ animation](hard/0928-minimize-malware-spread-ii/animation.html) | Hard | Array, Hash Table, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Union-find on clean nodes, count infected neighbours per component |
| 929 | [Unique Email Addresses](easy/0929-unique-email-addresses/solution.md) | Easy | Array, Hash Table, String | Normalize local part, count with a hash set |
| 930 | [Binary Subarrays With Sum](medium/0930-binary-subarrays-with-sum/solution.md) | Medium | Array, Hash Table, Sliding Window, Prefix Sum | Prefix sums with a count of earlier prefixes |
| 931 | [Minimum Falling Path Sum](medium/0931-minimum-falling-path-sum/solution.md) | Medium | Array, Dynamic Programming, Matrix | Row-by-row DP over the three cells above |
| 932 | [Beautiful Array](medium/0932-beautiful-array/solution.md) | Medium | Array, Math, Divide and Conquer | Divide and conquer: odd half then even half, built by the maps 2x - 1 and 2x |
| 933 | [Number of Recent Calls](easy/0933-number-of-recent-calls/solution.md) | Easy | Design, Queue, Data Stream | Queue as a sliding time window |
| 934 | [Shortest Bridge](medium/0934-shortest-bridge/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Matrix | DFS to mark one island, then multi-source BFS |
| 935 | [Knight Dialer](medium/0935-knight-dialer/solution.md) | Medium | Dynamic Programming | DP over the last digit, one layer per length |
| 936 | [Stamping The Sequence](hard/0936-stamping-the-sequence/solution.md) · [▶ animation](hard/0936-stamping-the-sequence/animation.html) | Hard | String, Stack, Greedy, Queue | Reverse greedy: un-stamp matching windows with a queue |
| 937 | [Reorder Data in Log Files](medium/0937-reorder-data-in-log-files/solution.md) | Medium | Array, String, Sorting | Partition, then sort with a composite key |
| 938 | [Range Sum of BST](easy/0938-range-sum-of-bst/solution.md) | Easy | Tree, Depth-First Search, Binary Search Tree, Binary Tree | DFS that prunes subtrees outside the range |
| 939 | [Minimum Area Rectangle](medium/0939-minimum-area-rectangle/solution.md) | Medium | Array, Hash Table, Math, Geometry, Sorting | Diagonal pairs with a hash set of points |
| 940 | [Distinct Subsequences II](hard/0940-distinct-subsequences-ii/solution.md) · [▶ animation](hard/0940-distinct-subsequences-ii/animation.html) | Hard | String, Dynamic Programming | DP counting distinct subsequences by last letter |
| 941 | [Valid Mountain Array](easy/0941-valid-mountain-array/solution.md) | Easy | Array | Walk up, then walk down |
| 942 | [DI String Match](easy/0942-di-string-match/solution.md) | Easy | Array, Two Pointers, String, Greedy | Greedy with the lowest and highest unused numbers |
| 943 | [Find the Shortest Superstring](hard/0943-find-the-shortest-superstring/solution.md) · [▶ animation](hard/0943-find-the-shortest-superstring/animation.html) | Hard | Array, String, Dynamic Programming, Bit Manipulation, Bitmask, Hamiltonian Path | Bitmask DP over (used words, last word) maximizing overlap |
| 944 | [Delete Columns to Make Sorted](easy/0944-delete-columns-to-make-sorted/solution.md) | Easy | Array, String, Longest Increasing Subsequence | Check each column independently |
| 945 | [Minimum Increment to Make Array Unique](medium/0945-minimum-increment-to-make-array-unique/solution.md) | Medium | Array, Greedy, Sorting, Counting | Sort, then greedy next free value |
| 946 | [Validate Stack Sequences](medium/0946-validate-stack-sequences/solution.md) | Medium | Array, Stack, Simulation | Stack simulation with greedy pops |
| 947 | [Most Stones Removed with Same Row or Column](medium/0947-most-stones-removed-with-same-row-or-column/solution.md) | Medium | Hash Table, Depth-First Search, Union-Find, Graph Theory, Bipartite Graph | Union-find on rows and columns |
| 948 | [Bag of Tokens](medium/0948-bag-of-tokens/solution.md) | Medium | Array, Two Pointers, Greedy, Sorting | Greedy two pointers on sorted tokens |
| 949 | [Largest Time for Given Digits](medium/0949-largest-time-for-given-digits/solution.md) | Medium | Array, String, Backtracking, Enumeration | Enumerate all digit permutations |
| 950 | [Reveal Cards In Increasing Order](medium/0950-reveal-cards-in-increasing-order/solution.md) | Medium | Array, Queue, Sorting, Simulation | Queue simulation of positions |
| 951 | [Flip Equivalent Binary Trees](medium/0951-flip-equivalent-binary-trees/solution.md) | Medium | Tree, Depth-First Search, Binary Tree | Recursive pairing of subtrees (iterative stack) |
| 952 | [Largest Component Size by Common Factor](hard/0952-largest-component-size-by-common-factor/solution.md) · [▶ animation](hard/0952-largest-component-size-by-common-factor/animation.html) | Hard | Array, Hash Table, Math, Union-Find, Number Theory, Prime Factorization | Union-find through prime factors |
| 953 | [Verifying an Alien Dictionary](easy/0953-verifying-an-alien-dictionary/solution.md) | Easy | Array, Hash Table, String | Rank map and adjacent-pair comparison |
| 954 | [Array of Doubled Pairs](medium/0954-array-of-doubled-pairs/solution.md) | Medium | Array, Hash Table, Greedy, Sorting | Greedy pairing by absolute value with counts |
| 955 | [Delete Columns to Make Sorted II](medium/0955-delete-columns-to-make-sorted-ii/solution.md) | Medium | Array, String, Greedy | Greedy columns with settled-pair flags |
| 956 | [Tallest Billboard](hard/0956-tallest-billboard/solution.md) · [▶ animation](hard/0956-tallest-billboard/animation.html) | Hard | Array, Dynamic Programming, Meet in the Middle, Knapsack Problem, 0-1 Knapsack | DP over height difference (0-1 knapsack) |
| 957 | [Prison Cells After N Days](medium/0957-prison-cells-after-n-days/solution.md) | Medium | Array, Hash Table, Math, Bit Manipulation, Floyd's Cycle Finding Algorithm | Bitmask simulation with cycle detection |
| 958 | [Check Completeness of a Binary Tree](medium/0958-check-completeness-of-a-binary-tree/solution.md) | Medium | Tree, Breadth-First Search, Binary Tree | BFS that stops trusting nodes after the first gap |
| 959 | [Regions Cut By Slashes](medium/0959-regions-cut-by-slashes/solution.md) | Medium | Array, Hash Table, Depth-First Search, Breadth-First Search, Union-Find, Matrix, Planar Graph | Union-find over four triangles per cell |
| 960 | [Delete Columns to Make Sorted III](hard/0960-delete-columns-to-make-sorted-iii/solution.md) · [▶ animation](hard/0960-delete-columns-to-make-sorted-iii/animation.html) | Hard | Array, String, Dynamic Programming | Longest increasing subsequence over columns |
| 961 | [N-Repeated Element in Size 2N Array](easy/0961-n-repeated-element-in-size-2n-array/solution.md) | Easy | Array, Hash Table, Pigeonhole Principle | Hash set: first value seen twice |
| 962 | [Maximum Width Ramp](medium/0962-maximum-width-ramp/solution.md) | Medium | Array, Two Pointers, Stack, Monotonic Stack | Decreasing stack of start candidates, scan ends from the right |
| 963 | [Minimum Area Rectangle II](medium/0963-minimum-area-rectangle-ii/solution.md) | Medium | Array, Hash Table, Math, Geometry | Group point pairs as diagonals by midpoint and length |
| 964 | [Least Operators to Express Number](hard/0964-least-operators-to-express-number/solution.md) · [▶ animation](hard/0964-least-operators-to-express-number/animation.html) | Hard | Math, Dynamic Programming, Memoization | Digit DP in base x with exact and carry states |
| 965 | [Univalued Binary Tree](easy/0965-univalued-binary-tree/solution.md) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Iterative DFS comparing with the root value |
| 966 | [Vowel Spellchecker](medium/0966-vowel-spellchecker/solution.md) | Medium | Array, Hash Table, String | Three hash lookups: exact, lowercase, vowel-masked |
| 967 | [Numbers With Same Consecutive Differences](medium/0967-numbers-with-same-consecutive-differences/solution.md) | Medium | Backtracking, Breadth-First Search | BFS that appends one digit per level |
| 968 | [Binary Tree Cameras](hard/0968-binary-tree-cameras/solution.md) · [▶ animation](hard/0968-binary-tree-cameras/animation.html) | Hard | Dynamic Programming, Tree, Depth-First Search, Binary Tree, DP on Trees | Greedy post-order with three node states |
| 969 | [Pancake Sorting](medium/0969-pancake-sorting/solution.md) | Medium | Array, Two Pointers, Greedy, Sorting | Two flips per size bring the largest unsorted value to its place |
| 970 | [Powerful Integers](medium/0970-powerful-integers/solution.md) | Medium | Hash Table, Math, Enumeration | Enumerate the few powers of each base into a set |
| 971 | [Flip Binary Tree To Match Preorder Traversal](medium/0971-flip-binary-tree-to-match-preorder-traversal/solution.md) | Medium | Tree, Depth-First Search, Binary Tree | Preorder DFS that flips exactly when the right child is next in voyage |
| 972 | [Equal Rational Numbers](hard/0972-equal-rational-numbers/solution.md) · [▶ animation](hard/0972-equal-rational-numbers/animation.html) | Hard | Math, String | Convert each decimal to an exact reduced fraction |
| 973 | [K Closest Points to Origin](medium/0973-k-closest-points-to-origin/solution.md) | Medium | Array, Math, Divide and Conquer, Geometry, Sorting, Heap (Priority Queue), Quickselect, K-D Tree | Quickselect on squared distance |
| 974 | [Subarray Sums Divisible by K](medium/0974-subarray-sums-divisible-by-k/solution.md) | Medium | Array, Hash Table, Prefix Sum | Prefix sums counted by remainder mod k |
| 975 | [Odd Even Jump](hard/0975-odd-even-jump/solution.md) · [▶ animation](hard/0975-odd-even-jump/animation.html) | Hard | Array, Dynamic Programming, Stack, Sorting, Monotonic Stack, Ordered Set | Next-jump targets via sorted indices and a monotonic stack, then DP from the right |
| 976 | [Largest Perimeter Triangle](easy/0976-largest-perimeter-triangle/solution.md) | Easy | Array, Math, Greedy, Sorting, Quicksort, Polygons | Sort descending and test consecutive triples |
| 977 | [Squares of a Sorted Array](easy/0977-squares-of-a-sorted-array/solution.md) | Easy | Array, Two Pointers, Sorting | Two pointers from both ends, filling the result from the back |
| 978 | [Longest Turbulent Subarray](medium/0978-longest-turbulent-subarray/solution.md) | Medium | Array, Dynamic Programming, Sliding Window | DP with two states: last step up or last step down |
| 979 | [Distribute Coins in Binary Tree](medium/0979-distribute-coins-in-binary-tree/solution.md) | Medium | Tree, Depth-First Search, Binary Tree, DP on Trees | Post-order DFS returning each subtree's coin surplus |
| 980 | [Unique Paths III](hard/0980-unique-paths-iii/solution.md) · [▶ animation](hard/0980-unique-paths-iii/animation.html) | Hard | Array, Backtracking, Bit Manipulation, Matrix, Hamiltonian Path | Backtracking DFS counting the cells still to visit |
| 981 | [Time Based Key-Value Store](medium/0981-time-based-key-value-store/solution.md) | Medium | Hash Table, String, Binary Search, Design | Hash map of append-only timestamp lists with binary search |
| 982 | [Triples with Bitwise AND Equal To Zero](hard/0982-triples-with-bitwise-and-equal-to-zero/solution.md) · [▶ animation](hard/0982-triples-with-bitwise-and-equal-to-zero/animation.html) | Hard | Array, Hash Table, Bit Manipulation | Count pair ANDs, then sum over subsets for the third element |
| 983 | [Minimum Cost For Tickets](medium/0983-minimum-cost-for-tickets/solution.md) | Medium | Array, Dynamic Programming | Bottom-up DP over calendar days, last pass ending today |
| 984 | [String Without AAA or BBB](medium/0984-string-without-aaa-or-bbb/solution.md) | Medium | String, Greedy | Greedy: write the more plentiful letter unless it would make three in a row |
| 985 | [Sum of Even Numbers After Queries](medium/0985-sum-of-even-numbers-after-queries/solution.md) | Medium | Array, Simulation | Maintain the running even sum, adjusting only the changed element |
| 986 | [Interval List Intersections](medium/0986-interval-list-intersections/solution.md) | Medium | Array, Two Pointers, Sweep Line | Two pointers, advancing the interval that ends first |
| 987 | [Vertical Order Traversal of a Binary Tree](hard/0987-vertical-order-traversal-of-a-binary-tree/solution.md) · [▶ animation](hard/0987-vertical-order-traversal-of-a-binary-tree/animation.html) | Hard | Hash Table, Tree, Depth-First Search, Breadth-First Search, Sorting, Binary Tree | DFS with coordinates, then sort by (column, row, value) |
| 988 | [Smallest String Starting From Leaf](medium/0988-smallest-string-starting-from-leaf/solution.md) | Medium | String, Backtracking, Tree, Depth-First Search, Binary Tree | DFS carrying the leaf-to-root string, compare full strings at leaves |
| 989 | [Add to Array-Form of Integer](easy/0989-add-to-array-form-of-integer/solution.md) | Easy | Array, Math | Digit-by-digit addition using k as the carry |
| 990 | [Satisfiability of Equality Equations](medium/0990-satisfiability-of-equality-equations/solution.md) | Medium | Array, String, Union-Find, Graph Theory | Union-find: merge on ==, then check every != |
| 991 | [Broken Calculator](medium/0991-broken-calculator/solution.md) | Medium | Math, Greedy | Greedy in reverse: halve the target when even, else add 1 |
| 992 | [Subarrays with K Different Integers](hard/0992-subarrays-with-k-different-integers/solution.md) · [▶ animation](hard/0992-subarrays-with-k-different-integers/animation.html) | Hard | Array, Hash Table, Sliding Window, Counting | Sliding window: atMost(k) - atMost(k - 1) |
| 993 | [Cousins in Binary Tree](easy/0993-cousins-in-binary-tree/solution.md) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Level-order BFS tracking each node's parent |
| 994 | [Rotting Oranges](medium/0994-rotting-oranges/solution.md) | Medium | Array, Breadth-First Search, Matrix | Multi-source BFS, one level per minute |
| 995 | [Minimum Number of K Consecutive Bit Flips](hard/0995-minimum-number-of-k-consecutive-bit-flips/solution.md) · [▶ animation](hard/0995-minimum-number-of-k-consecutive-bit-flips/animation.html) | Hard | Array, Bit Manipulation, Queue, Sliding Window, Prefix Sum, Brute-Force Search | Greedy left-to-right flips with a difference array of active flips |
| 996 | [Number of Squareful Arrays](hard/0996-number-of-squareful-arrays/solution.md) · [▶ animation](hard/0996-number-of-squareful-arrays/animation.html) | Hard | Array, Hash Table, Math, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask | Backtracking over distinct permutations with square-sum pruning |
| 997 | [Find the Town Judge](easy/0997-find-the-town-judge/solution.md) | Easy | Array, Hash Table, Graph Theory | In-degree minus out-degree counting |
| 998 | [Maximum Binary Tree II](medium/0998-maximum-binary-tree-ii/solution.md) | Medium | Tree, Binary Tree | Walk the right spine and splice in the new node |
| 999 | [Available Captures for Rook](easy/0999-available-captures-for-rook/solution.md) | Easy | Array, Matrix, Simulation | Scan the four directions from the rook |
| 1000 | [Minimum Cost to Merge Stones](hard/1000-minimum-cost-to-merge-stones/solution.md) · [▶ animation](hard/1000-minimum-cost-to-merge-stones/animation.html) | Hard | Array, Dynamic Programming, Prefix Sum | Interval DP with splits stepping by k - 1 and prefix sums |
| 1001 | [Grid Illumination](hard/1001-grid-illumination/solution.md) · [▶ animation](hard/1001-grid-illumination/animation.html) | Hard | Array, Hash Table | Hash counters per row, column and both diagonals |
| 1002 | [Find Common Characters](easy/1002-find-common-characters/solution.md) | Easy | Array, Hash Table, String | Minimum of per-word letter counts |
| 1003 | [Check If Word Is Valid After Substitutions](medium/1003-check-if-word-is-valid-after-substitutions/solution.md) | Medium | String, Stack | Stack that removes each completed "abc" |
| 1004 | [Max Consecutive Ones III](medium/1004-max-consecutive-ones-iii/solution.md) | Medium | Array, Binary Search, Sliding Window, Prefix Sum | Sliding window with at most k zeros |
| 1005 | [Maximize Sum Of Array After K Negations](easy/1005-maximize-sum-of-array-after-k-negations/solution.md) | Easy | Array, Greedy, Sorting | Greedy: sort, flip negatives, spend leftover flips on the smallest value |
| 1006 | [Clumsy Factorial](medium/1006-clumsy-factorial/solution.md) | Medium | Math, Stack, Simulation | Simulation in groups of four terms |
| 1007 | [Minimum Domino Rotations For Equal Row](medium/1007-minimum-domino-rotations-for-equal-row/solution.md) | Medium | Array, Greedy | Try the two values of the first domino |
| 1008 | [Construct Binary Search Tree from Preorder Traversal](medium/1008-construct-binary-search-tree-from-preorder-traversal/solution.md) | Medium | Array, Stack, Tree, Binary Search Tree, Monotonic Stack, Binary Tree | Monotonic stack of nodes awaiting a right child |
| 1009 | [Complement of Base 10 Integer](easy/1009-complement-of-base-10-integer/solution.md) | Easy | Bit Manipulation | XOR with an all-ones mask of the same width |
| 1010 | [Pairs of Songs With Total Durations Divisible by 60](medium/1010-pairs-of-songs-with-total-durations-divisible-by-60/solution.md) | Medium | Array, Hash Table, Counting | Count remainders mod 60 and pair complements |
| 1011 | [Capacity To Ship Packages Within D Days](medium/1011-capacity-to-ship-packages-within-d-days/solution.md) | Medium | Array, Binary Search | Binary search on the answer (capacity) with a greedy check |
| 1012 | [Numbers With Repeated Digits](hard/1012-numbers-with-repeated-digits/solution.md) · [▶ animation](hard/1012-numbers-with-repeated-digits/animation.html) | Hard | Math, Dynamic Programming | Digit counting: count numbers with all distinct digits, subtract |
| 1013 | [Partition Array Into Three Parts With Equal Sum](easy/1013-partition-array-into-three-parts-with-equal-sum/solution.md) | Easy | Array, Greedy | Prefix sums with a greedy scan for the two cut points |
| 1014 | [Best Sightseeing Pair](medium/1014-best-sightseeing-pair/solution.md) | Medium | Array, Dynamic Programming | One pass keeping the best values[i] + i seen so far |
| 1015 | [Smallest Integer Divisible by K](medium/1015-smallest-integer-divisible-by-k/solution.md) | Medium | Hash Table, Math, Pigeonhole Principle | Remainder iteration with the pigeonhole principle |
| 1016 | [Binary String With Substrings Representing 1 To N](medium/1016-binary-string-with-substrings-representing-1-to-n/solution.md) | Medium | Hash Table, String, Bit Manipulation, Sliding Window | Collect all substring values up to 30 bits in a set |
| 1017 | [Convert to Base -2](medium/1017-convert-to-base-2/solution.md) | Medium | Math | Repeated division by -2 with non-negative remainders |
| 1018 | [Binary Prefix Divisible By 5](easy/1018-binary-prefix-divisible-by-5/solution.md) | Easy | Array, Bit Manipulation | Running remainder mod 5 |
| 1019 | [Next Greater Node In Linked List](medium/1019-next-greater-node-in-linked-list/solution.md) | Medium | Array, Linked List, Stack, Monotonic Stack | Copy to array, then a decreasing monotonic stack of indices |
| 1020 | [Number of Enclaves](medium/1020-number-of-enclaves/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix | Flood fill from the border, count the land left unvisited |
| 1021 | [Remove Outermost Parentheses](easy/1021-remove-outermost-parentheses/solution.md) | Easy | String, Stack, Bracket Sequences | Depth counter instead of a stack |
| 1022 | [Sum of Root To Leaf Binary Numbers](easy/1022-sum-of-root-to-leaf-binary-numbers/solution.md) | Easy | Tree, Depth-First Search, Binary Tree | DFS carrying the path's value (shift left, add bit) |
| 1023 | [Camelcase Matching](medium/1023-camelcase-matching/solution.md) | Medium | Array, Two Pointers, String, Trie, String Matching | Two pointers: subsequence check that rejects extra uppercase |
| 1024 | [Video Stitching](medium/1024-video-stitching/solution.md) | Medium | Array, Dynamic Programming, Greedy | Greedy interval cover (Jump Game II style) |
| 1025 | [Divisor Game](easy/1025-divisor-game/solution.md) | Easy | Math, Dynamic Programming, Brainteaser, Game Theory, Impartial Game | Parity argument (checked against a win/lose DP) |
| 1026 | [Maximum Difference Between Node and Ancestor](medium/1026-maximum-difference-between-node-and-ancestor/solution.md) | Medium | Tree, Depth-First Search, Binary Tree | DFS carrying the path's min and max |
| 1027 | [Longest Arithmetic Subsequence](medium/1027-longest-arithmetic-subsequence/solution.md) | Medium | Array, Hash Table, Binary Search, Dynamic Programming | DP over (end index, difference) with a hash map per index |
| 1028 | [Recover a Tree From Preorder Traversal](hard/1028-recover-a-tree-from-preorder-traversal/solution.md) · [▶ animation](hard/1028-recover-a-tree-from-preorder-traversal/animation.html) | Hard | String, Tree, Depth-First Search, Binary Tree | Stack of the current path indexed by depth |
| 1029 | [Two City Scheduling](medium/1029-two-city-scheduling/solution.md) | Medium | Array, Greedy, Sorting, Hungarian Algorithm, Successive Shortest Path Algorithm | Greedy: sort by cost difference |
| 1030 | [Matrix Cells in Distance Order](easy/1030-matrix-cells-in-distance-order/solution.md) | Easy | Array, Math, Geometry, Sorting, Matrix | Bucket sort by distance |
| 1031 | [Maximum Sum of Two Non-Overlapping Subarrays](medium/1031-maximum-sum-of-two-non-overlapping-subarrays/solution.md) | Medium | Array, Dynamic Programming, Sliding Window | Prefix sums with best-window-so-far, both orders |
| 1032 | [Stream of Characters](hard/1032-stream-of-characters/solution.md) · [▶ animation](hard/1032-stream-of-characters/animation.html) | Hard | Array, String, Design, Trie, Data Stream, Aho–Corasick Algorithm | Trie of reversed words, walked from the newest letter |
| 1033 | [Moving Stones Until Consecutive](medium/1033-moving-stones-until-consecutive/solution.md) | Medium | Math, Brainteaser | Case analysis on the two gaps |
| 1034 | [Coloring A Border](medium/1034-coloring-a-border/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Matrix | Flood fill, collect border cells, paint afterwards |
| 1035 | [Uncrossed Lines](medium/1035-uncrossed-lines/solution.md) | Medium | Array, Dynamic Programming, Longest Common Subsequence | Longest common subsequence DP (one row) |
| 1036 | [Escape a Large Maze](hard/1036-escape-a-large-maze/solution.md) · [▶ animation](hard/1036-escape-a-large-maze/animation.html) | Hard | Array, Hash Table, Depth-First Search, Breadth-First Search, Bidirectional Search | BFS capped by the largest area the blocks can enclose, from both ends |
| 1037 | [Valid Boomerang](easy/1037-valid-boomerang/solution.md) | Easy | Array, Math, Geometry | Cross product is non-zero |
| 1038 | [Binary Search Tree to Greater Sum Tree](medium/1038-binary-search-tree-to-greater-sum-tree/solution.md) | Medium | Tree, Depth-First Search, Binary Search Tree, Binary Tree | Reverse in-order traversal with a running sum |
| 1039 | [Minimum Score Triangulation of Polygon](medium/1039-minimum-score-triangulation-of-polygon/solution.md) | Medium | Array, Dynamic Programming, Triangulation, Polygons | Interval DP over the triangle on edge (i, j) |
| 1040 | [Moving Stones Until Consecutive II](medium/1040-moving-stones-until-consecutive-ii/solution.md) | Medium | Array, Math, Sliding Window, Sorting | Sort, sliding window of width n for the minimum, gap counting for the maximum |
| 1041 | [Robot Bounded In Circle](medium/1041-robot-bounded-in-circle/solution.md) | Medium | Math, String, Simulation | Simulate one pass, then check position and heading |
| 1042 | [Flower Planting With No Adjacent](medium/1042-flower-planting-with-no-adjacent/solution.md) | Medium | Depth-First Search, Breadth-First Search, Graph Theory, Graph Coloring | Greedy graph coloring |
| 1043 | [Partition Array for Maximum Sum](medium/1043-partition-array-for-maximum-sum/solution.md) | Medium | Array, Dynamic Programming | Prefix DP over the length of the last block |
| 1044 | [Longest Duplicate Substring](hard/1044-longest-duplicate-substring/solution.md) · [▶ animation](hard/1044-longest-duplicate-substring/animation.html) | Hard | String, Binary Search, Sliding Window, Rolling Hash, Suffix Array, Hash Function, Suffix Automaton, Suffix Tree, Z Algorithm, Boyer–Moore String-Search Algorithm | Binary search on length with a Rabin-Karp rolling hash |
| 1046 | [Last Stone Weight](easy/1046-last-stone-weight/solution.md) | Easy | Array, Heap (Priority Queue) | Max-heap simulation |
| 1047 | [Remove All Adjacent Duplicates In String](easy/1047-remove-all-adjacent-duplicates-in-string/solution.md) | Easy | String, Stack | Stack of kept characters |
| 1048 | [Longest String Chain](medium/1048-longest-string-chain/solution.md) | Medium | Array, Hash Table, Two Pointers, String, Dynamic Programming, Sorting | Sort by length, DP over words with a hash map of predecessors |
| 1049 | [Last Stone Weight II](medium/1049-last-stone-weight-ii/solution.md) | Medium | Array, Dynamic Programming, Knapsack Problem, 0-1 Knapsack | 0/1 knapsack subset-sum up to half the total |
| 1051 | [Height Checker](easy/1051-height-checker/solution.md) | Easy | Array, Sorting, Counting Sort, Bubble Sort | Counting sort, then compare position by position |
| 1052 | [Grumpy Bookstore Owner](medium/1052-grumpy-bookstore-owner/solution.md) | Medium | Array, Sliding Window | Fixed-size sliding window over the customers lost to grumpiness |
| 1053 | [Previous Permutation With One Swap](medium/1053-previous-permutation-with-one-swap/solution.md) | Medium | Array, Greedy | Greedy: rightmost descent, swap with the leftmost copy of the largest smaller value |
| 1054 | [Distant Barcodes](medium/1054-distant-barcodes/solution.md) | Medium | Array, Hash Table, Greedy, Sorting, Heap (Priority Queue), Counting | Fill even then odd slots by frequency |
| 1061 | [Lexicographically Smallest Equivalent String](medium/1061-lexicographically-smallest-equivalent-string/solution.md) | Medium | String, Union-Find | Union-find on 26 letters, rooted at the smallest letter |
| 1071 | [Greatest Common Divisor of Strings](easy/1071-greatest-common-divisor-of-strings/solution.md) | Easy | Math, String, Euclidean Algorithm, Greatest Common Divisor | Concatenation test, then Euclid's gcd on the lengths |
| 1072 | [Flip Columns For Maximum Number of Equal Rows](medium/1072-flip-columns-for-maximum-number-of-equal-rows/solution.md) | Medium | Array, Hash Table, Matrix | Normalise each row (row or its complement) and count patterns in a hash map |
| 1073 | [Adding Two Negabinary Numbers](medium/1073-adding-two-negabinary-numbers/solution.md) | Medium | Array, Math | Column addition in base -2 with a carry of -(sum >> 1) |
| 1074 | [Number of Submatrices That Sum to Target](hard/1074-number-of-submatrices-that-sum-to-target/solution.md) · [▶ animation](hard/1074-number-of-submatrices-that-sum-to-target/animation.html) | Hard | Array, Hash Table, Matrix, Prefix Sum | Fix a row band, then count 1D subarray sums with prefix sums and a hash map |
| 1078 | [Occurrences After Bigram](easy/1078-occurrences-after-bigram/solution.md) | Easy | String | Split into words and slide a window of three |
| 1079 | [Letter Tile Possibilities](medium/1079-letter-tile-possibilities/solution.md) | Medium | Hash Table, String, Backtracking, Counting | Backtracking over letter counts |
| 1080 | [Insufficient Nodes in Root to Leaf Paths](medium/1080-insufficient-nodes-in-root-to-leaf-paths/solution.md) | Medium | Tree, Depth-First Search, Binary Tree | Post-order DFS that prunes children with no sufficient path |
| 1081 | [Smallest Subsequence of Distinct Characters](medium/1081-smallest-subsequence-of-distinct-characters/solution.md) | Medium | String, Stack, Greedy, Monotonic Stack | Greedy monotonic stack with last-occurrence indexes |
| 1089 | [Duplicate Zeros](easy/1089-duplicate-zeros/solution.md) | Easy | Array, Two Pointers | Count the shift, then copy backwards in place |
| 1090 | [Largest Values From Labels](medium/1090-largest-values-from-labels/solution.md) | Medium | Array, Hash Table, Greedy, Sorting, Counting | Sort by value, greedily take items whose label still has room |
| 1091 | [Shortest Path in Binary Matrix](medium/1091-shortest-path-in-binary-matrix/solution.md) | Medium | Array, Breadth-First Search, Matrix | BFS over the 8-connected grid |
| 1092 | [Shortest Common Supersequence](hard/1092-shortest-common-supersequence/solution.md) · [▶ animation](hard/1092-shortest-common-supersequence/animation.html) | Hard | String, Dynamic Programming, Longest Common Subsequence | LCS table and reconstruction |
| 1093 | [Statistics from a Large Sample](medium/1093-statistics-from-a-large-sample/solution.md) | Medium | Array, Math, Probability and Statistics | Statistics straight from the frequency table, median by cumulative counts |
| 1094 | [Car Pooling](medium/1094-car-pooling/solution.md) | Medium | Array, Sorting, Heap (Priority Queue), Simulation, Prefix Sum | Difference array over positions, then a running prefix sum |
| 1095 | [Find in Mountain Array](hard/1095-find-in-mountain-array/solution.md) · [▶ animation](hard/1095-find-in-mountain-array/animation.html) | Hard | Array, Binary Search, Interactive, Ternary Search | Three binary searches |
| 1096 | [Brace Expansion II](hard/1096-brace-expansion-ii/solution.md) · [▶ animation](hard/1096-brace-expansion-ii/animation.html) | Hard | Hash Table, String, Backtracking, Stack, Breadth-First Search, Sorting | Recursive descent parser: union of concatenation products of sets |
| 1103 | [Distribute Candies to People](easy/1103-distribute-candies-to-people/solution.md) | Easy | Math, Simulation | Simulate the growing handouts round by round |
| 1104 | [Path In Zigzag Labelled Binary Tree](medium/1104-path-in-zigzag-labelled-binary-tree/solution.md) | Medium | Math, Tree, Binary Tree | Mirror the label inside its row, then halve to climb |
| 1105 | [Filling Bookcase Shelves](medium/1105-filling-bookcase-shelves/solution.md) | Medium | Array, Dynamic Programming | Prefix DP: try every group of books for the last shelf |
| 1106 | [Parsing A Boolean Expression](hard/1106-parsing-a-boolean-expression/solution.md) · [▶ animation](hard/1106-parsing-a-boolean-expression/animation.html) | Hard | String, Stack, Recursion | Stack: reduce each group when its ')' arrives |
| 1108 | [Defanging an IP Address](easy/1108-defanging-an-ip-address/solution.md) | Easy | String | Build a new string, replacing each dot |
| 1109 | [Corporate Flight Bookings](medium/1109-corporate-flight-bookings/solution.md) | Medium | Array, Prefix Sum | Difference array, then a running prefix sum |
| 1110 | [Delete Nodes And Return Forest](medium/1110-delete-nodes-and-return-forest/solution.md) | Medium | Array, Hash Table, Tree, Depth-First Search, Binary Tree | DFS that detaches deleted nodes and collects new roots |
| 1111 | [Maximum Nesting Depth of Two Valid Parentheses Strings](medium/1111-maximum-nesting-depth-of-two-valid-parentheses-strings/solution.md) | Medium | String, Stack, Bracket Sequences | Split by parity of nesting level |
| 1122 | [Relative Sort Array](easy/1122-relative-sort-array/solution.md) | Easy | Array, Hash Table, Sorting, Counting Sort, Quicksort, Bubble Sort | Counting sort guided by the order of arr2 |
| 1123 | [Lowest Common Ancestor of Deepest Leaves](medium/1123-lowest-common-ancestor-of-deepest-leaves/solution.md) | Medium | Hash Table, Tree, Depth-First Search, Breadth-First Search, Binary Tree, Binary Lifting, Lowest Common Ancestor, DP on Trees | Post-order DFS returning (subtree height, LCA of its deepest leaves) |
| 1124 | [Longest Well-Performing Interval](medium/1124-longest-well-performing-interval/solution.md) | Medium | Array, Hash Table, Stack, Monotonic Stack, Prefix Sum | +1/-1 prefix sums with a map of first occurrences |
| 1125 | [Smallest Sufficient Team](hard/1125-smallest-sufficient-team/solution.md) · [▶ animation](hard/1125-smallest-sufficient-team/animation.html) | Hard | Array, Dynamic Programming, Bit Manipulation, Bitmask | Bitmask DP over covered skill sets with parent pointers |
| 1128 | [Number of Equivalent Domino Pairs](easy/1128-number-of-equivalent-domino-pairs/solution.md) | Easy | Array, Hash Table, Counting | Normalize each domino to a sorted key and count earlier equal keys |
| 1129 | [Shortest Path with Alternating Colors](medium/1129-shortest-path-with-alternating-colors/solution.md) | Medium | Breadth-First Search, Graph Theory | BFS over (node, color of last edge) states |
| 1130 | [Minimum Cost Tree From Leaf Values](medium/1130-minimum-cost-tree-from-leaf-values/solution.md) | Medium | Array, Dynamic Programming, Stack, Greedy, Monotonic Stack, Cartesian Tree | Greedy: remove the smallest leaf first, with a decreasing monotonic stack |
| 1131 | [Maximum of Absolute Value Expression](medium/1131-maximum-of-absolute-value-expression/solution.md) | Medium | Array, Math | Expand absolute values into 4 sign cases, max minus min |
| 1137 | [N-th Tribonacci Number](easy/1137-n-th-tribonacci-number/solution.md) | Easy | Math, Dynamic Programming, Memoization | Iterative DP with three rolling variables |
| 1138 | [Alphabet Board Path](medium/1138-alphabet-board-path/solution.md) | Medium | Hash Table, String | Grid coordinates with a safe move order |
| 1139 | [Largest 1-Bordered Square](medium/1139-largest-1-bordered-square/solution.md) | Medium | Array, Dynamic Programming, Matrix | Prefix runs of 1s (left and up) per cell |
| 1140 | [Stone Game II](medium/1140-stone-game-ii/solution.md) | Medium | Array, Math, Dynamic Programming, Minimax, Prefix Sum, Game Theory, Zero-Sum Game | Minimax DP over (start index, M) with suffix sums |
| 1143 | [Longest Common Subsequence](medium/1143-longest-common-subsequence/solution.md) | Medium | String, Dynamic Programming, Longest Common Subsequence | 2D prefix DP compressed to one row |
| 1144 | [Decrease Elements To Make Array Zigzag](medium/1144-decrease-elements-to-make-array-zigzag/solution.md) | Medium | Array, Greedy | Greedy: try both parities, lower each valley below its neighbours |
| 1145 | [Binary Tree Coloring Game](medium/1145-binary-tree-coloring-game/solution.md) | Medium | Tree, Depth-First Search, Binary Tree | Count the three regions around x and check if one holds a majority |
| 1146 | [Snapshot Array](medium/1146-snapshot-array/solution.md) | Medium | Array, Hash Table, Binary Search, Design, Persistent Data Structure | Per-index change history with binary search by snap id |
| 1147 | [Longest Chunked Palindrome Decomposition](hard/1147-longest-chunked-palindrome-decomposition/solution.md) · [▶ animation](hard/1147-longest-chunked-palindrome-decomposition/animation.html) | Hard | Two Pointers, String, Dynamic Programming, Greedy, Rolling Hash, Hash Function | Greedy: match the shortest equal prefix and suffix, then recurse inward |
| 1154 | [Day of the Year](easy/1154-day-of-the-year/solution.md) | Easy | Math, String | Sum month lengths with the Gregorian leap-year rule |
| 1155 | [Number of Dice Rolls With Target Sum](medium/1155-number-of-dice-rolls-with-target-sum/solution.md) | Medium | Dynamic Programming | DP over sums, one die at a time, with a sliding window sum |
| 1156 | [Swap For Longest Repeated Character Substring](medium/1156-swap-for-longest-repeated-character-substring/solution.md) | Medium | Hash Table, String, Sliding Window | Group runs, then extend one run or join two runs split by one character |
| 1157 | [Online Majority Element In Subarray](hard/1157-online-majority-element-in-subarray/solution.md) · [▶ animation](hard/1157-online-majority-element-in-subarray/animation.html) | Hard | Array, Binary Search, Design, Binary Indexed Tree, Segment Tree, Sqrt Decomposition, Boyer–Moore Majority Vote Algorithm | Segment tree of Boyer-Moore votes + binary search on positions |
| 1160 | [Find Words That Can Be Formed by Characters](easy/1160-find-words-that-can-be-formed-by-characters/solution.md) | Easy | Array, Hash Table, String, Counting | Letter count arrays |
| 1161 | [Maximum Level Sum of a Binary Tree](medium/1161-maximum-level-sum-of-a-binary-tree/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Level-order BFS |
| 1162 | [As Far from Land as Possible](medium/1162-as-far-from-land-as-possible/solution.md) | Medium | Array, Dynamic Programming, Breadth-First Search, Matrix | Multi-source BFS from all land cells |
| 1163 | [Last Substring in Lexicographical Order](hard/1163-last-substring-in-lexicographical-order/solution.md) · [▶ animation](hard/1163-last-substring-in-lexicographical-order/animation.html) | Hard | Two Pointers, String, Lyndon Factorization | Two candidate starts with skip-ahead comparison |
| 1169 | [Invalid Transactions](medium/1169-invalid-transactions/solution.md) | Medium | Array, Hash Table, String, Sorting | Group by name, pairwise check within each group |
| 1170 | [Compare Strings by Frequency of the Smallest Character](medium/1170-compare-strings-by-frequency-of-the-smallest-character/solution.md) | Medium | Array, Hash Table, String, Binary Search, Sorting | Bucket counts of f(word) with suffix sums |
| 1171 | [Remove Zero Sum Consecutive Nodes from Linked List](medium/1171-remove-zero-sum-consecutive-nodes-from-linked-list/solution.md) | Medium | Hash Table, Linked List | Prefix sums with a last-occurrence map, two passes |
| 1172 | [Dinner Plate Stacks](hard/1172-dinner-plate-stacks/solution.md) · [▶ animation](hard/1172-dinner-plate-stacks/animation.html) | Hard | Hash Table, Stack, Design, Heap (Priority Queue) | List of stacks plus a lazy min-heap of indexes with room |
| 1175 | [Prime Arrangements](easy/1175-prime-arrangements/solution.md) | Easy | Math, Primality Test, Sieve Theory, Prime Number Sieve | Sieve to count primes, then p! times (n - p)! modulo 1e9+7 |
| 1177 | [Can Make Palindrome from Substring](medium/1177-can-make-palindrome-from-substring/solution.md) | Medium | Array, Hash Table, String, Bit Manipulation, Prefix Sum | Prefix XOR of letter-parity bitmasks |
| 1178 | [Number of Valid Words for Each Puzzle](hard/1178-number-of-valid-words-for-each-puzzle/solution.md) · [▶ animation](hard/1178-number-of-valid-words-for-each-puzzle/animation.html) | Hard | Array, Hash Table, String, Bit Manipulation, Trie | Letter bitmasks counted in a hash map, then subset enumeration per puzzle |
| 1184 | [Distance Between Bus Stops](easy/1184-distance-between-bus-stops/solution.md) | Easy | Array | One direction's sum versus the total minus it |
| 1185 | [Day of the Week](easy/1185-day-of-the-week/solution.md) | Easy | Math | Count days from a known Friday (1971-01-01), modulo 7 |
| 1186 | [Maximum Subarray Sum with One Deletion](medium/1186-maximum-subarray-sum-with-one-deletion/solution.md) | Medium | Array, Dynamic Programming | Two-state Kadane DP (kept / one deleted) |
| 1187 | [Make Array Strictly Increasing](hard/1187-make-array-strictly-increasing/solution.md) · [▶ animation](hard/1187-make-array-strictly-increasing/animation.html) | Hard | Array, Binary Search, Dynamic Programming, Sorting, Longest Increasing Subsequence | DP over last value with binary search in sorted arr2 |
| 1189 | [Maximum Number of Balloons](easy/1189-maximum-number-of-balloons/solution.md) | Easy | Hash Table, String, Counting | Letter counting, bottleneck letter |
| 1190 | [Reverse Substrings Between Each Pair of Parentheses](medium/1190-reverse-substrings-between-each-pair-of-parentheses/solution.md) | Medium | String, Stack, Bracket Sequences | Stack-matched pairs, then a wormhole walk that flips direction |
| 1191 | [K-Concatenation Maximum Sum](medium/1191-k-concatenation-maximum-sum/solution.md) | Medium | Array, Dynamic Programming | Kadane on two copies plus (k - 2) times a positive total |
| 1192 | [Critical Connections in a Network](hard/1192-critical-connections-in-a-network/solution.md) · [▶ animation](hard/1192-critical-connections-in-a-network/animation.html) | Hard | Depth-First Search, Graph Theory, Biconnected Component, Bridge (Graph) | Tarjan's bridge finding (discovery time and low-link, iterative DFS) |
| 1200 | [Minimum Absolute Difference](easy/1200-minimum-absolute-difference/solution.md) | Easy | Array, Sorting | Sort, then scan adjacent gaps |
| 1201 | [Ugly Number III](medium/1201-ugly-number-iii/solution.md) | Medium | Math, Binary Search, Combinatorics, Number Theory, Least Common Multiple, Euclidean Algorithm, Greatest Common Divisor, Inclusion-Exclusion Principle | Binary search on the answer with inclusion-exclusion counting |
| 1202 | [Smallest String With Swaps](medium/1202-smallest-string-with-swaps/solution.md) | Medium | Array, Hash Table, String, Depth-First Search, Breadth-First Search, Union-Find, Sorting | Union-find components, then sort each component's letters |
| 1203 | [Sort Items by Groups Respecting Dependencies](hard/1203-sort-items-by-groups-respecting-dependencies/solution.md) · [▶ animation](hard/1203-sort-items-by-groups-respecting-dependencies/animation.html) | Hard | Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Directed Acyclic Graph | Two-level topological sort (groups, then items) |
| 1206 | [Design Skiplist](hard/1206-design-skiplist/solution.md) · [▶ animation](hard/1206-design-skiplist/animation.html) | Hard | Linked List, Design | Skip list with randomized tower heights |
| 1207 | [Unique Number of Occurrences](easy/1207-unique-number-of-occurrences/solution.md) | Easy | Array, Hash Table | Count with a hash map, check counts are distinct with a set |
| 1208 | [Get Equal Substrings Within Budget](medium/1208-get-equal-substrings-within-budget/solution.md) | Medium | String, Binary Search, Sliding Window, Prefix Sum | Sliding window over per-position costs |
| 1209 | [Remove All Adjacent Duplicates in String II](medium/1209-remove-all-adjacent-duplicates-in-string-ii/solution.md) | Medium | String, Stack | Stack of (character, run length) pairs |
| 1210 | [Minimum Moves to Reach Target with Rotations](hard/1210-minimum-moves-to-reach-target-with-rotations/solution.md) · [▶ animation](hard/1210-minimum-moves-to-reach-target-with-rotations/animation.html) | Hard | Array, Breadth-First Search, Matrix | BFS over (row, col, orientation) states |
| 1217 | [Minimum Cost to Move Chips to The Same Position](easy/1217-minimum-cost-to-move-chips-to-the-same-position/solution.md) | Easy | Array, Math, Greedy | Parity counting: odd vs even positions |
| 1218 | [Longest Arithmetic Subsequence of Given Difference](medium/1218-longest-arithmetic-subsequence-of-given-difference/solution.md) | Medium | Array, Hash Table, Dynamic Programming | DP keyed by value in a hash map |
| 1219 | [Path with Maximum Gold](medium/1219-path-with-maximum-gold/solution.md) | Medium | Array, Backtracking, Matrix | Backtracking DFS from every gold cell |
| 1220 | [Count Vowels Permutation](hard/1220-count-vowels-permutation/solution.md) · [▶ animation](hard/1220-count-vowels-permutation/animation.html) | Hard | Dynamic Programming | DP over the last letter (5 rolling counters) |
| 1221 | [Split a String in Balanced Strings](easy/1221-split-a-string-in-balanced-strings/solution.md) | Easy | String, Greedy, Counting | Greedy cut whenever the running balance hits zero |
| 1222 | [Queens That Can Attack the King](medium/1222-queens-that-can-attack-the-king/solution.md) | Medium | Array, Matrix, Simulation | Walk the 8 rays out from the king |
| 1223 | [Dice Roll Simulation](hard/1223-dice-roll-simulation/solution.md) · [▶ animation](hard/1223-dice-roll-simulation/animation.html) | Hard | Array, Dynamic Programming | DP over (last face, current run length) |
| 1224 | [Maximum Equal Frequency](hard/1224-maximum-equal-frequency/solution.md) · [▶ animation](hard/1224-maximum-equal-frequency/animation.html) | Hard | Array, Hash Table | Counts of counts, checking three shapes per prefix |
| 1227 | [Airplane Seat Assignment Probability](medium/1227-airplane-seat-assignment-probability/solution.md) | Medium | Math, Dynamic Programming, Brainteaser, Probability and Statistics | Symmetry argument (closed form) |
| 1232 | [Check If It Is a Straight Line](easy/1232-check-if-it-is-a-straight-line/solution.md) | Easy | Array, Math, Geometry | Cross product against the first segment |
| 1233 | [Remove Sub-Folders from the Filesystem](medium/1233-remove-sub-folders-from-the-filesystem/solution.md) | Medium | Array, String, Depth-First Search, Trie | Sort, then compare with the last kept folder plus a slash |
| 1234 | [Replace the Substring for Balanced String](medium/1234-replace-the-substring-for-balanced-string/solution.md) | Medium | String, Sliding Window | Shortest window whose outside stays within quota |
| 1235 | [Maximum Profit in Job Scheduling](hard/1235-maximum-profit-in-job-scheduling/solution.md) · [▶ animation](hard/1235-maximum-profit-in-job-scheduling/animation.html) | Hard | Array, Binary Search, Dynamic Programming, Sorting | DP over jobs sorted by end time with binary search |
| 1237 | [Find Positive Integer Solution for a Given Equation](medium/1237-find-positive-integer-solution-for-a-given-equation/solution.md) | Medium | Math, Two Pointers, Binary Search, Interactive | Two pointers on a monotone grid (staircase walk) |
| 1238 | [Circular Permutation in Binary Representation](medium/1238-circular-permutation-in-binary-representation/solution.md) | Medium | Math, Backtracking, Bit Manipulation | Gray code shifted by XOR with start |
| 1239 | [Maximum Length of a Concatenated String with Unique Characters](medium/1239-maximum-length-of-a-concatenated-string-with-unique-characters/solution.md) | Medium | Array, String, Backtracking, Bit Manipulation | Backtracking over subsets with letter bitmasks |
| 1240 | [Tiling a Rectangle with the Fewest Squares](hard/1240-tiling-a-rectangle-with-the-fewest-squares/solution.md) · [▶ animation](hard/1240-tiling-a-rectangle-with-the-fewest-squares/animation.html) | Hard | Backtracking | Skyline backtracking with branch-and-bound pruning |
| 1247 | [Minimum Swaps to Make Strings Equal](medium/1247-minimum-swaps-to-make-strings-equal/solution.md) | Medium | Math, String, Greedy | Count the two kinds of mismatch and pair them greedily |
| 1248 | [Count Number of Nice Subarrays](medium/1248-count-number-of-nice-subarrays/solution.md) | Medium | Array, Hash Table, Math, Sliding Window, Prefix Sum | Prefix counts of odd numbers |
| 1249 | [Minimum Remove to Make Valid Parentheses](medium/1249-minimum-remove-to-make-valid-parentheses/solution.md) | Medium | String, Stack | Stack of open-bracket indexes, drop unmatched brackets |
| 1250 | [Check If It Is a Good Array](hard/1250-check-if-it-is-a-good-array/solution.md) · [▶ animation](hard/1250-check-if-it-is-a-good-array/animation.html) | Hard | Array, Math, Number Theory, Bézout's Lemma, Euclidean Algorithm, Greatest Common Divisor, Extended Euclidean Algorithm | GCD of all numbers (Bezout's identity) |
| 1252 | [Cells with Odd Values in a Matrix](easy/1252-cells-with-odd-values-in-a-matrix/solution.md) | Easy | Array, Math, Simulation | Count odd rows and odd columns |
| 1253 | [Reconstruct a 2-Row Binary Matrix](medium/1253-reconstruct-a-2-row-binary-matrix/solution.md) | Medium | Array, Greedy, Matrix | Greedy: place the forced 2-columns, then split the 1-columns |
| 1254 | [Number of Closed Islands](medium/1254-number-of-closed-islands/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix | Flood fill: sink border islands, then count the rest |
| 1255 | [Maximum Score Words Formed by Letters](hard/1255-maximum-score-words-formed-by-letters/solution.md) · [▶ animation](hard/1255-maximum-score-words-formed-by-letters/animation.html) | Hard | Array, Hash Table, String, Dynamic Programming, Backtracking, Bit Manipulation, Counting, Bitmask | Backtracking over subsets of words with letter counts |
| 1260 | [Shift 2D Grid](easy/1260-shift-2d-grid/solution.md) | Easy | Array, Matrix, Simulation | Index arithmetic on the flattened grid |
| 1261 | [Find Elements in a Contaminated Binary Tree](medium/1261-find-elements-in-a-contaminated-binary-tree/solution.md) | Medium | Hash Table, Tree, Depth-First Search, Breadth-First Search, Design, Binary Tree | DFS recovery of heap-style values into a hash set |
| 1262 | [Greatest Sum Divisible by Three](medium/1262-greatest-sum-divisible-by-three/solution.md) | Medium | Array, Dynamic Programming, Greedy, Sorting | DP over the remainder mod 3 |
| 1263 | [Minimum Moves to Move a Box to Their Target Location](hard/1263-minimum-moves-to-move-a-box-to-their-target-location/solution.md) · [▶ animation](hard/1263-minimum-moves-to-move-a-box-to-their-target-location/animation.html) | Hard | Array, Breadth-First Search, Heap (Priority Queue), Matrix | 0-1 BFS over (box, player) states |
| 1266 | [Minimum Time Visiting All Points](easy/1266-minimum-time-visiting-all-points/solution.md) | Easy | Array, Math, Geometry | Chebyshev distance between consecutive points |
| 1267 | [Count Servers that Communicate](medium/1267-count-servers-that-communicate/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix, Counting | Row and column counts, two passes |
| 1268 | [Search Suggestions System](medium/1268-search-suggestions-system/solution.md) | Medium | Array, String, Binary Search, Trie, Sorting, Heap (Priority Queue) | Sort, then lower-bound binary search per prefix |
| 1269 | [Number of Ways to Stay in the Same Place After Some Steps](hard/1269-number-of-ways-to-stay-in-the-same-place-after-some-steps/solution.md) · [▶ animation](hard/1269-number-of-ways-to-stay-in-the-same-place-after-some-steps/animation.html) | Hard | Dynamic Programming | Position DP over steps, width capped at steps / 2 + 1 |
| 1275 | [Find Winner on a Tic Tac Toe Game](easy/1275-find-winner-on-a-tic-tac-toe-game/solution.md) | Easy | Array, Hash Table, Matrix, Simulation | Signed line counters (+1 for A, -1 for B) |
| 1276 | [Number of Burgers with No Waste of Ingredients](medium/1276-number-of-burgers-with-no-waste-of-ingredients/solution.md) | Medium | Math | Solve a 2 x 2 linear system, check integrality and signs |
| 1277 | [Count Square Submatrices with All Ones](medium/1277-count-square-submatrices-with-all-ones/solution.md) | Medium | Array, Dynamic Programming, Matrix | Largest-square DP; each cell's value counts the squares ending there |
| 1278 | [Palindrome Partitioning III](hard/1278-palindrome-partitioning-iii/solution.md) · [▶ animation](hard/1278-palindrome-partitioning-iii/animation.html) | Hard | String, Dynamic Programming | Interval cost table plus partition DP over (parts, prefix) |
| 1281 | [Subtract the Product and Sum of Digits of an Integer](easy/1281-subtract-the-product-and-sum-of-digits-of-an-integer/solution.md) | Easy | Math | Digit extraction with modulo and division |
| 1282 | [Group the People Given the Group Size They Belong To](medium/1282-group-the-people-given-the-group-size-they-belong-to/solution.md) | Medium | Array, Hash Table, Greedy | Greedy bucketing by group size |
| 1283 | [Find the Smallest Divisor Given a Threshold](medium/1283-find-the-smallest-divisor-given-a-threshold/solution.md) | Medium | Array, Binary Search | Binary search on the answer |
| 1284 | [Minimum Number of Flips to Convert Binary Matrix to Zero Matrix](hard/1284-minimum-number-of-flips-to-convert-binary-matrix-to-zero-matrix/solution.md) · [▶ animation](hard/1284-minimum-number-of-flips-to-convert-binary-matrix-to-zero-matrix/animation.html) | Hard | Array, Hash Table, Bit Manipulation, Breadth-First Search, Matrix | BFS over bitmask states |
| 1286 | [Iterator for Combination](medium/1286-iterator-for-combination/solution.md) | Medium | String, Backtracking, Design, Iterator | Next combination by advancing an index array |
| 1287 | [Element Appearing More Than 25% In Sorted Array](easy/1287-element-appearing-more-than-25-in-sorted-array/solution.md) | Easy | Array | Compare each element with the one a quarter further on |
| 1288 | [Remove Covered Intervals](medium/1288-remove-covered-intervals/solution.md) | Medium | Array, Sorting | Sort by start, longest first, and track the furthest end |
| 1289 | [Minimum Falling Path Sum II](hard/1289-minimum-falling-path-sum-ii/solution.md) · [▶ animation](hard/1289-minimum-falling-path-sum-ii/animation.html) | Hard | Array, Dynamic Programming, Matrix | Row-by-row DP keeping the two smallest sums |
| 1290 | [Convert Binary Number in a Linked List to Integer](easy/1290-convert-binary-number-in-a-linked-list-to-integer/solution.md) | Easy | Linked List, Math | Horner's rule while walking the list |
| 1291 | [Sequential Digits](medium/1291-sequential-digits/solution.md) | Medium | Enumeration | Enumerate windows of "123456789" by length |
| 1292 | [Maximum Side Length of a Square with Sum Less than or Equal to Threshold](medium/1292-maximum-side-length-of-a-square-with-sum-less-than-or-equal-to-threshold/solution.md) | Medium | Array, Binary Search, Matrix, Prefix Sum | 2D prefix sums, grow the best side by one |
| 1293 | [Shortest Path in a Grid with Obstacles Elimination](hard/1293-shortest-path-in-a-grid-with-obstacles-elimination/solution.md) · [▶ animation](hard/1293-shortest-path-in-a-grid-with-obstacles-elimination/animation.html) | Hard | Array, Breadth-First Search, Matrix | BFS over (cell, eliminations left) |
| 1295 | [Find Numbers with Even Number of Digits](easy/1295-find-numbers-with-even-number-of-digits/solution.md) | Easy | Array, Math | Count digits by repeated division |
| 1296 | [Divide Array in Sets of K Consecutive Numbers](medium/1296-divide-array-in-sets-of-k-consecutive-numbers/solution.md) | Medium | Array, Hash Table, Greedy, Sorting | Greedy from the smallest value with a count map |
| 1297 | [Maximum Number of Occurrences of a Substring](medium/1297-maximum-number-of-occurrences-of-a-substring/solution.md) | Medium | Hash Table, String, Sliding Window | Fixed window of minSize plus a substring count map |
| 1298 | [Maximum Candies You Can Get from Boxes](hard/1298-maximum-candies-you-can-get-from-boxes/solution.md) · [▶ animation](hard/1298-maximum-candies-you-can-get-from-boxes/animation.html) | Hard | Array, Breadth-First Search, Graph Theory | BFS that opens a box once it is both held and unlockable |
| 1299 | [Replace Elements with Greatest Element on Right Side](easy/1299-replace-elements-with-greatest-element-on-right-side/solution.md) | Easy | Array | Right-to-left scan with a running maximum |
| 1300 | [Sum of Mutated Array Closest to Target](medium/1300-sum-of-mutated-array-closest-to-target/solution.md) | Medium | Array, Binary Search, Sorting | Sort, then solve for the cap on the right segment |
| 1301 | [Number of Paths with Max Score](hard/1301-number-of-paths-with-max-score/solution.md) · [▶ animation](hard/1301-number-of-paths-with-max-score/animation.html) | Hard | Array, Dynamic Programming, Matrix | Grid DP storing (best score, count of best paths) |
| 1302 | [Deepest Leaves Sum](medium/1302-deepest-leaves-sum/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Binary Tree | BFS level by level, keep the last level's sum |
| 1304 | [Find N Unique Integers Sum up to Zero](easy/1304-find-n-unique-integers-sum-up-to-zero/solution.md) | Easy | Array, Math | Symmetric pairs k and -k, plus 0 when n is odd |
| 1305 | [All Elements in Two Binary Search Trees](medium/1305-all-elements-in-two-binary-search-trees/solution.md) | Medium | Tree, Depth-First Search, Binary Search Tree, Sorting, Binary Tree | In-order traversal of each BST, then merge two sorted lists |
| 1306 | [Jump Game III](medium/1306-jump-game-iii/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search | BFS over indexes with a visited array |
| 1307 | [Verbal Arithmetic Puzzle](hard/1307-verbal-arithmetic-puzzle/solution.md) · [▶ animation](hard/1307-verbal-arithmetic-puzzle/animation.html) | Hard | Array, Math, String, Backtracking | Column-by-column backtracking with carry, result digit forced |
| 1309 | [Decrypt String from Alphabet to Integer Mapping](easy/1309-decrypt-string-from-alphabet-to-integer-mapping/solution.md) | Easy | String | Left-to-right scan, look two characters ahead for '#' |
| 1310 | [XOR Queries of a Subarray](medium/1310-xor-queries-of-a-subarray/solution.md) | Medium | Array, Bit Manipulation, Prefix Sum | Prefix XOR: range XOR = prefix[r+1] ^ prefix[l] |
| 1311 | [Get Watched Videos by Your Friends](medium/1311-get-watched-videos-by-your-friends/solution.md) | Medium | Array, Hash Table, Breadth-First Search, Graph Theory, Sorting | Level-by-level BFS, then count and sort by (frequency, name) |
| 1312 | [Minimum Insertion Steps to Make a String Palindrome](hard/1312-minimum-insertion-steps-to-make-a-string-palindrome/solution.md) · [▶ animation](hard/1312-minimum-insertion-steps-to-make-a-string-palindrome/animation.html) | Hard | String, Dynamic Programming | Interval DP on s[i..j] with a 1D rolling array |
| 1313 | [Decompress Run-Length Encoded List](easy/1313-decompress-run-length-encoded-list/solution.md) | Easy | Array | Walk the (freq, val) pairs and expand each |
| 1314 | [Matrix Block Sum](medium/1314-matrix-block-sum/solution.md) | Medium | Array, Matrix, Prefix Sum | 2D prefix sums with clamped rectangle bounds |
| 1315 | [Sum of Nodes with Even-Valued Grandparent](medium/1315-sum-of-nodes-with-even-valued-grandparent/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Binary Tree | DFS carrying parent and grandparent parity |
| 1316 | [Distinct Echo Substrings](hard/1316-distinct-echo-substrings/solution.md) · [▶ animation](hard/1316-distinct-echo-substrings/animation.html) | Hard | String, Trie, Rolling Hash, Suffix Array, Hash Function, Suffix Automaton, Suffix Tree | Longest-common-prefix DP with first-occurrence test |
| 1317 | [Convert Integer to the Sum of Two No-Zero Integers](easy/1317-convert-integer-to-the-sum-of-two-no-zero-integers/solution.md) | Easy | Math | Try a = 1, 2, ... and check both parts digit by digit |
| 1318 | [Minimum Flips to Make a OR b Equal to c](medium/1318-minimum-flips-to-make-a-or-b-equal-to-c/solution.md) | Medium | Bit Manipulation | Independent per-bit counting |
| 1319 | [Number of Operations to Make Network Connected](medium/1319-number-of-operations-to-make-network-connected/solution.md) | Medium | Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Union-Find component count |
| 1320 | [Minimum Distance to Type a Word Using Two Fingers](hard/1320-minimum-distance-to-type-a-word-using-two-fingers/solution.md) · [▶ animation](hard/1320-minimum-distance-to-type-a-word-using-two-fingers/animation.html) | Hard | String, Dynamic Programming | DP over the idle finger's position |
| 1323 | [Maximum 69 Number](easy/1323-maximum-69-number/solution.md) | Easy | Math, Greedy | Greedy: flip the most significant 6 |
| 1324 | [Print Words Vertically](medium/1324-print-words-vertically/solution.md) | Medium | Array, String, Simulation | Column-wise simulation with right trim |
| 1325 | [Delete Leaves With a Given Value](medium/1325-delete-leaves-with-a-given-value/solution.md) | Medium | Tree, Depth-First Search, Binary Tree | Post-order pruning |
| 1326 | [Minimum Number of Taps to Open to Water a Garden](hard/1326-minimum-number-of-taps-to-open-to-water-a-garden/solution.md) · [▶ animation](hard/1326-minimum-number-of-taps-to-open-to-water-a-garden/animation.html) | Hard | Array, Dynamic Programming, Greedy | Interval cover as Jump Game II greedy |
| 1328 | [Break a Palindrome](medium/1328-break-a-palindrome/solution.md) | Medium | String, Greedy | Greedy: first non-'a' in the left half, else last char to 'b' |
| 1329 | [Sort the Matrix Diagonally](medium/1329-sort-the-matrix-diagonally/solution.md) | Medium | Array, Sorting, Matrix | Collect, sort and write back each diagonal |
| 1330 | [Reverse Subarray To Maximize Array Value](hard/1330-reverse-subarray-to-maximize-array-value/solution.md) · [▶ animation](hard/1330-reverse-subarray-to-maximize-array-value/animation.html) | Hard | Array, Math, Greedy | Boundary-pair gain analysis (max of mins vs min of maxes) |
| 1331 | [Rank Transform of an Array](easy/1331-rank-transform-of-an-array/solution.md) | Easy | Array, Hash Table, Sorting | Sort distinct values, map value to rank |
| 1332 | [Remove Palindromic Subsequences](easy/1332-remove-palindromic-subsequences/solution.md) | Easy | Two Pointers, String | Observation: answer is 1 if palindrome, else 2 |
| 1333 | [Filter Restaurants by Vegan-Friendly, Price and Distance](medium/1333-filter-restaurants-by-vegan-friendly-price-and-distance/solution.md) | Medium | Array, Sorting | Filter, then sort by a composite key |
| 1334 | [Find the City With the Smallest Number of Neighbors at a Threshold Distance](medium/1334-find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/solution.md) | Medium | Dynamic Programming, Graph Theory, Shortest Path, Dijkstra's Algorithm, Bellman–Ford Algorithm, Floyd–Warshall Algorithm | Floyd–Warshall all-pairs shortest paths |
| 1335 | [Minimum Difficulty of a Job Schedule](hard/1335-minimum-difficulty-of-a-job-schedule/solution.md) · [▶ animation](hard/1335-minimum-difficulty-of-a-job-schedule/animation.html) | Hard | Array, Dynamic Programming | Partition DP over days with a running max |
| 1337 | [The K Weakest Rows in a Matrix](easy/1337-the-k-weakest-rows-in-a-matrix/solution.md) | Easy | Array, Binary Search, Sorting, Heap (Priority Queue), Matrix | Binary search soldier counts, sort by (count, index) |
| 1338 | [Reduce Array Size to The Half](medium/1338-reduce-array-size-to-the-half/solution.md) | Medium | Array, Hash Table, Greedy, Sorting, Heap (Priority Queue) | Greedy: remove the most frequent values first |
| 1339 | [Maximum Product of Splitted Binary Tree](medium/1339-maximum-product-of-splitted-binary-tree/solution.md) | Medium | Tree, Depth-First Search, Binary Tree | Subtree sums in post-order, best split near half the total |
| 1340 | [Jump Game V](hard/1340-jump-game-v/solution.md) · [▶ animation](hard/1340-jump-game-v/animation.html) | Hard | Array, Dynamic Programming, Sorting | DP over indices sorted by height |
| 1342 | [Number of Steps to Reduce a Number to Zero](easy/1342-number-of-steps-to-reduce-a-number-to-zero/solution.md) | Easy | Math, Bit Manipulation | Count bits: length plus ones minus one |
| 1343 | [Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold](medium/1343-number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/solution.md) | Medium | Array, Sliding Window | Fixed-size sliding window sum |
| 1344 | [Angle Between Hands of a Clock](medium/1344-angle-between-hands-of-a-clock/solution.md) | Medium | Math | Angular speed of each hand, take the smaller arc |
| 1345 | [Jump Game IV](hard/1345-jump-game-iv/solution.md) · [▶ animation](hard/1345-jump-game-iv/animation.html) | Hard | Array, Hash Table, Breadth-First Search | BFS, clearing each value group after its first use |
| 1346 | [Check If N and Its Double Exist](easy/1346-check-if-n-and-its-double-exist/solution.md) | Easy | Array, Hash Table, Two Pointers, Binary Search, Sorting | Hash set of seen values, look up double and half |
| 1347 | [Minimum Number of Steps to Make Two Strings Anagram](medium/1347-minimum-number-of-steps-to-make-two-strings-anagram/solution.md) | Medium | Hash Table, String, Counting | Letter count difference, sum the positive part |
| 1348 | [Tweet Counts Per Frequency](medium/1348-tweet-counts-per-frequency/solution.md) | Medium | Hash Table, String, Binary Search, Design, Sorting, Ordered Set | Sorted time lists per name, binary search and bucket by chunk |
| 1349 | [Maximum Students Taking Exam](hard/1349-maximum-students-taking-exam/solution.md) · [▶ animation](hard/1349-maximum-students-taking-exam/animation.html) | Hard | Array, Dynamic Programming, Bit Manipulation, Matrix, Bitmask, Maximum Flow, Maximum Matching, Bipartite Graph, Edmonds–Karp Algorithm, MPM Algorithm, Push-Relabel Algorithm, Minimum Cut, Matching (Graph), Flow Network, Dinic's Algorithm | Row-by-row bitmask DP |
| 1351 | [Count Negative Numbers in a Sorted Matrix](easy/1351-count-negative-numbers-in-a-sorted-matrix/solution.md) | Easy | Array, Binary Search, Matrix | Staircase walk from the bottom-left corner |
| 1352 | [Product of the Last K Numbers](medium/1352-product-of-the-last-k-numbers/solution.md) | Medium | Array, Math, Design, Data Stream, Prefix Sum | Prefix products reset at every zero |
| 1353 | [Maximum Number of Events That Can Be Attended](medium/1353-maximum-number-of-events-that-can-be-attended/solution.md) | Medium | Array, Greedy, Sorting, Heap (Priority Queue) | Day sweep with a min-heap of end days (earliest deadline first) |
| 1354 | [Construct Target Array With Multiple Sums](hard/1354-construct-target-array-with-multiple-sums/solution.md) · [▶ animation](hard/1354-construct-target-array-with-multiple-sums/animation.html) | Hard | Array, Heap (Priority Queue) | Reverse simulation with a max-heap and modulo |
| 1356 | [Sort Integers by The Number of 1 Bits](easy/1356-sort-integers-by-the-number-of-1-bits/solution.md) | Easy | Array, Bit Manipulation, Sorting, Counting | Sort with a composite key (popcount, value) |
| 1357 | [Apply Discount Every n Orders](medium/1357-apply-discount-every-n-orders/solution.md) | Medium | Array, Hash Table, Design | Price lookup table plus a customer counter |
| 1358 | [Number of Substrings Containing All Three Characters](medium/1358-number-of-substrings-containing-all-three-characters/solution.md) | Medium | Hash Table, String, Sliding Window | Count by right end using the last position of each letter |
| 1359 | [Count All Valid Pickup and Delivery Options](hard/1359-count-all-valid-pickup-and-delivery-options/solution.md) · [▶ animation](hard/1359-count-all-valid-pickup-and-delivery-options/animation.html) | Hard | Math, Dynamic Programming, Combinatorics | Counting by insertion: product of i(2i-1) |
| 1360 | [Number of Days Between Two Dates](easy/1360-number-of-days-between-two-dates/solution.md) | Easy | Math, String | Convert each date to a day count from a fixed epoch |
| 1361 | [Validate Binary Tree Nodes](medium/1361-validate-binary-tree-nodes/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Binary Tree | In-degree check for a unique root, then BFS to confirm all nodes are reached |
| 1362 | [Closest Divisors](medium/1362-closest-divisors/solution.md) | Medium | Math, Prime Factorization | Scan divisors downward from the square root |
| 1363 | [Largest Multiple of Three](hard/1363-largest-multiple-of-three/solution.md) · [▶ animation](hard/1363-largest-multiple-of-three/animation.html) | Hard | Array, Math, Dynamic Programming, Greedy, Sorting | Digit counting with greedy removal by remainder mod 3 |
| 1365 | [How Many Numbers Are Smaller Than the Current Number](easy/1365-how-many-numbers-are-smaller-than-the-current-number/solution.md) | Easy | Array, Hash Table, Sorting, Counting Sort | Counting array with prefix sums |
| 1366 | [Rank Teams by Votes](medium/1366-rank-teams-by-votes/solution.md) | Medium | Array, Hash Table, String, Sorting, Counting | Per-position vote counts as a sort key |
| 1367 | [Linked List in Binary Tree](medium/1367-linked-list-in-binary-tree/solution.md) | Medium | Linked List, Tree, Depth-First Search, Binary Tree | KMP automaton carried down a tree DFS |
| 1368 | [Minimum Cost to Make at Least One Valid Path in a Grid](hard/1368-minimum-cost-to-make-at-least-one-valid-path-in-a-grid/solution.md) · [▶ animation](hard/1368-minimum-cost-to-make-at-least-one-valid-path-in-a-grid/animation.html) | Hard | Array, Breadth-First Search, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path, 0-1 BFS, Dijkstra's Algorithm | 0-1 BFS (deque shortest path with edge weights 0 and 1) |
| 1370 | [Increasing Decreasing String](easy/1370-increasing-decreasing-string/solution.md) | Easy | Hash Table, String, Counting | Letter counts swept up and down alternately |
| 1371 | [Find the Longest Substring Containing Vowels in Even Counts](medium/1371-find-the-longest-substring-containing-vowels-in-even-counts/solution.md) | Medium | Hash Table, String, Bit Manipulation, Prefix Sum | Prefix parity bitmask with first-occurrence table |
| 1372 | [Longest ZigZag Path in a Binary Tree](medium/1372-longest-zigzag-path-in-a-binary-tree/solution.md) | Medium | Dynamic Programming, Tree, Depth-First Search, Binary Tree, DP on Trees | Top-down DFS carrying the zigzag length for each last direction |
| 1373 | [Maximum Sum BST in Binary Tree](hard/1373-maximum-sum-bst-in-binary-tree/solution.md) · [▶ animation](hard/1373-maximum-sum-bst-in-binary-tree/animation.html) | Hard | Dynamic Programming, Tree, Depth-First Search, Binary Search Tree, Binary Tree, DP on Trees | Post-order DP returning (is BST, min, max, sum) per subtree |
| 1374 | [Generate a String With Characters That Have Odd Counts](easy/1374-generate-a-string-with-characters-that-have-odd-counts/solution.md) | Easy | String | Parity case split: n of one letter, or n - 1 of one and 1 of another |
| 1375 | [Number of Times Binary String Is Prefix-Aligned](medium/1375-number-of-times-binary-string-is-prefix-aligned/solution.md) | Medium | Array | Running prefix maximum |
| 1376 | [Time Needed to Inform All Employees](medium/1376-time-needed-to-inform-all-employees/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search | DFS over the management tree |
| 1377 | [Frog Position After T Seconds](hard/1377-frog-position-after-t-seconds/solution.md) · [▶ animation](hard/1377-frog-position-after-t-seconds/animation.html) | Hard | Tree, Depth-First Search, Breadth-First Search, Graph Theory | BFS with path probabilities |
| 1379 | [Find a Corresponding Node of a Binary Tree in a Clone of That Tree](easy/1379-find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree/solution.md) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Lockstep DFS over both trees, matching target by identity |
| 1380 | [Lucky Numbers in a Matrix](easy/1380-lucky-numbers-in-a-matrix/solution.md) | Easy | Array, Matrix | Row minima and column maxima |
| 1381 | [Design a Stack With Increment Operation](medium/1381-design-a-stack-with-increment-operation/solution.md) | Medium | Array, Stack, Design | Lazy increments on an array stack |
| 1382 | [Balance a Binary Search Tree](medium/1382-balance-a-binary-search-tree/solution.md) | Medium | Divide and Conquer, Greedy, Tree, Depth-First Search, Binary Search Tree, Binary Tree | In-order to a sorted list, then rebuild from the middle out |
| 1383 | [Maximum Performance of a Team](hard/1383-maximum-performance-of-a-team/solution.md) · [▶ animation](hard/1383-maximum-performance-of-a-team/animation.html) | Hard | Array, Greedy, Sorting, Heap (Priority Queue) | Sort by efficiency and keep top-k speeds in a min-heap |
| 1385 | [Find the Distance Value Between Two Arrays](easy/1385-find-the-distance-value-between-two-arrays/solution.md) | Easy | Array, Two Pointers, Binary Search, Sorting | Sorting and binary search |
| 1386 | [Cinema Seat Allocation](medium/1386-cinema-seat-allocation/solution.md) | Medium | Array, Hash Table, Greedy, Bit Manipulation | Per-row bitmask of reserved seats |
| 1387 | [Sort Integers by The Power Value](medium/1387-sort-integers-by-the-power-value/solution.md) | Medium | Dynamic Programming, Memoization, Sorting | Memoized Collatz steps and custom sort |
| 1388 | [Pizza With 3n Slices](hard/1388-pizza-with-3n-slices/solution.md) · [▶ animation](hard/1388-pizza-with-3n-slices/animation.html) | Hard | Array, Dynamic Programming, Greedy, Heap (Priority Queue) | Circular DP choosing non-adjacent slices |
| 1389 | [Create Target Array in the Given Order](easy/1389-create-target-array-in-the-given-order/solution.md) | Easy | Array, Simulation | Simulate list insertions |
| 1390 | [Four Divisors](medium/1390-four-divisors/solution.md) | Medium | Array, Math, Prime Factorization, Sieve Theory | Divisor enumeration up to the square root |
| 1391 | [Check if There is a Valid Path in a Grid](medium/1391-check-if-there-is-a-valid-path-in-a-grid/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix | DFS with two-way connection check |
| 1392 | [Longest Happy Prefix](hard/1392-longest-happy-prefix/solution.md) · [▶ animation](hard/1392-longest-happy-prefix/animation.html) | Hard | String, Rolling Hash, String Matching, Hash Function, Z Algorithm, Knuth–Morris–Pratt Algorithm | KMP prefix function |
| 1394 | [Find Lucky Integer in an Array](easy/1394-find-lucky-integer-in-an-array/solution.md) | Easy | Array, Hash Table, Counting | Frequency count |
| 1395 | [Count Number of Teams](medium/1395-count-number-of-teams/solution.md) | Medium | Array, Dynamic Programming, Binary Indexed Tree, Segment Tree | Fix the middle element and count both sides |
| 1396 | [Design Underground System](medium/1396-design-underground-system/solution.md) | Medium | Hash Table, String, Design | Two hash maps: open trips and running totals per route |
| 1397 | [Find All Good Strings](hard/1397-find-all-good-strings/solution.md) · [▶ animation](hard/1397-find-all-good-strings/animation.html) | Hard | String, Dynamic Programming, String Matching | Digit DP with a KMP automaton |
| 1399 | [Count Largest Group](easy/1399-count-largest-group/solution.md) | Easy | Hash Table, Math, Counting | Count group sizes by digit sum |
| 1400 | [Construct K Palindrome Strings](medium/1400-construct-k-palindrome-strings/solution.md) | Medium | Hash Table, String, Greedy, Counting | Count letters with odd frequency |
| 1401 | [Circle and Rectangle Overlapping](medium/1401-circle-and-rectangle-overlapping/solution.md) | Medium | Math, Geometry | Clamp the centre into the rectangle, compare squared distance |
| 1402 | [Reducing Dishes](hard/1402-reducing-dishes/solution.md) · [▶ animation](hard/1402-reducing-dishes/animation.html) | Hard | Array, Dynamic Programming, Greedy, Sorting | Sort descending, add dishes while the running suffix sum stays positive |
| 1403 | [Minimum Subsequence in Non-Increasing Order](easy/1403-minimum-subsequence-in-non-increasing-order/solution.md) | Easy | Array, Greedy, Sorting | Sort descending, take largest until sum exceeds the rest |
| 1404 | [Number of Steps to Reduce a Number in Binary Representation to One](medium/1404-number-of-steps-to-reduce-a-number-in-binary-representation-to-one/solution.md) | Medium | String, Bit Manipulation, Simulation | Right-to-left scan with a carry |
| 1405 | [Longest Happy String](medium/1405-longest-happy-string/solution.md) | Medium | String, Greedy, Heap (Priority Queue) | Greedy: write the most plentiful letter that does not make a triple |
| 1406 | [Stone Game III](hard/1406-stone-game-iii/solution.md) · [▶ animation](hard/1406-stone-game-iii/animation.html) | Hard | Array, Math, Dynamic Programming, Minimax, Game Theory, Zero-Sum Game | Suffix DP on score difference (minimax) |
| 1408 | [String Matching in an Array](easy/1408-string-matching-in-an-array/solution.md) | Easy | Array, String, String Matching | Check every word against every longer word |
| 1409 | [Queries on a Permutation With Key](medium/1409-queries-on-a-permutation-with-key/solution.md) | Medium | Array, Binary Indexed Tree, Simulation, Sqrt Decomposition | Fenwick tree over slots with free space reserved at the front |
| 1410 | [HTML Entity Parser](medium/1410-html-entity-parser/solution.md) | Medium | Hash Table, String | Single left-to-right scan matching entities at each '&' |
| 1411 | [Number of Ways to Paint N × 3 Grid](hard/1411-number-of-ways-to-paint-n-3-grid/solution.md) · [▶ animation](hard/1411-number-of-ways-to-paint-n-3-grid/animation.html) | Hard | Dynamic Programming, Graph Coloring | Row-pattern DP with two classes (ABA and ABC) |
| 1413 | [Minimum Value to Get Positive Step by Step Sum](easy/1413-minimum-value-to-get-positive-step-by-step-sum/solution.md) | Easy | Array, Prefix Sum | Minimum prefix sum |
| 1414 | [Find the Minimum Number of Fibonacci Numbers Whose Sum Is K](medium/1414-find-the-minimum-number-of-fibonacci-numbers-whose-sum-is-k/solution.md) | Medium | Math, Greedy | Greedy: subtract the largest Fibonacci number that fits (Zeckendorf) |
| 1415 | [The k-th Lexicographical String of All Happy Strings of Length n](medium/1415-the-k-th-lexicographical-string-of-all-happy-strings-of-length-n/solution.md) | Medium | String, Backtracking | Direct construction by counting block sizes (2^(n-1) per first letter) |
| 1416 | [Restore The Array](hard/1416-restore-the-array/solution.md) · [▶ animation](hard/1416-restore-the-array/animation.html) | Hard | String, Dynamic Programming | Suffix DP trying every next number of at most len(k) digits |
| 1417 | [Reformat The String](easy/1417-reformat-the-string/solution.md) | Easy | String | Split letters and digits, interleave starting with the larger group |
| 1418 | [Display Table of Food Orders in a Restaurant](medium/1418-display-table-of-food-orders-in-a-restaurant/solution.md) | Medium | Array, Hash Table, String, Sorting, Ordered Set | Count per (table, food) in nested hash maps, then sort tables numerically and foods by name |
| 1419 | [Minimum Number of Frogs Croaking](medium/1419-minimum-number-of-frogs-croaking/solution.md) | Medium | String, Counting | Count frogs waiting at each stage of 'croak'; answer is the peak number of unfinished croaks |
| 1420 | [Build Array Where You Can Find The Maximum Exactly K Comparisons](hard/1420-build-array-where-you-can-find-the-maximum-exactly-k-comparisons/solution.md) · [▶ animation](hard/1420-build-array-where-you-can-find-the-maximum-exactly-k-comparisons/animation.html) | Hard | Dynamic Programming, Prefix Sum | DP over (length, current max, cost) with a running prefix sum over smaller maxima |
| 1422 | [Maximum Score After Splitting a String](easy/1422-maximum-score-after-splitting-a-string/solution.md) | Easy | String, Prefix Sum | Slide the cut left to right, updating zeros-left and ones-right counts |
| 1423 | [Maximum Points You Can Obtain from Cards](medium/1423-maximum-points-you-can-obtain-from-cards/solution.md) | Medium | Array, Sliding Window, Prefix Sum | Complement: minimum-sum sliding window of the n - k cards left behind |
| 1424 | [Diagonal Traverse II](medium/1424-diagonal-traverse-ii/solution.md) | Medium | Array, Sorting, Heap (Priority Queue) | Bucket cells by row + col, filling rows from the bottom up |
| 1425 | [Constrained Subsequence Sum](hard/1425-constrained-subsequence-sum/solution.md) · [▶ animation](hard/1425-constrained-subsequence-sum/animation.html) | Hard | Array, Dynamic Programming, Queue, Sliding Window, Heap (Priority Queue), Monotonic Queue | DP with a monotonic deque giving the best dp value in the last k positions |
| 1431 | [Kids With the Greatest Number of Candies](easy/1431-kids-with-the-greatest-number-of-candies/solution.md) | Easy | Array | Compare each value against the maximum |
| 1432 | [Max Difference You Can Get From Changing an Integer](medium/1432-max-difference-you-can-get-from-changing-an-integer/solution.md) | Medium | Math, Greedy | Greedy digit replacement for the largest and smallest values |
| 1433 | [Check If a String Can Break Another String](medium/1433-check-if-a-string-can-break-another-string/solution.md) | Medium | String, Greedy, Sorting | Sort both strings (counting sort) and compare position by position |
| 1434 | [Number of Ways to Wear Different Hats to Each Other](hard/1434-number-of-ways-to-wear-different-hats-to-each-other/solution.md) · [▶ animation](hard/1434-number-of-ways-to-wear-different-hats-to-each-other/animation.html) | Hard | Array, Dynamic Programming, Bit Manipulation, Bitmask, Bipartite Graph, Matching (Graph), Perfect Matching | Bitmask DP over people, iterating over hats |
| 1436 | [Destination City](easy/1436-destination-city/solution.md) | Easy | Array, Hash Table, String | Hash set of starting cities; find the end city not in it |
| 1437 | [Check If All 1's Are at Least Length K Places Away](easy/1437-check-if-all-1s-are-at-least-length-k-places-away/solution.md) | Easy | Array | One pass remembering the index of the previous 1 |
| 1438 | [Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](medium/1438-longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/solution.md) | Medium | Array, Queue, Sliding Window, Heap (Priority Queue), Ordered Set, Monotonic Queue | Sliding window with monotonic max and min deques |
| 1439 | [Find the Kth Smallest Sum of a Matrix With Sorted Rows](hard/1439-find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows/solution.md) · [▶ animation](hard/1439-find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows/animation.html) | Hard | Array, Binary Search, Heap (Priority Queue), Matrix | Merge rows one by one, keeping only the k smallest partial sums |
| 1441 | [Build an Array With Stack Operations](medium/1441-build-an-array-with-stack-operations/solution.md) | Medium | Array, Stack, Simulation | Simulation: push every number up to the last target, pop the unwanted ones |
| 1442 | [Count Triplets That Can Form Two Arrays of Equal XOR](medium/1442-count-triplets-that-can-form-two-arrays-of-equal-xor/solution.md) | Medium | Array, Hash Table, Math, Bit Manipulation, Prefix Sum | Prefix XOR with count and index sum per value |
| 1443 | [Minimum Time to Collect All Apples in a Tree](medium/1443-minimum-time-to-collect-all-apples-in-a-tree/solution.md) | Medium | Hash Table, Tree, Depth-First Search, Breadth-First Search, DP on Trees | Count edges above subtrees that contain an apple |
| 1444 | [Number of Ways of Cutting a Pizza](hard/1444-number-of-ways-of-cutting-a-pizza/solution.md) · [▶ animation](hard/1444-number-of-ways-of-cutting-a-pizza/animation.html) | Hard | Array, Dynamic Programming, Memoization, Matrix, Prefix Sum | DP over remaining bottom-right piece with suffix apple counts |
| 1446 | [Consecutive Characters](easy/1446-consecutive-characters/solution.md) | Easy | String | Single pass tracking the current run length |
| 1447 | [Simplified Fractions](medium/1447-simplified-fractions/solution.md) | Medium | Math, String, Number Theory, Euclidean Algorithm, Greatest Common Divisor | Enumerate pairs and keep those with gcd 1 |
| 1448 | [Count Good Nodes in Binary Tree](medium/1448-count-good-nodes-in-binary-tree/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Binary Tree | DFS passing down the path maximum |
| 1449 | [Form Largest Integer With Digits That Add up to Target](hard/1449-form-largest-integer-with-digits-that-add-up-to-target/solution.md) · [▶ animation](hard/1449-form-largest-integer-with-digits-that-add-up-to-target/animation.html) | Hard | Array, Dynamic Programming, Knapsack Problem, Complete Knapsack | Complete knapsack for max digit count, then greedy rebuild |
| 1450 | [Number of Students Doing Homework at a Given Time](easy/1450-number-of-students-doing-homework-at-a-given-time/solution.md) | Easy | Array | Count intervals containing the query point |
| 1451 | [Rearrange Words in a Sentence](medium/1451-rearrange-words-in-a-sentence/solution.md) | Medium | String, Sorting | Stable sort of words by length |
| 1452 | [People Whose List of Favorite Companies Is Not a Subset of Another List](medium/1452-people-whose-list-of-favorite-companies-is-not-a-subset-of-another-list/solution.md) | Medium | Array, Hash Table, String | Hash sets with pairwise subset checks |
| 1453 | [Maximum Number of Darts Inside of a Circular Dartboard](hard/1453-maximum-number-of-darts-inside-of-a-circular-dartboard/solution.md) · [▶ animation](hard/1453-maximum-number-of-darts-inside-of-a-circular-dartboard/animation.html) | Hard | Array, Math, Geometry | Candidate circles through pairs of points |
| 1455 | [Check If a Word Occurs As a Prefix of Any Word in a Sentence](easy/1455-check-if-a-word-occurs-as-a-prefix-of-any-word-in-a-sentence/solution.md) | Easy | Two Pointers, String, String Matching | Split into words and test prefixes |
| 1456 | [Maximum Number of Vowels in a Substring of Given Length](medium/1456-maximum-number-of-vowels-in-a-substring-of-given-length/solution.md) | Medium | String, Sliding Window | Fixed-size sliding window |
| 1457 | [Pseudo-Palindromic Paths in a Binary Tree](medium/1457-pseudo-palindromic-paths-in-a-binary-tree/solution.md) | Medium | Bit Manipulation, Tree, Depth-First Search, Breadth-First Search, Binary Tree | DFS carrying a parity bitmask |
| 1458 | [Max Dot Product of Two Subsequences](hard/1458-max-dot-product-of-two-subsequences/solution.md) · [▶ animation](hard/1458-max-dot-product-of-two-subsequences/animation.html) | Hard | Array, Dynamic Programming, Longest Common Subsequence | LCS-style 2D DP with rolling rows |
| 1460 | [Make Two Arrays Equal by Reversing Subarrays](easy/1460-make-two-arrays-equal-by-reversing-subarrays/solution.md) | Easy | Array, Hash Table, Sorting | Compare value counts |
| 1461 | [Check If a String Contains All Binary Codes of Size K](medium/1461-check-if-a-string-contains-all-binary-codes-of-size-k/solution.md) | Medium | Hash Table, String, Bit Manipulation, Rolling Hash, Hash Function, Directed Acyclic Graph | Rolling bitmask over fixed windows |
| 1462 | [Course Schedule IV](medium/1462-course-schedule-iv/solution.md) | Medium | Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort | Topological order with propagated reachability |
| 1463 | [Cherry Pickup II](hard/1463-cherry-pickup-ii/solution.md) · [▶ animation](hard/1463-cherry-pickup-ii/animation.html) | Hard | Array, Dynamic Programming, Matrix | Row-by-row DP over both robots' columns |
| 1464 | [Maximum Product of Two Elements in an Array](easy/1464-maximum-product-of-two-elements-in-an-array/solution.md) | Easy | Array, Sorting, Heap (Priority Queue) | One pass keeping the two largest values |
| 1465 | [Maximum Area of a Piece of Cake After Horizontal and Vertical Cuts](medium/1465-maximum-area-of-a-piece-of-cake-after-horizontal-and-vertical-cuts/solution.md) | Medium | Array, Greedy, Sorting | Sort cuts, multiply the widest gap in each direction |
| 1466 | [Reorder Routes to Make All Paths Lead to the City Zero](medium/1466-reorder-routes-to-make-all-paths-lead-to-the-city-zero/solution.md) | Medium | Depth-First Search, Breadth-First Search, Graph Theory | BFS from city 0 counting edges that point away |
| 1467 | [Probability of a Two Boxes Having The Same Number of Distinct Balls](hard/1467-probability-of-a-two-boxes-having-the-same-number-of-distinct-balls/solution.md) · [▶ animation](hard/1467-probability-of-a-two-boxes-having-the-same-number-of-distinct-balls/animation.html) | Hard | Array, Math, Dynamic Programming, Backtracking, Combinatorics, Probability and Statistics | Counting DP over colours with binomial weights |
| 1470 | [Shuffle the Array](easy/1470-shuffle-the-array/solution.md) | Easy | Array | Interleave the two halves by index |
| 1471 | [The k Strongest Values in an Array](medium/1471-the-k-strongest-values-in-an-array/solution.md) | Medium | Array, Two Pointers, Sorting | Sort, then two pointers from both ends |
| 1472 | [Design Browser History](medium/1472-design-browser-history/solution.md) | Medium | Array, Linked List, Stack, Design, Doubly-Linked List, Data Stream | Array with a cursor and a live-end index |
| 1473 | [Paint House III](hard/1473-paint-house-iii/solution.md) · [▶ animation](hard/1473-paint-house-iii/animation.html) | Hard | Array, Dynamic Programming | DP over (house, colour, neighbourhoods) with best/second-best |
| 1475 | [Final Prices With a Special Discount in a Shop](easy/1475-final-prices-with-a-special-discount-in-a-shop/solution.md) | Easy | Array, Stack, Monotonic Stack | Monotonic stack of indexes waiting for a discount |
| 1476 | [Subrectangle Queries](medium/1476-subrectangle-queries/solution.md) | Medium | Array, Design, Matrix | Update log scanned newest first |
| 1477 | [Find Two Non-overlapping Sub-arrays Each With Target Sum](medium/1477-find-two-non-overlapping-sub-arrays-each-with-target-sum/solution.md) | Medium | Array, Hash Table, Binary Search, Dynamic Programming, Sliding Window | Sliding window with best-length-so-far prefix array |
| 1478 | [Allocate Mailboxes](hard/1478-allocate-mailboxes/solution.md) · [▶ animation](hard/1478-allocate-mailboxes/animation.html) | Hard | Array, Math, Dynamic Programming, Sorting | Interval DP with median cost per group |
| 1480 | [Running Sum of 1d Array](easy/1480-running-sum-of-1d-array/solution.md) | Easy | Array, Prefix Sum | In-place prefix sum |
| 1481 | [Least Number of Unique Integers after K Removals](medium/1481-least-number-of-unique-integers-after-k-removals/solution.md) | Medium | Array, Hash Table, Greedy, Sorting, Counting | Count frequencies, remove the rarest values first |
| 1482 | [Minimum Number of Days to Make m Bouquets](medium/1482-minimum-number-of-days-to-make-m-bouquets/solution.md) | Medium | Array, Binary Search | Binary search on the answer (day) |
| 1483 | [Kth Ancestor of a Tree Node](hard/1483-kth-ancestor-of-a-tree-node/solution.md) · [▶ animation](hard/1483-kth-ancestor-of-a-tree-node/animation.html) | Hard | Binary Search, Dynamic Programming, Bit Manipulation, Tree, Depth-First Search, Breadth-First Search, Design, Binary Lifting | Binary lifting (jump pointers by powers of two) |
| 1486 | [XOR Operation in an Array](easy/1486-xor-operation-in-an-array/solution.md) | Easy | Math, Bit Manipulation | Simulate the XOR fold |
| 1487 | [Making File Names Unique](medium/1487-making-file-names-unique/solution.md) | Medium | Array, Hash Table, String | Hash map remembering the next suffix to try for each name |
| 1488 | [Avoid Flood in The City](medium/1488-avoid-flood-in-the-city/solution.md) | Medium | Array, Hash Table, Binary Search, Greedy, Heap (Priority Queue) | Greedy: earliest free dry day after the lake filled, found with union-find |
| 1489 | [Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree](hard/1489-find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/solution.md) · [▶ animation](hard/1489-find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/animation.html) | Hard | Union-Find, Graph Theory, Sorting, Minimum Spanning Tree, Strongly Connected Component, Prim's Algorithm, Kruskal's Algorithm, Borůvka's Algorithm | Kruskal rerun per edge with that edge removed, then forced |
| 1491 | [Average Salary Excluding the Minimum and Maximum Salary](easy/1491-average-salary-excluding-the-minimum-and-maximum-salary/solution.md) | Easy | Array, Sorting | One pass tracking sum, minimum and maximum |
| 1492 | [The kth Factor of n](medium/1492-the-kth-factor-of-n/solution.md) | Medium | Math, Number Theory, Prime Factorization | Divisor pairs up to sqrt(n), small ones forward then large ones backward |
| 1493 | [Longest Subarray of 1's After Deleting One Element](medium/1493-longest-subarray-of-1s-after-deleting-one-element/solution.md) | Medium | Array, Dynamic Programming, Sliding Window | Sliding window holding at most one zero |
| 1494 | [Parallel Courses II](hard/1494-parallel-courses-ii/solution.md) · [▶ animation](hard/1494-parallel-courses-ii/animation.html) | Hard | Dynamic Programming, Bit Manipulation, Graph Theory, Bitmask, Directed Acyclic Graph | Bitmask DP over finished courses, taking all ready courses or a k-subset of them |
| 1496 | [Path Crossing](easy/1496-path-crossing/solution.md) | Easy | Hash Table, String | Simulate the walk with a hash set of visited points |
| 1497 | [Check If Array Pairs Are Divisible by k](medium/1497-check-if-array-pairs-are-divisible-by-k/solution.md) | Medium | Array, Hash Table, Counting | Count remainders and match r with k - r |
| 1498 | [Number of Subsequences That Satisfy the Given Sum Condition](medium/1498-number-of-subsequences-that-satisfy-the-given-sum-condition/solution.md) | Medium | Array, Two Pointers, Binary Search, Sorting | Sort, then two pointers counting 2^(right-left) subsets per minimum |
| 1499 | [Max Value of Equation](hard/1499-max-value-of-equation/solution.md) · [▶ animation](hard/1499-max-value-of-equation/animation.html) | Hard | Array, Queue, Sliding Window, Heap (Priority Queue), Monotonic Queue | Monotonic deque of y - x over a window of width k |
| 1502 | [Can Make Arithmetic Progression From Sequence](easy/1502-can-make-arithmetic-progression-from-sequence/solution.md) | Easy | Array, Sorting | Sort, then check every gap equals the first |
| 1503 | [Last Moment Before All Ants Fall Out of a Plank](medium/1503-last-moment-before-all-ants-fall-out-of-a-plank/solution.md) | Medium | Array, Brainteaser, Simulation | Treat colliding ants as passing through each other |
| 1504 | [Count Submatrices With All Ones](medium/1504-count-submatrices-with-all-ones/solution.md) | Medium | Array, Dynamic Programming, Stack, Matrix, Monotonic Stack | Column heights per row plus a monotonic stack counting submatrices per bottom-right corner |
| 1505 | [Minimum Possible Integer After at Most K Adjacent Swaps On Digits](hard/1505-minimum-possible-integer-after-at-most-k-adjacent-swaps-on-digits/solution.md) · [▶ animation](hard/1505-minimum-possible-integer-after-at-most-k-adjacent-swaps-on-digits/animation.html) | Hard | String, Greedy, Binary Indexed Tree, Segment Tree | Greedy smallest reachable digit, with a Fenwick tree for its current distance |
| 1507 | [Reformat Date](easy/1507-reformat-date/solution.md) | Easy | String | Split into parts and map the month name to its number |
| 1508 | [Range Sum of Sorted Subarray Sums](medium/1508-range-sum-of-sorted-subarray-sums/solution.md) | Medium | Array, Two Pointers, Binary Search, Sorting, Prefix Sum | Binary search on the k-th sum with a sliding window over prefix sums |
| 1509 | [Minimum Difference Between Largest and Smallest Value in Three Moves](medium/1509-minimum-difference-between-largest-and-smallest-value-in-three-moves/solution.md) | Medium | Array, Greedy, Sorting | Sort and try the four ways to drop three extremes |
| 1510 | [Stone Game IV](hard/1510-stone-game-iv/solution.md) · [▶ animation](hard/1510-stone-game-iv/animation.html) | Hard | Math, Dynamic Programming, Minimax, Game Theory, Nim Game, Sprague–Grundy Theorem, Zero-Sum Game | Win/lose DP over pile sizes |
| 1512 | [Number of Good Pairs](easy/1512-number-of-good-pairs/solution.md) | Easy | Array, Hash Table, Math, Counting | Running count of earlier equal values |
| 1513 | [Number of Substrings With Only 1s](medium/1513-number-of-substrings-with-only-1s/solution.md) | Medium | Math, String | Count substrings ending at each position from the current run length |
| 1514 | [Path with Maximum Probability](medium/1514-path-with-maximum-probability/solution.md) | Medium | Array, Graph Theory, Heap (Priority Queue), Shortest Path, Dijkstra's Algorithm | Dijkstra with a max-heap on the product of probabilities |
| 1515 | [Best Position for a Service Centre](hard/1515-best-position-for-a-service-centre/solution.md) · [▶ animation](hard/1515-best-position-for-a-service-centre/animation.html) | Hard | Array, Math, Geometry, Randomized | Nested ternary search on a convex function |
| 1518 | [Water Bottles](easy/1518-water-bottles/solution.md) | Easy | Math, Simulation | Simulate exchanges, carrying leftover empties |
| 1519 | [Number of Nodes in the Sub-Tree With the Same Label](medium/1519-number-of-nodes-in-the-sub-tree-with-the-same-label/solution.md) | Medium | Hash Table, Tree, Depth-First Search, Breadth-First Search, Counting, DP on Trees | Iterative DFS: label counter before entering vs after leaving a node |
| 1520 | [Maximum Number of Non-Overlapping Substrings](hard/1520-maximum-number-of-non-overlapping-substrings/solution.md) · [▶ animation](hard/1520-maximum-number-of-non-overlapping-substrings/animation.html) | Hard | Hash Table, String, Greedy, Sorting | Closed intervals per letter, then greedy by earliest end |
| 1521 | [Find a Value of a Mysterious Function Closest to Target](hard/1521-find-a-value-of-a-mysterious-function-closest-to-target/solution.md) · [▶ animation](hard/1521-find-a-value-of-a-mysterious-function-closest-to-target/animation.html) | Hard | Array, Binary Search, Bit Manipulation, Segment Tree, Sparse Table | Set of distinct AND values of subarrays ending at each index |
| 1523 | [Count Odd Numbers in an Interval Range](easy/1523-count-odd-numbers-in-an-interval-range/solution.md) | Easy | Math | Prefix count of odd numbers: (high + 1) / 2 - low / 2 |
| 1524 | [Number of Sub-arrays With Odd Sum](medium/1524-number-of-sub-arrays-with-odd-sum/solution.md) | Medium | Array, Math, Dynamic Programming, Prefix Sum | Count prefix sums by parity |
| 1525 | [Number of Good Ways to Split a String](medium/1525-number-of-good-ways-to-split-a-string/solution.md) | Medium | Hash Table, String, Dynamic Programming, Bit Manipulation, Prefix Sum | Sweep the split point, tracking distinct letters on each side |
| 1526 | [Minimum Number of Increments on Subarrays to Form a Target Array](hard/1526-minimum-number-of-increments-on-subarrays-to-form-a-target-array/solution.md) · [▶ animation](hard/1526-minimum-number-of-increments-on-subarrays-to-form-a-target-array/animation.html) | Hard | Array, Dynamic Programming, Stack, Greedy, Monotonic Stack | Greedy: sum of the rises between neighbours |
| 1528 | [Shuffle String](easy/1528-shuffle-string/solution.md) | Easy | Array, String | Write each character directly into its target index |
| 1529 | [Minimum Suffix Flips](medium/1529-minimum-suffix-flips/solution.md) | Medium | String, Greedy | Count the changes between neighbours, starting from '0' |
| 1530 | [Number of Good Leaf Nodes Pairs](medium/1530-number-of-good-leaf-nodes-pairs/solution.md) | Medium | Tree, Depth-First Search, Binary Tree, DP on Trees | Post-order DFS returning leaf counts per depth |
| 1531 | [String Compression II](hard/1531-string-compression-ii/solution.md) · [▶ animation](hard/1531-string-compression-ii/animation.html) | Hard | String, Dynamic Programming | DP over (position, deletions left), choosing which run the current character starts |
| 1534 | [Count Good Triplets](easy/1534-count-good-triplets/solution.md) | Easy | Array, Enumeration | Brute-force enumeration with early pruning on the first pair |
| 1535 | [Find the Winner of an Array Game](medium/1535-find-the-winner-of-an-array-game/solution.md) | Medium | Array, Simulation | One-pass champion tracking with a win streak counter |
| 1536 | [Minimum Swaps to Arrange a Binary Grid](medium/1536-minimum-swaps-to-arrange-a-binary-grid/solution.md) | Medium | Array, Greedy, Matrix | Greedy: trailing-zero counts, bubble the nearest fitting row up |
| 1537 | [Get the Maximum Score](hard/1537-get-the-maximum-score/solution.md) · [▶ animation](hard/1537-get-the-maximum-score/animation.html) | Hard | Array, Two Pointers, Dynamic Programming, Greedy | Two pointers summing each array between common values, keeping the larger segment |
| 1539 | [Kth Missing Positive Number](easy/1539-kth-missing-positive-number/solution.md) | Easy | Array, Binary Search | Binary search on the count of missing numbers before each index |
| 1540 | [Can Convert String in K Moves](medium/1540-can-convert-string-in-k-moves/solution.md) | Medium | Hash Table, String | Count positions per shift amount; repeated shifts wait 26 moves each |
| 1541 | [Minimum Insertions to Balance a Parentheses String](medium/1541-minimum-insertions-to-balance-a-parentheses-string/solution.md) | Medium | String, Stack, Greedy, Bracket Sequences | Greedy scan counting open brackets, reading ')' in pairs |
| 1542 | [Find Longest Awesome Substring](hard/1542-find-longest-awesome-substring/solution.md) · [▶ animation](hard/1542-find-longest-awesome-substring/animation.html) | Hard | Hash Table, String, Bit Manipulation | Prefix parity bitmask with earliest-index table |
| 1544 | [Make The String Great](easy/1544-make-the-string-great/solution.md) | Easy | String, Stack | Stack that cancels a letter against its opposite case |
| 1545 | [Find Kth Bit in Nth Binary String](medium/1545-find-kth-bit-in-nth-binary-string/solution.md) | Medium | String, Recursion, Simulation | Mirror k into the left half, tracking inversions |
| 1546 | [Maximum Number of Non-Overlapping Subarrays With Sum Equals Target](medium/1546-maximum-number-of-non-overlapping-subarrays-with-sum-equals-target/solution.md) | Medium | Array, Hash Table, Greedy, Prefix Sum | Greedy earliest end with a resettable prefix-sum set |
| 1547 | [Minimum Cost to Cut a Stick](hard/1547-minimum-cost-to-cut-a-stick/solution.md) · [▶ animation](hard/1547-minimum-cost-to-cut-a-stick/animation.html) | Hard | Array, Dynamic Programming, Sorting | Interval DP over sorted cut positions |
| 1550 | [Three Consecutive Odds](easy/1550-three-consecutive-odds/solution.md) | Easy | Array | Single pass counting the current run of odd values |
| 1551 | [Minimum Operations to Make Array Equal](medium/1551-minimum-operations-to-make-array-equal/solution.md) | Medium | Math | Closed form: sum of distances to the mean |
| 1552 | [Magnetic Force Between Two Balls](medium/1552-magnetic-force-between-two-balls/solution.md) | Medium | Array, Binary Search, Sorting | Binary search on the answer with a greedy feasibility check |
| 1553 | [Minimum Number of Days to Eat N Oranges](hard/1553-minimum-number-of-days-to-eat-n-oranges/solution.md) · [▶ animation](hard/1553-minimum-number-of-days-to-eat-n-oranges/animation.html) | Hard | Dynamic Programming, Memoization | Memoized recursion on n/2 and n/3 only |
| 1556 | [Thousand Separator](easy/1556-thousand-separator/solution.md) | Easy | String | Cut the decimal string into groups of three from the right |
| 1557 | [Minimum Number of Vertices to Reach All Nodes](medium/1557-minimum-number-of-vertices-to-reach-all-nodes/solution.md) | Medium | Graph Theory, Directed Acyclic Graph | Collect the vertices with in-degree zero |
| 1558 | [Minimum Numbers of Function Calls to Make Target Array](medium/1558-minimum-numbers-of-function-calls-to-make-target-array/solution.md) | Medium | Array, Greedy, Bit Manipulation | Count set bits, plus the shared doublings of the widest number |
| 1559 | [Detect Cycles in 2D Grid](medium/1559-detect-cycles-in-2d-grid/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix | Union-find over same-letter neighbours; an edge inside one set closes a cycle |
| 1560 | [Most Visited Sector in a Circular Track](easy/1560-most-visited-sector-in-a-circular-track/solution.md) | Easy | Array, Simulation | Only the first and last sectors matter: full laps cancel out |
| 1561 | [Maximum Number of Coins You Can Get](medium/1561-maximum-number-of-coins-you-can-get/solution.md) | Medium | Array, Math, Greedy, Sorting, Game Theory | Sort; give Bob the smallest third and take every second pile of the rest |
| 1562 | [Find Latest Group of Size M](medium/1562-find-latest-group-of-size-m/solution.md) | Medium | Array, Hash Table, Binary Search, Simulation | Track group lengths at the group ends and a count of size-m groups |
| 1563 | [Stone Game V](hard/1563-stone-game-v/solution.md) · [▶ animation](hard/1563-stone-game-v/animation.html) | Hard | Array, Math, Dynamic Programming, Game Theory | Interval DP with prefix maxima and a moving balance point, O(n^2) |
| 1566 | [Detect Pattern of Length M Repeated K or More Times](easy/1566-detect-pattern-of-length-m-repeated-k-or-more-times/solution.md) | Easy | Array, Enumeration | Count a run of arr[i] == arr[i + m] reaching m * (k - 1) |
| 1567 | [Maximum Length of Subarray With Positive Product](medium/1567-maximum-length-of-subarray-with-positive-product/solution.md) | Medium | Array, Dynamic Programming, Greedy | DP on positive and negative run lengths |
| 1568 | [Minimum Number of Days to Disconnect Island](hard/1568-minimum-number-of-days-to-disconnect-island/solution.md) · [▶ animation](hard/1568-minimum-number-of-days-to-disconnect-island/animation.html) | Hard | Array, Depth-First Search, Breadth-First Search, Matrix, Strongly Connected Component, Articulation Point | Answer is at most 2; Tarjan articulation points |
| 1569 | [Number of Ways to Reorder Array to Get Same BST](hard/1569-number-of-ways-to-reorder-array-to-get-same-bst/solution.md) · [▶ animation](hard/1569-number-of-ways-to-reorder-array-to-get-same-bst/animation.html) | Hard | Array, Math, Divide and Conquer, Dynamic Programming, Tree, Union-Find, Binary Search Tree, Memoization, Combinatorics, Binary Tree, Fermat's Little Theorem | Divide and conquer with binomial interleavings |
| 1572 | [Matrix Diagonal Sum](easy/1572-matrix-diagonal-sum/solution.md) | Easy | Array, Matrix | Index arithmetic on both diagonals |
| 1573 | [Number of Ways to Split a String](medium/1573-number-of-ways-to-split-a-string/solution.md) | Medium | Math, String | Count gaps between the boundary ones |
| 1574 | [Shortest Subarray to be Removed to Make Array Sorted](medium/1574-shortest-subarray-to-be-removed-to-make-array-sorted/solution.md) | Medium | Array, Two Pointers, Binary Search, Stack, Monotonic Stack | Sorted prefix and suffix joined with two pointers |
| 1575 | [Count All Possible Routes](hard/1575-count-all-possible-routes/solution.md) · [▶ animation](hard/1575-count-all-possible-routes/animation.html) | Hard | Array, Dynamic Programming, Memoization | DP over (city, fuel left) |
| 1576 | [Replace All ?'s to Avoid Consecutive Repeating Characters](easy/1576-replace-all-s-to-avoid-consecutive-repeating-characters/solution.md) | Easy | String | Greedy left to right, picking one of 'a', 'b', 'c' unlike both neighbours |
| 1577 | [Number of Ways Where Square of Number Is Equal to Product of Two Numbers](medium/1577-number-of-ways-where-square-of-number-is-equal-to-product-of-two-numbers/solution.md) | Medium | Array, Hash Table, Math, Two Pointers | Frequency map of the other array, pair counting |
| 1578 | [Minimum Time to Make Rope Colorful](medium/1578-minimum-time-to-make-rope-colorful/solution.md) | Medium | Array, String, Dynamic Programming, Greedy | Greedy: keep the costliest balloon of each run |
| 1579 | [Remove Max Number of Edges to Keep Graph Fully Traversable](hard/1579-remove-max-number-of-edges-to-keep-graph-fully-traversable/solution.md) · [▶ animation](hard/1579-remove-max-number-of-edges-to-keep-graph-fully-traversable/animation.html) | Hard | Union-Find, Graph Theory | Two union-finds, shared edges first |
| 1582 | [Special Positions in a Binary Matrix](easy/1582-special-positions-in-a-binary-matrix/solution.md) | Easy | Array, Matrix | Precomputed row and column counts of ones |
| 1583 | [Count Unhappy Friends](medium/1583-count-unhappy-friends/solution.md) | Medium | Array, Simulation | Preference rank table, check friends preferred over the partner |
| 1584 | [Min Cost to Connect All Points](medium/1584-min-cost-to-connect-all-points/solution.md) | Medium | Array, Union-Find, Graph Theory, Minimum Spanning Tree, Prim's Algorithm, Kruskal's Algorithm, Borůvka's Algorithm | Dense Prim's MST in O(n^2) without a heap |
| 1585 | [Check If String Is Transformable With Substring Sort Operations](hard/1585-check-if-string-is-transformable-with-substring-sort-operations/solution.md) · [▶ animation](hard/1585-check-if-string-is-transformable-with-substring-sort-operations/animation.html) | Hard | String, Greedy, Sorting | Greedy with a position queue per digit |
| 1588 | [Sum of All Odd Length Subarrays](easy/1588-sum-of-all-odd-length-subarrays/solution.md) | Easy | Array, Math, Prefix Sum | Count each element's odd-length subarrays (contribution) |
| 1589 | [Maximum Sum Obtained of Any Permutation](medium/1589-maximum-sum-obtained-of-any-permutation/solution.md) | Medium | Array, Greedy, Sorting, Prefix Sum | Difference array for index frequencies, then pair sorted values with sorted frequencies |
| 1590 | [Make Sum Divisible by P](medium/1590-make-sum-divisible-by-p/solution.md) | Medium | Array, Hash Table, Prefix Sum | Prefix remainders in a hash map (latest index per remainder) |
| 1591 | [Strange Printer II](hard/1591-strange-printer-ii/solution.md) · [▶ animation](hard/1591-strange-printer-ii/animation.html) | Hard | Array, Graph Theory, Topological Sort, Matrix, Directed Acyclic Graph | Bounding boxes and topological sort |
| 1592 | [Rearrange Spaces Between Words](easy/1592-rearrange-spaces-between-words/solution.md) | Easy | String | Count spaces, divide evenly |
| 1593 | [Split a String Into the Max Number of Unique Substrings](medium/1593-split-a-string-into-the-max-number-of-unique-substrings/solution.md) | Medium | Hash Table, String, Backtracking | Backtracking with a used set and pruning |
| 1594 | [Maximum Non Negative Product in a Matrix](medium/1594-maximum-non-negative-product-in-a-matrix/solution.md) | Medium | Array, Dynamic Programming, Matrix | Grid DP tracking max and min products |
| 1595 | [Minimum Cost to Connect Two Groups of Points](hard/1595-minimum-cost-to-connect-two-groups-of-points/solution.md) · [▶ animation](hard/1595-minimum-cost-to-connect-two-groups-of-points/animation.html) | Hard | Array, Dynamic Programming, Bit Manipulation, Matrix, Bitmask, Bipartite Graph, Successive Shortest Path Algorithm, Matching (Graph), Minimum-Cost Flow, Flow Network | Bitmask DP over the smaller group |
| 1598 | [Crawler Log Folder](easy/1598-crawler-log-folder/solution.md) | Easy | Array, String, Stack | Depth counter as an implicit stack |
| 1599 | [Maximum Profit of Operating a Centennial Wheel](medium/1599-maximum-profit-of-operating-a-centennial-wheel/solution.md) | Medium | Array, Simulation | Step-by-step simulation tracking the best prefix |
| 1600 | [Throne Inheritance](medium/1600-throne-inheritance/solution.md) | Medium | Hash Table, Tree, Depth-First Search, Design | Family tree with lazy death marks, preorder DFS |
| 1601 | [Maximum Number of Achievable Transfer Requests](hard/1601-maximum-number-of-achievable-transfer-requests/solution.md) · [▶ animation](hard/1601-maximum-number-of-achievable-transfer-requests/animation.html) | Hard | Array, Backtracking, Bit Manipulation, Enumeration | Backtracking over request subsets with net-balance check and pruning |
| 1603 | [Design Parking System](easy/1603-design-parking-system/solution.md) | Easy | Design, Simulation, Counting | One free-slot counter per car type |
| 1604 | [Alert Using Same Key-Card Three or More Times in a One Hour Period](medium/1604-alert-using-same-key-card-three-or-more-times-in-a-one-hour-period/solution.md) | Medium | Array, Hash Table, String, Sorting | Group times by name, sort, compare each time with the one two places back |
| 1605 | [Find Valid Matrix Given Row and Column Sums](medium/1605-find-valid-matrix-given-row-and-column-sums/solution.md) | Medium | Array, Greedy, Matrix, Flow Network | Greedy min(row, column) fill, northwest-corner walk |
| 1606 | [Find Servers That Handled Most Number of Requests](hard/1606-find-servers-that-handled-most-number-of-requests/solution.md) · [▶ animation](hard/1606-find-servers-that-handled-most-number-of-requests/animation.html) | Hard | Array, Heap (Priority Queue), Simulation, Ordered Set | Simulation with two heaps (busy by end time, free by rotated index) |
| 1608 | [Special Array With X Elements Greater Than or Equal X](easy/1608-special-array-with-x-elements-greater-than-or-equal-x/solution.md) | Easy | Array, Binary Search, Sorting | Counting sort with values capped at n, suffix counts from n down |
| 1609 | [Even Odd Tree](medium/1609-even-odd-tree/solution.md) | Medium | Tree, Breadth-First Search, Binary Tree | Level-order BFS checking parity and strict order per level |
| 1610 | [Maximum Number of Visible Points](hard/1610-maximum-number-of-visible-points/solution.md) · [▶ animation](hard/1610-maximum-number-of-visible-points/animation.html) | Hard | Array, Math, Geometry, Sliding Window, Sorting | Polar angles sorted and doubled, sliding window of width angle |
| 1611 | [Minimum One Bit Operations to Make Integers Zero](hard/1611-minimum-one-bit-operations-to-make-integers-zero/solution.md) · [▶ animation](hard/1611-minimum-one-bit-operations-to-make-integers-zero/animation.html) | Hard | Math, Dynamic Programming, Bit Manipulation, Recursion, Memoization | Inverse Gray code (prefix XOR of right shifts) |
| 1614 | [Maximum Nesting Depth of the Parentheses](easy/1614-maximum-nesting-depth-of-the-parentheses/solution.md) | Easy | String, Stack, Bracket Sequences | Counter of open brackets in place of a stack |
| 1615 | [Maximal Network Rank](medium/1615-maximal-network-rank/solution.md) | Medium | Graph Theory | Degrees plus adjacency matrix, try every pair |
| 1616 | [Split Two Strings to Make Palindrome](medium/1616-split-two-strings-to-make-palindrome/solution.md) | Medium | Two Pointers, String | Greedy two pointers across both strings, then check the middle |
| 1617 | [Count Subtrees With Max Distance Between Cities](hard/1617-count-subtrees-with-max-distance-between-cities/solution.md) · [▶ animation](hard/1617-count-subtrees-with-max-distance-between-cities/animation.html) | Hard | Dynamic Programming, Bit Manipulation, Tree, Enumeration, Bitmask | Enumerate bitmask subsets, edge count for connectivity, Floyd-Warshall distances |
| 1619 | [Mean of Array After Removing Some Elements](easy/1619-mean-of-array-after-removing-some-elements/solution.md) | Easy | Array, Sorting | Sort, drop 5% at each end, average the rest |
| 1620 | [Coordinate With Maximum Network Quality](medium/1620-coordinate-with-maximum-network-quality/solution.md) | Medium | Array, Enumeration | Brute-force scan of every grid point |
| 1621 | [Number of Sets of K Non-Overlapping Line Segments](medium/1621-number-of-sets-of-k-non-overlapping-line-segments/solution.md) | Medium | Math, Dynamic Programming, Combinatorics, Prefix Sum | Stars and bars: binomial C(n + k - 1, 2k) |
| 1622 | [Fancy Sequence](hard/1622-fancy-sequence/solution.md) · [▶ animation](hard/1622-fancy-sequence/animation.html) | Hard | Math, Design, Segment Tree, Number Theory, Fermat's Little Theorem | Global affine map with modular inverse |
| 1624 | [Largest Substring Between Two Equal Characters](easy/1624-largest-substring-between-two-equal-characters/solution.md) | Easy | Hash Table, String | Remember the first index of each letter |
| 1625 | [Lexicographically Smallest String After Applying Operations](medium/1625-lexicographically-smallest-string-after-applying-operations/solution.md) | Medium | String, Depth-First Search, Breadth-First Search, Enumeration | BFS over every reachable string |
| 1626 | [Best Team With No Conflicts](medium/1626-best-team-with-no-conflicts/solution.md) | Medium | Array, Dynamic Programming, Sorting, Longest Increasing Subsequence | Sort by age, then max-sum non-decreasing subsequence DP |
| 1627 | [Graph Connectivity With Threshold](hard/1627-graph-connectivity-with-threshold/solution.md) · [▶ animation](hard/1627-graph-connectivity-with-threshold/animation.html) | Hard | Array, Math, Union-Find, Number Theory | Union-find over multiples (sieve style) |
| 1629 | [Slowest Key](easy/1629-slowest-key/solution.md) | Easy | Array, String | One pass tracking the longest duration |
| 1630 | [Arithmetic Subarrays](medium/1630-arithmetic-subarrays/solution.md) | Medium | Array, Hash Table, Sorting | Min, max and a set per query (no sorting) |
| 1631 | [Path With Minimum Effort](medium/1631-path-with-minimum-effort/solution.md) | Medium | Array, Binary Search, Depth-First Search, Breadth-First Search, Union-Find, Heap (Priority Queue), Matrix, Dijkstra's Algorithm | Dijkstra with max-edge path cost |
| 1632 | [Rank Transform of a Matrix](hard/1632-rank-transform-of-a-matrix/solution.md) · [▶ animation](hard/1632-rank-transform-of-a-matrix/animation.html) | Hard | Array, Union-Find, Graph Theory, Topological Sort, Sorting, Matrix | Sort by value, union-find rows and columns per value |
| 1636 | [Sort Array by Increasing Frequency](easy/1636-sort-array-by-increasing-frequency/solution.md) | Easy | Array, Hash Table, Sorting | Count frequencies, sort with a two-key comparator |
| 1637 | [Widest Vertical Area Between Two Points Containing No Points](easy/1637-widest-vertical-area-between-two-points-containing-no-points/solution.md) | Easy | Array, Sorting | Sort x-coordinates, largest adjacent gap |
| 1638 | [Count Substrings That Differ by One Character](medium/1638-count-substrings-that-differ-by-one-character/solution.md) | Medium | Hash Table, String, Dynamic Programming, Enumeration | Fix the mismatch, multiply left and right match runs |
| 1639 | [Number of Ways to Form a Target String Given a Dictionary](hard/1639-number-of-ways-to-form-a-target-string-given-a-dictionary/solution.md) · [▶ animation](hard/1639-number-of-ways-to-form-a-target-string-given-a-dictionary/animation.html) | Hard | Array, String, Dynamic Programming | Column letter counts + 1D knapsack-style DP |
| 1640 | [Check Array Formation Through Concatenation](easy/1640-check-array-formation-through-concatenation/solution.md) | Easy | Array, Hash Table | Hash map from first value to piece |
| 1641 | [Count Sorted Vowel Strings](medium/1641-count-sorted-vowel-strings/solution.md) | Medium | Math, Dynamic Programming, Combinatorics | Stars and bars: C(n + 4, 4) |
| 1642 | [Furthest Building You Can Reach](medium/1642-furthest-building-you-can-reach/solution.md) | Medium | Array, Greedy, Heap (Priority Queue) | Greedy: ladders on the largest climbs via a min-heap |
| 1643 | [Kth Smallest Instructions](hard/1643-kth-smallest-instructions/solution.md) · [▶ animation](hard/1643-kth-smallest-instructions/animation.html) | Hard | Array, Math, Dynamic Programming, Combinatorics | Build the answer letter by letter, counting paths with binomials |
| 1646 | [Get Maximum in Generated Array](easy/1646-get-maximum-in-generated-array/solution.md) | Easy | Array, Simulation | Simulate the recurrence and track the maximum |
| 1647 | [Minimum Deletions to Make Character Frequencies Unique](medium/1647-minimum-deletions-to-make-character-frequencies-unique/solution.md) | Medium | Hash Table, String, Greedy, Sorting | Greedy over sorted frequencies with a shrinking cap |
| 1648 | [Sell Diminishing-Valued Colored Balls](medium/1648-sell-diminishing-valued-colored-balls/solution.md) | Medium | Array, Math, Binary Search, Greedy, Sorting, Heap (Priority Queue) | Binary search the price threshold, then sum arithmetic series |
| 1649 | [Create Sorted Array through Instructions](hard/1649-create-sorted-array-through-instructions/solution.md) · [▶ animation](hard/1649-create-sorted-array-through-instructions/animation.html) | Hard | Array, Binary Search, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Ordered Set | Fenwick tree counting smaller and larger values |
| 1652 | [Defuse the Bomb](easy/1652-defuse-the-bomb/solution.md) | Easy | Array, Sliding Window | Circular sliding window sum |
| 1653 | [Minimum Deletions to Make String Balanced](medium/1653-minimum-deletions-to-make-string-balanced/solution.md) | Medium | String, Dynamic Programming, Stack | One-pass DP: delete this 'a' or all earlier 'b's |
| 1654 | [Minimum Jumps to Reach Home](medium/1654-minimum-jumps-to-reach-home/solution.md) | Medium | Array, Hash Table, Breadth-First Search | BFS over (position, last move was backward) with a bounded range |
| 1655 | [Distribute Repeating Integers](hard/1655-distribute-repeating-integers/solution.md) · [▶ animation](hard/1655-distribute-repeating-integers/animation.html) | Hard | Array, Hash Table, Dynamic Programming, Backtracking, Bit Manipulation, Counting, Bitmask | Bitmask DP over customers with submask enumeration |
| 1656 | [Design an Ordered Stream](easy/1656-design-an-ordered-stream/solution.md) | Easy | Array, Hash Table, Design, Data Stream | Array of slots with a moving pointer |
| 1657 | [Determine if Two Strings Are Close](medium/1657-determine-if-two-strings-are-close/solution.md) | Medium | Hash Table, String, Sorting, Counting | Compare letter sets and sorted frequency lists |
| 1658 | [Minimum Operations to Reduce X to Zero](medium/1658-minimum-operations-to-reduce-x-to-zero/solution.md) | Medium | Array, Hash Table, Binary Search, Sliding Window, Prefix Sum | Longest middle window with sum total - x |
| 1659 | [Maximize Grid Happiness](hard/1659-maximize-grid-happiness/solution.md) · [▶ animation](hard/1659-maximize-grid-happiness/animation.html) | Hard | Dynamic Programming, Bit Manipulation, Memoization, Bitmask | Cell-by-cell DP with a base-3 profile of the last n cells |
| 1662 | [Check If Two String Arrays are Equivalent](easy/1662-check-if-two-string-arrays-are-equivalent/solution.md) | Easy | Array, String | Two pointers over the concatenations |
| 1663 | [Smallest String With A Given Numeric Value](medium/1663-smallest-string-with-a-given-numeric-value/solution.md) | Medium | String, Greedy | Greedy: start with all 'a', pour the rest into the right end |
| 1664 | [Ways to Make a Fair Array](medium/1664-ways-to-make-a-fair-array/solution.md) | Medium | Array, Prefix Sum | Prefix sums by index parity; suffix parity flips |
| 1665 | [Minimum Initial Energy to Finish Tasks](hard/1665-minimum-initial-energy-to-finish-tasks/solution.md) · [▶ animation](hard/1665-minimum-initial-energy-to-finish-tasks/animation.html) | Hard | Array, Greedy, Sorting | Greedy: sort by slack (minimum - actual), exchange argument |
| 1668 | [Maximum Repeating Substring](easy/1668-maximum-repeating-substring/solution.md) | Easy | String, Dynamic Programming, String Matching | Grow the repetition while it is still a substring |
| 1669 | [Merge In Between Linked Lists](medium/1669-merge-in-between-linked-lists/solution.md) | Medium | Linked List | Find the nodes around the cut and splice the second list in |
| 1670 | [Design Front Middle Back Queue](medium/1670-design-front-middle-back-queue/solution.md) | Medium | Array, Linked List, Design, Queue, Doubly-Linked List, Data Stream | Two balanced deques split at the middle |
| 1671 | [Minimum Number of Removals to Make Mountain Array](hard/1671-minimum-number-of-removals-to-make-mountain-array/solution.md) · [▶ animation](hard/1671-minimum-number-of-removals-to-make-mountain-array/animation.html) | Hard | Array, Binary Search, Dynamic Programming, Greedy | LIS from both sides with binary search, best peak |
| 1672 | [Richest Customer Wealth](easy/1672-richest-customer-wealth/solution.md) | Easy | Array, Matrix | Row sums, keep the maximum |
| 1673 | [Find the Most Competitive Subsequence](medium/1673-find-the-most-competitive-subsequence/solution.md) | Medium | Array, Stack, Greedy, Monotonic Stack | Monotonic increasing stack with a length budget |
| 1674 | [Minimum Moves to Make Array Complementary](medium/1674-minimum-moves-to-make-array-complementary/solution.md) | Medium | Array, Hash Table, Prefix Sum | Difference array over every possible target sum |
| 1675 | [Minimize Deviation in Array](hard/1675-minimize-deviation-in-array/solution.md) · [▶ animation](hard/1675-minimize-deviation-in-array/animation.html) | Hard | Array, Greedy, Heap (Priority Queue), Ordered Set | Double the odds, then keep halving the maximum with a max-heap |
| 1678 | [Goal Parser Interpretation](easy/1678-goal-parser-interpretation/solution.md) | Easy | String | Single left-to-right scan over the tokens |
| 1679 | [Max Number of K-Sum Pairs](medium/1679-max-number-of-k-sum-pairs/solution.md) | Medium | Array, Hash Table, Two Pointers, Sorting | Hash map of unmatched values (complement counting) |
| 1680 | [Concatenation of Consecutive Binary Numbers](medium/1680-concatenation-of-consecutive-binary-numbers/solution.md) | Medium | Math, Bit Manipulation, Simulation | Shift-and-add with modulo, bit length grows at powers of two |
| 1681 | [Minimum Incompatibility](hard/1681-minimum-incompatibility/solution.md) · [▶ animation](hard/1681-minimum-incompatibility/animation.html) | Hard | Array, Hash Table, Dynamic Programming, Bit Manipulation, Bitmask | Bitmask DP over groups with precomputed valid subsets |
| 1684 | [Count the Number of Consistent Strings](easy/1684-count-the-number-of-consistent-strings/solution.md) | Easy | Array, Hash Table, String, Bit Manipulation, Counting | Bitmask of allowed letters |
| 1685 | [Sum of Absolute Differences in a Sorted Array](medium/1685-sum-of-absolute-differences-in-a-sorted-array/solution.md) | Medium | Array, Math, Prefix Sum | Prefix sums on a sorted array |
| 1686 | [Stone Game VI](medium/1686-stone-game-vi/solution.md) | Medium | Array, Math, Greedy, Minimax, Sorting, Heap (Priority Queue), Game Theory, Zero-Sum Game | Greedy by combined value a + b |
| 1687 | [Delivering Boxes from Storage to Ports](hard/1687-delivering-boxes-from-storage-to-ports/solution.md) · [▶ animation](hard/1687-delivering-boxes-from-storage-to-ports/animation.html) | Hard | Array, Dynamic Programming, Segment Tree, Queue, Heap (Priority Queue), Prefix Sum, Monotonic Queue | DP with a monotonic deque over a sliding window |
| 1688 | [Count of Matches in Tournament](easy/1688-count-of-matches-in-tournament/solution.md) | Easy | Math, Simulation | Math: every match eliminates one team |
| 1689 | [Partitioning Into Minimum Number Of Deci-Binary Numbers](medium/1689-partitioning-into-minimum-number-of-deci-binary-numbers/solution.md) | Medium | String, Greedy | Greedy: the answer is the largest digit |
| 1690 | [Stone Game VII](medium/1690-stone-game-vii/solution.md) | Medium | Array, Math, Dynamic Programming, Minimax, Game Theory, Zero-Sum Game | Interval DP on the score difference with prefix sums |
| 1691 | [Maximum Height by Stacking Cuboids](hard/1691-maximum-height-by-stacking-cuboids/solution.md) · [▶ animation](hard/1691-maximum-height-by-stacking-cuboids/animation.html) | Hard | Array, Dynamic Programming, Sorting | Sort each cuboid and the list, then LIS-style DP |
| 1694 | [Reformat Phone Number](easy/1694-reformat-phone-number/solution.md) | Easy | String | Split into blocks of 3, handle the last 4 digits as 2+2 |
| 1695 | [Maximum Erasure Value](medium/1695-maximum-erasure-value/solution.md) | Medium | Array, Hash Table, Sliding Window | Sliding window with a hash set and running sum |
| 1696 | [Jump Game VI](medium/1696-jump-game-vi/solution.md) | Medium | Array, Dynamic Programming, Queue, Heap (Priority Queue), Monotonic Queue | DP with a monotonic deque over the last k states |
| 1697 | [Checking Existence of Edge Length Limited Paths](hard/1697-checking-existence-of-edge-length-limited-paths/solution.md) · [▶ animation](hard/1697-checking-existence-of-edge-length-limited-paths/animation.html) | Hard | Array, Two Pointers, Union-Find, Graph Theory, Sorting | Offline queries sorted by limit with union-find |
| 1700 | [Number of Students Unable to Eat Lunch](easy/1700-number-of-students-unable-to-eat-lunch/solution.md) | Easy | Array, Stack, Queue, Simulation | Count preferences; stop at the first sandwich nobody wants |
| 1701 | [Average Waiting Time](medium/1701-average-waiting-time/solution.md) | Medium | Array, Simulation | Simulate the chef's clock in one pass |
| 1702 | [Maximum Binary String After Change](medium/1702-maximum-binary-string-after-change/solution.md) | Medium | String, Greedy | Greedy: gather all zeros, keep exactly one |
| 1703 | [Minimum Adjacent Swaps for K Consecutive Ones](hard/1703-minimum-adjacent-swaps-for-k-consecutive-ones/solution.md) · [▶ animation](hard/1703-minimum-adjacent-swaps-for-k-consecutive-ones/animation.html) | Hard | Array, Greedy, Sliding Window, Prefix Sum | Shift positions by index, then sliding window to the median with prefix sums |
| 1704 | [Determine if String Halves Are Alike](easy/1704-determine-if-string-halves-are-alike/solution.md) | Easy | String, Counting | Count vowels with a single +1/-1 balance |
| 1705 | [Maximum Number of Eaten Apples](medium/1705-maximum-number-of-eaten-apples/solution.md) | Medium | Array, Greedy, Heap (Priority Queue) | Greedy: min-heap by rot day, eat the apple that rots first |
| 1706 | [Where Will the Ball Fall](medium/1706-where-will-the-ball-fall/solution.md) | Medium | Array, Matrix, Simulation | Simulate each ball row by row, checking the neighbour board |
| 1707 | [Maximum XOR With an Element From Array](hard/1707-maximum-xor-with-an-element-from-array/solution.md) · [▶ animation](hard/1707-maximum-xor-with-an-element-from-array/animation.html) | Hard | Array, Bit Manipulation, Trie | Offline queries sorted by limit + binary trie, greedy from the top bit |
| 1710 | [Maximum Units on a Truck](easy/1710-maximum-units-on-a-truck/solution.md) | Easy | Array, Greedy, Sorting | Greedy: sort by units per box, fill from the top |
| 1711 | [Count Good Meals](medium/1711-count-good-meals/solution.md) | Medium | Array, Hash Table | Hash map complement lookup over the 22 possible powers of two |
| 1712 | [Ways to Split Array Into Three Subarrays](medium/1712-ways-to-split-array-into-three-subarrays/solution.md) | Medium | Array, Two Pointers, Binary Search, Prefix Sum | Prefix sums with two monotonic pointers bounding the second cut |
| 1713 | [Minimum Operations to Make a Subsequence](hard/1713-minimum-operations-to-make-a-subsequence/solution.md) · [▶ animation](hard/1713-minimum-operations-to-make-a-subsequence/animation.html) | Hard | Array, Hash Table, Binary Search, Greedy, Longest Increasing Subsequence | Map to target indices, then LIS with binary search |
| 1716 | [Calculate Money in Leetcode Bank](easy/1716-calculate-money-in-leetcode-bank/solution.md) | Easy | Math | Closed-form sum of arithmetic series over full weeks and the remainder |
| 1717 | [Maximum Score From Removing Substrings](medium/1717-maximum-score-from-removing-substrings/solution.md) | Medium | String, Stack, Greedy | Greedy: remove the higher-scoring pair first, counting like a stack |
| 1718 | [Construct the Lexicographically Largest Valid Sequence](medium/1718-construct-the-lexicographically-largest-valid-sequence/solution.md) | Medium | Array, Backtracking | Backtracking left to right, trying the largest number first |
| 1719 | [Number Of Ways To Reconstruct A Tree](hard/1719-number-of-ways-to-reconstruct-a-tree/solution.md) · [▶ animation](hard/1719-number-of-ways-to-reconstruct-a-tree/animation.html) | Hard | Array, Hash Table, Tree, Graph Theory, Simulation | Degree ordering: each node's parent is its related node of smallest degree at least its own |
| 1720 | [Decode XORed Array](easy/1720-decode-xored-array/solution.md) | Easy | Array, Bit Manipulation | XOR is its own inverse: rebuild each element from the previous one |
| 1721 | [Swapping Nodes in a Linked List](medium/1721-swapping-nodes-in-a-linked-list/solution.md) | Medium | Linked List, Two Pointers | Two pointers k apart to find the k-th node from the end, then swap values |
| 1722 | [Minimize Hamming Distance After Swap Operations](medium/1722-minimize-hamming-distance-after-swap-operations/solution.md) | Medium | Array, Depth-First Search, Union-Find | Union-Find components, then match value counts inside each component |
| 1723 | [Find Minimum Time to Finish All Jobs](hard/1723-find-minimum-time-to-finish-all-jobs/solution.md) · [▶ animation](hard/1723-find-minimum-time-to-finish-all-jobs/animation.html) | Hard | Array, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask | Binary search on the answer with a pruned backtracking feasibility check |
| 1725 | [Number Of Rectangles That Can Form The Largest Square](easy/1725-number-of-rectangles-that-can-form-the-largest-square/solution.md) | Easy | Array | One pass tracking the maximum and its count |
| 1726 | [Tuple with Same Product](medium/1726-tuple-with-same-product/solution.md) | Medium | Array, Hash Table, Counting | Count pair products in a hash map, 8 tuples per matching pair of pairs |
| 1727 | [Largest Submatrix With Rearrangements](medium/1727-largest-submatrix-with-rearrangements/solution.md) | Medium | Array, Greedy, Sorting, Matrix | Column heights per row, sorted descending |
| 1728 | [Cat and Mouse II](hard/1728-cat-and-mouse-ii/solution.md) · [▶ animation](hard/1728-cat-and-mouse-ii/animation.html) | Hard | Array, Math, Dynamic Programming, Graph Theory, Topological Sort, Memoization, Minimax, Matrix, Game Theory, Zero-Sum Game | Retrograde BFS over game states (topological-sort minimax) |
| 1732 | [Find the Highest Altitude](easy/1732-find-the-highest-altitude/solution.md) | Easy | Array, Prefix Sum | Running prefix sum with a maximum |
| 1733 | [Minimum Number of People to Teach](medium/1733-minimum-number-of-people-to-teach/solution.md) | Medium | Array, Hash Table, Greedy | Collect users in broken friendships, teach their most common language |
| 1734 | [Decode XORed Permutation](medium/1734-decode-xored-permutation/solution.md) | Medium | Array, Bit Manipulation | XOR of 1..n against XOR of odd-indexed encoded values gives the first element |
| 1735 | [Count Ways to Make Array With Product](hard/1735-count-ways-to-make-array-with-product/solution.md) · [▶ animation](hard/1735-count-ways-to-make-array-with-product/animation.html) | Hard | Array, Math, Dynamic Programming, Combinatorics, Number Theory, Prime Factorization, Fermat's Little Theorem | Prime factorization and stars and bars per prime |
| 1736 | [Latest Time by Replacing Hidden Digits](easy/1736-latest-time-by-replacing-hidden-digits/solution.md) | Easy | String, Greedy | Greedy digit by digit, largest digit that keeps a valid time |
| 1737 | [Change Minimum Characters to Satisfy One of Three Conditions](medium/1737-change-minimum-characters-to-satisfy-one-of-three-conditions/solution.md) | Medium | Hash Table, String, Counting, Prefix Sum | Letter counts with prefix sums over every split letter |
| 1738 | [Find Kth Largest XOR Coordinate Value](medium/1738-find-kth-largest-xor-coordinate-value/solution.md) | Medium | Array, Divide and Conquer, Bit Manipulation, Sorting, Heap (Priority Queue), Matrix, Prefix Sum, Quickselect | 2D prefix XOR, then sort the values |
| 1739 | [Building Boxes](hard/1739-building-boxes/solution.md) · [▶ animation](hard/1739-building-boxes/animation.html) | Hard | Math, Binary Search, Greedy | Greedy staircase pyramid in a corner |
| 1742 | [Maximum Number of Balls in a Box](easy/1742-maximum-number-of-balls-in-a-box/solution.md) | Easy | Hash Table, Math, Counting | Count by digit sum |
| 1743 | [Restore the Array From Adjacent Pairs](medium/1743-restore-the-array-from-adjacent-pairs/solution.md) | Medium | Array, Hash Table, Depth-First Search | Adjacency map, walk from an end |
| 1744 | [Can You Eat Your Favorite Candy on Your Favorite Day?](medium/1744-can-you-eat-your-favorite-candy-on-your-favorite-day/solution.md) | Medium | Array, Prefix Sum | Prefix sums and interval overlap |
| 1745 | [Palindrome Partitioning IV](hard/1745-palindrome-partitioning-iv/solution.md) · [▶ animation](hard/1745-palindrome-partitioning-iv/animation.html) | Hard | String, Dynamic Programming | Palindrome DP table, then try both cut points |
| 1748 | [Sum of Unique Elements](easy/1748-sum-of-unique-elements/solution.md) | Easy | Array, Hash Table, Counting | Frequency count |
| 1749 | [Maximum Absolute Sum of Any Subarray](medium/1749-maximum-absolute-sum-of-any-subarray/solution.md) | Medium | Array, Dynamic Programming | Prefix sums: largest prefix minus smallest prefix |
| 1750 | [Minimum Length of String After Deleting Similar Ends](medium/1750-minimum-length-of-string-after-deleting-similar-ends/solution.md) | Medium | Two Pointers, String | Two pointers trimming equal runs from both ends |
| 1751 | [Maximum Number of Events That Can Be Attended II](hard/1751-maximum-number-of-events-that-can-be-attended-ii/solution.md) · [▶ animation](hard/1751-maximum-number-of-events-that-can-be-attended-ii/animation.html) | Hard | Array, Binary Search, Dynamic Programming, Sorting | Sort by start, DP over (event, count) with binary search for the next event |
| 1752 | [Check if Array Is Sorted and Rotated](easy/1752-check-if-array-is-sorted-and-rotated/solution.md) | Easy | Array | Count descents around the circle |
| 1753 | [Maximum Score From Removing Stones](medium/1753-maximum-score-from-removing-stones/solution.md) | Medium | Math, Greedy, Heap (Priority Queue) | Greedy math: largest pile versus the other two |
| 1754 | [Largest Merge Of Two Strings](medium/1754-largest-merge-of-two-strings/solution.md) | Medium | Two Pointers, String, Greedy | Greedy: take from the lexicographically larger remaining suffix |
| 1755 | [Closest Subsequence Sum](hard/1755-closest-subsequence-sum/solution.md) · [▶ animation](hard/1755-closest-subsequence-sum/animation.html) | Hard | Array, Two Pointers, Dynamic Programming, Bit Manipulation, Meet in the Middle, Sorting, Bitmask | Meet in the middle: subset sums of two halves plus binary search |
| 1758 | [Minimum Changes To Make Alternating Binary String](easy/1758-minimum-changes-to-make-alternating-binary-string/solution.md) | Easy | String | Count mismatches against one alternating pattern |
| 1759 | [Count Number of Homogenous Substrings](medium/1759-count-number-of-homogenous-substrings/solution.md) | Medium | Math, String | Run lengths: add the current run length at each character |
| 1760 | [Minimum Limit of Balls in a Bag](medium/1760-minimum-limit-of-balls-in-a-bag/solution.md) | Medium | Array, Binary Search | Binary search on the answer (bag size) |
| 1761 | [Minimum Degree of a Connected Trio in a Graph](hard/1761-minimum-degree-of-a-connected-trio-in-a-graph/solution.md) · [▶ animation](hard/1761-minimum-degree-of-a-connected-trio-in-a-graph/animation.html) | Hard | Graph Theory, Enumeration | Degree counts plus a common-neighbour check per edge |
| 1763 | [Longest Nice Substring](easy/1763-longest-nice-substring/solution.md) | Easy | Hash Table, String, Divide and Conquer, Bit Manipulation, Sliding Window | Divide and conquer on characters missing their other case |
| 1764 | [Form Array by Concatenating Subarrays of Another Array](medium/1764-form-array-by-concatenating-subarrays-of-another-array/solution.md) | Medium | Array, Two Pointers, Greedy, String Matching, Knuth–Morris–Pratt Algorithm | Greedy earliest match of each group in order |
| 1765 | [Map of Highest Peak](medium/1765-map-of-highest-peak/solution.md) | Medium | Array, Breadth-First Search, Matrix | Multi-source BFS from all water cells |
| 1766 | [Tree of Coprimes](hard/1766-tree-of-coprimes/solution.md) · [▶ animation](hard/1766-tree-of-coprimes/animation.html) | Hard | Array, Math, Tree, Depth-First Search, Number Theory | DFS with a per-value stack of (node, depth) over values 1..50 |
| 1768 | [Merge Strings Alternately](easy/1768-merge-strings-alternately/solution.md) | Easy | Two Pointers, String | Two pointers taking one character from each string in turn |
| 1769 | [Minimum Number of Operations to Move All Balls to Each Box](medium/1769-minimum-number-of-operations-to-move-all-balls-to-each-box/solution.md) | Medium | Array, String, Prefix Sum | Two sweeps carrying ball count and running cost |
| 1770 | [Maximum Score from Performing Multiplication Operations](hard/1770-maximum-score-from-performing-multiplication-operations/solution.md) · [▶ animation](hard/1770-maximum-score-from-performing-multiplication-operations/animation.html) | Hard | Array, Dynamic Programming | Bottom-up DP on (operation, taken from left) |
| 1771 | [Maximize Palindrome Length From Subsequences](hard/1771-maximize-palindrome-length-from-subsequences/solution.md) · [▶ animation](hard/1771-maximize-palindrome-length-from-subsequences/animation.html) | Hard | String, Dynamic Programming | Longest palindromic subsequence DP on word1 + word2 with a crossing check |
| 1773 | [Count Items Matching a Rule](easy/1773-count-items-matching-a-rule/solution.md) | Easy | Array, String | Map the rule key to a column index and count |
| 1774 | [Closest Dessert Cost](medium/1774-closest-dessert-cost/solution.md) | Medium | Array, Dynamic Programming, Backtracking, Knapsack Problem, Mixed Knapsack | Backtracking over 0/1/2 of each topping with pruning |
| 1775 | [Equal Sum Arrays With Minimum Number of Operations](medium/1775-equal-sum-arrays-with-minimum-number-of-operations/solution.md) | Medium | Array, Hash Table, Greedy, Counting | Greedy on counted gains, largest first |
| 1776 | [Car Fleet II](hard/1776-car-fleet-ii/solution.md) · [▶ animation](hard/1776-car-fleet-ii/animation.html) | Hard | Array, Math, Stack, Heap (Priority Queue), Monotonic Stack | Monotonic stack from the front car backwards |
| 1779 | [Find Nearest Point That Has the Same X or Y Coordinate](easy/1779-find-nearest-point-that-has-the-same-x-or-y-coordinate/solution.md) | Easy | Array | Linear scan keeping the best index |
| 1780 | [Check if Number is a Sum of Powers of Three](medium/1780-check-if-number-is-a-sum-of-powers-of-three/solution.md) | Medium | Math | Base-3 digits must be 0 or 1 |
| 1781 | [Sum of Beauty of All Substrings](medium/1781-sum-of-beauty-of-all-substrings/solution.md) | Medium | Hash Table, String, Counting | Extend each start, keep 26 running counts |
| 1782 | [Count Pairs Of Nodes](hard/1782-count-pairs-of-nodes/solution.md) · [▶ animation](hard/1782-count-pairs-of-nodes/animation.html) | Hard | Array, Hash Table, Two Pointers, Binary Search, Graph Theory, Sorting, Counting | Two pointers on sorted degrees, then correct connected pairs |
| 1784 | [Check if Binary String Has at Most One Segment of Ones](easy/1784-check-if-binary-string-has-at-most-one-segment-of-ones/solution.md) | Easy | String | Look for the pattern "01" |
| 1785 | [Minimum Elements to Add to Form a Given Sum](medium/1785-minimum-elements-to-add-to-form-a-given-sum/solution.md) | Medium | Array, Greedy | Ceiling division of the gap by the limit |
| 1786 | [Number of Restricted Paths From First to Last Node](medium/1786-number-of-restricted-paths-from-first-to-last-node/solution.md) | Medium | Dynamic Programming, Graph Theory, Topological Sort, Heap (Priority Queue), Shortest Path, Dijkstra's Algorithm | Dijkstra from the last node, then DP in order of distance |
| 1787 | [Make the XOR of All Segments Equal to Zero](hard/1787-make-the-xor-of-all-segments-equal-to-zero/solution.md) · [▶ animation](hard/1787-make-the-xor-of-all-segments-equal-to-zero/animation.html) | Hard | Array, Hash Table, Dynamic Programming, Bit Manipulation, Counting | DP over XOR values per residue group |
| 1790 | [Check if One String Swap Can Make Strings Equal](easy/1790-check-if-one-string-swap-can-make-strings-equal/solution.md) | Easy | Hash Table, String, Counting | Collect mismatched positions |
| 1791 | [Find Center of Star Graph](easy/1791-find-center-of-star-graph/solution.md) | Easy | Graph Theory | Common endpoint of two edges |
| 1792 | [Maximum Average Pass Ratio](medium/1792-maximum-average-pass-ratio/solution.md) | Medium | Array, Greedy, Heap (Priority Queue) | Greedy with a max-heap on marginal gain |
| 1793 | [Maximum Score of a Good Subarray](hard/1793-maximum-score-of-a-good-subarray/solution.md) · [▶ animation](hard/1793-maximum-score-of-a-good-subarray/animation.html) | Hard | Array, Two Pointers, Binary Search, Stack, Monotonic Stack, Cartesian Tree | Greedy two pointers expanding from k |
| 1796 | [Second Largest Digit in a String](easy/1796-second-largest-digit-in-a-string/solution.md) | Easy | Hash Table, String | Track the top two distinct values |
| 1797 | [Design Authentication Manager](medium/1797-design-authentication-manager/solution.md) | Medium | Hash Table, Linked List, Design, Doubly-Linked List | Hash map in expiry order with lazy eviction |
| 1798 | [Maximum Number of Consecutive Values You Can Make](medium/1798-maximum-number-of-consecutive-values-you-can-make/solution.md) | Medium | Array, Greedy, Sorting | Sort and grow the reachable prefix |
| 1799 | [Maximize Score After N Operations](hard/1799-maximize-score-after-n-operations/solution.md) · [▶ animation](hard/1799-maximize-score-after-n-operations/animation.html) | Hard | Array, Math, Dynamic Programming, Backtracking, Bit Manipulation, Number Theory, Bitmask | Bitmask DP over used elements |
| 1800 | [Maximum Ascending Subarray Sum](easy/1800-maximum-ascending-subarray-sum/solution.md) | Easy | Array | One pass, reset the running sum on a non-increase |
| 1801 | [Number of Orders in the Backlog](medium/1801-number-of-orders-in-the-backlog/solution.md) | Medium | Array, Heap (Priority Queue), Simulation | Order book with a max-heap of buys and a min-heap of sells |
| 1802 | [Maximum Value at a Given Index in a Bounded Array](medium/1802-maximum-value-at-a-given-index-in-a-bounded-array/solution.md) | Medium | Math, Binary Search, Greedy | Binary search on the answer with arithmetic-series sums |
| 1803 | [Count Pairs With XOR in a Range](hard/1803-count-pairs-with-xor-in-a-range/solution.md) · [▶ animation](hard/1803-count-pairs-with-xor-in-a-range/animation.html) | Hard | Array, Bit Manipulation, Trie | Binary trie counting pairs with XOR below a limit |
| 1805 | [Number of Different Integers in a String](easy/1805-number-of-different-integers-in-a-string/solution.md) | Easy | Hash Table, String | Split on letters, strip leading zeros, hash set |
| 1806 | [Minimum Number of Operations to Reinitialize a Permutation](medium/1806-minimum-number-of-operations-to-reinitialize-a-permutation/solution.md) | Medium | Array, Math, Simulation | Track one index through the inverse permutation |
| 1807 | [Evaluate the Bracket Pairs of a String](medium/1807-evaluate-the-bracket-pairs-of-a-string/solution.md) | Medium | Array, Hash Table, String | Single scan with a hash map for bracket keys |
| 1808 | [Maximize Number of Nice Divisors](hard/1808-maximize-number-of-nice-divisors/solution.md) · [▶ animation](hard/1808-maximize-number-of-nice-divisors/animation.html) | Hard | Math, Recursion, Number Theory | Integer break into threes with fast modular power |
| 1812 | [Determine Color of a Chessboard Square](easy/1812-determine-color-of-a-chessboard-square/solution.md) | Easy | Math, String | Parity of file plus rank |
| 1813 | [Sentence Similarity III](medium/1813-sentence-similarity-iii/solution.md) | Medium | Array, Two Pointers, String | Common prefix and suffix of word lists |
| 1814 | [Count Nice Pairs in an Array](medium/1814-count-nice-pairs-in-an-array/solution.md) | Medium | Array, Hash Table, Math, Counting | Hash map counting of x - rev(x) |
| 1815 | [Maximum Number of Groups Getting Fresh Donuts](hard/1815-maximum-number-of-groups-getting-fresh-donuts/solution.md) · [▶ animation](hard/1815-maximum-number-of-groups-getting-fresh-donuts/animation.html) | Hard | Array, Dynamic Programming, Bit Manipulation, Memoization, Bitmask | Remainder counts, greedy pairing, memoized search |
| 1816 | [Truncate Sentence](easy/1816-truncate-sentence/solution.md) | Easy | Array, String | Count spaces until the k-th one |
| 1817 | [Finding the Users Active Minutes](medium/1817-finding-the-users-active-minutes/solution.md) | Medium | Array, Hash Table | Hash map of sets, then count by set size |
| 1818 | [Minimum Absolute Sum Difference](medium/1818-minimum-absolute-sum-difference/solution.md) | Medium | Array, Binary Search, Sorting, Ordered Set | Sorted copy and binary search for the best single replacement |
| 1819 | [Number of Different Subsequences GCDs](hard/1819-number-of-different-subsequences-gcds/solution.md) · [▶ animation](hard/1819-number-of-different-subsequences-gcds/animation.html) | Hard | Array, Math, Counting, Number Theory, Euclidean Algorithm, Greatest Common Divisor | Enumerate each candidate gcd over its multiples (harmonic sum) |
| 1822 | [Sign of the Product of an Array](easy/1822-sign-of-the-product-of-an-array/solution.md) | Easy | Array, Math | Track the sign only, never the product |
| 1823 | [Find the Winner of the Circular Game](medium/1823-find-the-winner-of-the-circular-game/solution.md) | Medium | Array, Math, Recursion, Queue, Simulation | Josephus recurrence, iterative |
| 1824 | [Minimum Sideway Jumps](medium/1824-minimum-sideway-jumps/solution.md) | Medium | Array, Dynamic Programming, Greedy | Rolling DP over three lanes |
| 1825 | [Finding MK Average](hard/1825-finding-mk-average/solution.md) · [▶ animation](hard/1825-finding-mk-average/animation.html) | Hard | Design, Queue, Heap (Priority Queue), Data Stream, Ordered Set, Treap | Sliding window with Fenwick trees of counts and sums over values |
| 1827 | [Minimum Operations to Make the Array Increasing](easy/1827-minimum-operations-to-make-the-array-increasing/solution.md) | Easy | Array, Greedy | Greedy: raise each element to just above its predecessor |
| 1828 | [Queries on Number of Points Inside a Circle](medium/1828-queries-on-number-of-points-inside-a-circle/solution.md) | Medium | Array, Math, Geometry | Squared-distance check per query |
| 1829 | [Maximum XOR for Each Query](medium/1829-maximum-xor-for-each-query/solution.md) | Medium | Array, Bit Manipulation, Prefix Sum | Running XOR with a bit mask |
| 1830 | [Minimum Number of Operations to Make String Sorted](hard/1830-minimum-number-of-operations-to-make-string-sorted/solution.md) · [▶ animation](hard/1830-minimum-number-of-operations-to-make-string-sorted/animation.html) | Hard | Hash Table, Math, String, Combinatorics, Counting, Fermat's Little Theorem | Permutation rank with multiset counting |
| 1832 | [Check if the Sentence Is Pangram](easy/1832-check-if-the-sentence-is-pangram/solution.md) | Easy | Hash Table, String | 26-bit letter mask |
| 1833 | [Maximum Ice Cream Bars](medium/1833-maximum-ice-cream-bars/solution.md) | Medium | Array, Greedy, Sorting, Counting Sort | Greedy cheapest-first with counting sort |
| 1834 | [Single-Threaded CPU](medium/1834-single-threaded-cpu/solution.md) | Medium | Array, Sorting, Heap (Priority Queue) | Event simulation with a min-heap |
| 1835 | [Find XOR Sum of All Pairs Bitwise AND](hard/1835-find-xor-sum-of-all-pairs-bitwise-and/solution.md) · [▶ animation](hard/1835-find-xor-sum-of-all-pairs-bitwise-and/animation.html) | Hard | Array, Math, Bit Manipulation | AND distributes over XOR |
| 1837 | [Sum of Digits in Base K](easy/1837-sum-of-digits-in-base-k/solution.md) | Easy | Math | Repeated division by the base |
| 1838 | [Frequency of the Most Frequent Element](medium/1838-frequency-of-the-most-frequent-element/solution.md) | Medium | Array, Binary Search, Greedy, Sliding Window, Sorting, Prefix Sum | Sort and sliding window on raise cost |
| 1839 | [Longest Substring Of All Vowels in Order](medium/1839-longest-substring-of-all-vowels-in-order/solution.md) | Medium | String, Sliding Window | One pass over non-decreasing runs, counting vowel kinds |
| 1840 | [Maximum Building Height](hard/1840-maximum-building-height/solution.md) · [▶ animation](hard/1840-maximum-building-height/animation.html) | Hard | Array, Math, Sorting | Sort limits, propagate them left and right, then peak between neighbours |
| 1844 | [Replace All Digits with Characters](easy/1844-replace-all-digits-with-characters/solution.md) | Easy | String | Simulation: shift the previous letter by the digit |
| 1845 | [Seat Reservation Manager](medium/1845-seat-reservation-manager/solution.md) | Medium | Design, Heap (Priority Queue) | Min-heap of returned seats plus a counter for untouched ones |
| 1846 | [Maximum Element After Decreasing and Rearranging](medium/1846-maximum-element-after-decreasing-and-rearranging/solution.md) | Medium | Array, Greedy, Sorting | Sort, then greedily climb by at most one per element |
| 1847 | [Closest Room](hard/1847-closest-room/solution.md) · [▶ animation](hard/1847-closest-room/animation.html) | Hard | Array, Binary Search, Sorting, Ordered Set | Offline queries by size descending; Fenwick tree as an ordered set of room ids |
| 1848 | [Minimum Distance to the Target Element](easy/1848-minimum-distance-to-the-target-element/solution.md) | Easy | Array | Expand outwards from start until the target is hit |
| 1849 | [Splitting a String Into Descending Consecutive Values](medium/1849-splitting-a-string-into-descending-consecutive-values/solution.md) | Medium | String, Backtracking, Enumeration | Try every first piece, then backtrack with the next value forced |
| 1850 | [Minimum Adjacent Swaps to Reach the Kth Smallest Number](medium/1850-minimum-adjacent-swaps-to-reach-the-kth-smallest-number/solution.md) | Medium | Two Pointers, String, Greedy | Next permutation k times, then greedy bubbling of the nearest matching digit |
| 1851 | [Minimum Interval to Include Each Query](hard/1851-minimum-interval-to-include-each-query/solution.md) · [▶ animation](hard/1851-minimum-interval-to-include-each-query/animation.html) | Hard | Array, Binary Search, Sweep Line, Sorting, Heap (Priority Queue) | Offline sweep over sorted queries with a min-heap of interval sizes |
| 1854 | [Maximum Population Year](easy/1854-maximum-population-year/solution.md) | Easy | Array, Counting, Prefix Sum | Difference array over years |
| 1855 | [Maximum Distance Between a Pair of Values](medium/1855-maximum-distance-between-a-pair-of-values/solution.md) | Medium | Array, Two Pointers, Binary Search | Two pointers |
| 1856 | [Maximum Subarray Min-Product](medium/1856-maximum-subarray-min-product/solution.md) | Medium | Array, Stack, Monotonic Stack, Prefix Sum, Cartesian Tree | Monotonic stack with prefix sums |
| 1857 | [Largest Color Value in a Directed Graph](hard/1857-largest-color-value-in-a-directed-graph/solution.md) · [▶ animation](hard/1857-largest-color-value-in-a-directed-graph/animation.html) | Hard | Hash Table, String, Dynamic Programming, Graph Theory, Topological Sort, Memoization, Counting, Directed Acyclic Graph | Topological sort with per-color DP |
| 1859 | [Sorting the Sentence](easy/1859-sorting-the-sentence/solution.md) | Easy | String, Sorting, Bubble Sort | Place words by their index digit |
| 1860 | [Incremental Memory Leak](medium/1860-incremental-memory-leak/solution.md) | Medium | Math, Simulation | Simulation |
| 1861 | [Rotating the Box](medium/1861-rotating-the-box/solution.md) | Medium | Array, Two Pointers, Matrix | Per-row gravity scan while rotating |
| 1862 | [Sum of Floored Pairs](hard/1862-sum-of-floored-pairs/solution.md) · [▶ animation](hard/1862-sum-of-floored-pairs/animation.html) | Hard | Array, Math, Binary Search, Counting, Enumeration, Prefix Sum | Counting with prefix sums over multiples |
| 1863 | [Sum of All Subset XOR Totals](easy/1863-sum-of-all-subset-xor-totals/solution.md) | Easy | Array, Math, Backtracking, Bit Manipulation, Combinatorics, Enumeration | Bitwise OR times 2^(n-1) |
| 1864 | [Minimum Number of Swaps to Make the Binary String Alternating](medium/1864-minimum-number-of-swaps-to-make-the-binary-string-alternating/solution.md) | Medium | String, Greedy | Count mismatches against both alternating patterns |
| 1865 | [Finding Pairs With a Certain Sum](medium/1865-finding-pairs-with-a-certain-sum/solution.md) | Medium | Array, Hash Table, Design | Hash map of the long array's values, scan the short array |
| 1866 | [Number of Ways to Rearrange Sticks With K Sticks Visible](hard/1866-number-of-ways-to-rearrange-sticks-with-k-sticks-visible/solution.md) · [▶ animation](hard/1866-number-of-ways-to-rearrange-sticks-with-k-sticks-visible/animation.html) | Hard | Math, Dynamic Programming, Combinatorics | DP placing the shortest stick last (Stirling numbers of the first kind) |
| 1869 | [Longer Contiguous Segments of Ones than Zeros](easy/1869-longer-contiguous-segments-of-ones-than-zeros/solution.md) | Easy | String | One pass tracking the current run length |
| 1870 | [Minimum Speed to Arrive on Time](medium/1870-minimum-speed-to-arrive-on-time/solution.md) | Medium | Array, Binary Search | Binary search on the answer |
| 1871 | [Jump Game VII](medium/1871-jump-game-vii/solution.md) | Medium | String, Dynamic Programming, Sliding Window, Prefix Sum | Reachability DP with a sliding-window count |
| 1872 | [Stone Game VIII](hard/1872-stone-game-viii/solution.md) · [▶ animation](hard/1872-stone-game-viii/animation.html) | Hard | Array, Math, Dynamic Programming, Minimax, Prefix Sum, Game Theory, Zero-Sum Game | Minimax DP over prefix sums, suffix maximum |
| 1876 | [Substrings of Size Three with Distinct Characters](easy/1876-substrings-of-size-three-with-distinct-characters/solution.md) | Easy | Hash Table, String, Sliding Window, Counting | Fixed-size sliding window |
| 1877 | [Minimize Maximum Pair Sum in Array](medium/1877-minimize-maximum-pair-sum-in-array/solution.md) | Medium | Array, Two Pointers, Greedy, Sorting | Sort, then pair smallest with largest (two pointers) |
| 1878 | [Get Biggest Three Rhombus Sums in a Grid](medium/1878-get-biggest-three-rhombus-sums-in-a-grid/solution.md) | Medium | Array, Math, Sorting, Heap (Priority Queue), Matrix, Prefix Sum | Enumerate every rhombus, keep the top three distinct sums |
| 1879 | [Minimum XOR Sum of Two Arrays](hard/1879-minimum-xor-sum-of-two-arrays/solution.md) · [▶ animation](hard/1879-minimum-xor-sum-of-two-arrays/animation.html) | Hard | Array, Dynamic Programming, Bit Manipulation, Bitmask, Hungarian Algorithm, Bipartite Graph, Successive Shortest Path Algorithm | Bitmask DP over the used elements of the second array |
| 1880 | [Check if Word Equals Summation of Two Words](easy/1880-check-if-word-equals-summation-of-two-words/solution.md) | Easy | String | Read each word as a base-10 number (Horner's rule) |
| 1881 | [Maximum Value after Insertion](medium/1881-maximum-value-after-insertion/solution.md) | Medium | String, Greedy | Greedy: insert at the first digit the new digit beats |
| 1882 | [Process Tasks Using Servers](medium/1882-process-tasks-using-servers/solution.md) | Medium | Array, Heap (Priority Queue) | Two heaps (free and busy servers) with a time jump |
| 1883 | [Minimum Skips to Arrive at Meeting On Time](hard/1883-minimum-skips-to-arrive-at-meeting-on-time/solution.md) · [▶ animation](hard/1883-minimum-skips-to-arrive-at-meeting-on-time/animation.html) | Hard | Array, Dynamic Programming | DP on (roads done, skips used) with integer-scaled time |
| 1884 | [Egg Drop With 2 Eggs and N Floors](medium/1884-egg-drop-with-2-eggs-and-n-floors/solution.md) | Medium | Math, Dynamic Programming | Reverse question: floors covered by k drops is k(k+1)/2 |
| 1886 | [Determine Whether Matrix Can Be Obtained By Rotation](easy/1886-determine-whether-matrix-can-be-obtained-by-rotation/solution.md) | Easy | Array, Matrix | Compare all four rotations through index formulas in one pass |
| 1887 | [Reduction Operations to Make the Array Elements Equal](medium/1887-reduction-operations-to-make-the-array-elements-equal/solution.md) | Medium | Array, Sorting | Sort, then count distinct values below each element |
| 1888 | [Minimum Number of Flips to Make the Binary String Alternating](medium/1888-minimum-number-of-flips-to-make-the-binary-string-alternating/solution.md) | Medium | String, Dynamic Programming, Sliding Window | Sliding window of length n over s + s |
| 1889 | [Minimum Space Wasted From Packaging](hard/1889-minimum-space-wasted-from-packaging/solution.md) · [▶ animation](hard/1889-minimum-space-wasted-from-packaging/animation.html) | Hard | Array, Binary Search, Sorting, Prefix Sum | Sort and binary-search package ranges per box size |
| 1893 | [Check if All the Integers in a Range Are Covered](easy/1893-check-if-all-the-integers-in-a-range-are-covered/solution.md) | Easy | Array, Hash Table, Prefix Sum | Difference array with a running prefix sum |
| 1894 | [Find the Student that Will Replace the Chalk](medium/1894-find-the-student-that-will-replace-the-chalk/solution.md) | Medium | Array, Binary Search, Simulation, Prefix Sum | Skip full rounds with modulo, then one scan |
| 1895 | [Largest Magic Square](medium/1895-largest-magic-square/solution.md) | Medium | Array, Matrix, Prefix Sum | Row and column prefix sums, sizes tried largest first |
| 1896 | [Minimum Cost to Change the Final Value of Expression](hard/1896-minimum-cost-to-change-the-final-value-of-expression/solution.md) · [▶ animation](hard/1896-minimum-cost-to-change-the-final-value-of-expression/animation.html) | Hard | Math, String, Dynamic Programming, Stack | Stack evaluation of (value, flip cost) pairs |
| 1897 | [Redistribute Characters to Make All Strings Equal](easy/1897-redistribute-characters-to-make-all-strings-equal/solution.md) | Easy | Hash Table, String, Counting | Count letters, check divisibility by the word count |
| 1898 | [Maximum Number of Removable Characters](medium/1898-maximum-number-of-removable-characters/solution.md) | Medium | Array, Two Pointers, String, Binary Search | Binary search on the answer with a two-pointer subsequence check |
| 1899 | [Merge Triplets to Form Target Triplet](medium/1899-merge-triplets-to-form-target-triplet/solution.md) | Medium | Array, Greedy | Greedy: keep only triplets bounded by the target |
| 1900 | [The Earliest and Latest Rounds Where Players Compete](hard/1900-the-earliest-and-latest-rounds-where-players-compete/solution.md) · [▶ animation](hard/1900-the-earliest-and-latest-rounds-where-players-compete/animation.html) | Hard | Dynamic Programming, Memoization | Memoized DP on (players left, two positions), enumerating match outcomes |
| 1901 | [Find a Peak Element II](medium/1901-find-a-peak-element-ii/solution.md) | Medium | Array, Binary Search, Matrix | Binary search on rows, comparing each row's maximum with the cell below |
| 1903 | [Largest Odd Number in String](easy/1903-largest-odd-number-in-string/solution.md) | Easy | Math, String, Greedy | Scan from the right for the last odd digit |
| 1904 | [The Number of Full Rounds You Have Played](medium/1904-the-number-of-full-rounds-you-have-played/solution.md) | Medium | Math, String | Round login up and logout down to 15-minute marks |
| 1905 | [Count Sub Islands](medium/1905-count-sub-islands/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix | Flood fill each island of grid2 and check it against grid1 |
| 1906 | [Minimum Absolute Difference Queries](medium/1906-minimum-absolute-difference-queries/solution.md) | Medium | Array, Prefix Sum | Prefix counts per value over a small value range |
| 1909 | [Remove One Element to Make the Array Strictly Increasing](easy/1909-remove-one-element-to-make-the-array-strictly-increasing/solution.md) | Easy | Array | One pass, decide which side of the first drop to remove |
| 1910 | [Remove All Occurrences of a Substring](medium/1910-remove-all-occurrences-of-a-substring/solution.md) | Medium | String, Stack, Simulation | Stack of characters, pop when the top spells the pattern |
| 1911 | [Maximum Alternating Subsequence Sum](medium/1911-maximum-alternating-subsequence-sum/solution.md) | Medium | Array, Dynamic Programming | Two-state DP on the sign of the next pick |
| 1912 | [Design Movie Rental System](hard/1912-design-movie-rental-system/solution.md) · [▶ animation](hard/1912-design-movie-rental-system/animation.html) | Hard | Array, Hash Table, Design, Heap (Priority Queue), Ordered Set | Min-heaps with lazy deletion |
| 1913 | [Maximum Product Difference Between Two Pairs](easy/1913-maximum-product-difference-between-two-pairs/solution.md) | Easy | Array, Sorting, Quicksort | One pass tracking the two largest and two smallest |
| 1914 | [Cyclically Rotating a Grid](medium/1914-cyclically-rotating-a-grid/solution.md) | Medium | Array, Matrix, Simulation | Flatten each layer and shift by k mod its length |
| 1915 | [Number of Wonderful Substrings](medium/1915-number-of-wonderful-substrings/solution.md) | Medium | Hash Table, String, Bit Manipulation, Prefix Sum | Prefix parity bitmask with counts |
| 1916 | [Count Ways to Build Rooms in an Ant Colony](hard/1916-count-ways-to-build-rooms-in-an-ant-colony/solution.md) · [▶ animation](hard/1916-count-ways-to-build-rooms-in-an-ant-colony/animation.html) | Hard | Array, Math, Dynamic Programming, Tree, Depth-First Search, Graph Theory, Topological Sort, Combinatorics, DP on Trees, Fermat's Little Theorem | Tree topological orders: n! divided by subtree sizes |
| 1920 | [Build Array from Permutation](easy/1920-build-array-from-permutation/solution.md) | Easy | Array, Simulation | In-place encoding of two values per slot |
| 1921 | [Eliminate Maximum Number of Monsters](medium/1921-eliminate-maximum-number-of-monsters/solution.md) | Medium | Array, Greedy, Sorting | Greedy by arrival time (counting sort) |
| 1922 | [Count Good Numbers](medium/1922-count-good-numbers/solution.md) | Medium | Math, Recursion | Product rule with fast modular exponentiation |
| 1923 | [Longest Common Subpath](hard/1923-longest-common-subpath/solution.md) · [▶ animation](hard/1923-longest-common-subpath/animation.html) | Hard | Array, Binary Search, Rolling Hash, Suffix Array, Hash Function, Suffix Automaton, Suffix Tree | Binary search on length with double rolling hash |
| 1925 | [Count Square Sum Triples](easy/1925-count-square-sum-triples/solution.md) | Easy | Math, Enumeration | Enumerate (a, b) and test c with an integer square root |
| 1926 | [Nearest Exit from Entrance in Maze](medium/1926-nearest-exit-from-entrance-in-maze/solution.md) | Medium | Array, Breadth-First Search, Matrix | BFS from the entrance, stop at the first border cell |
| 1927 | [Sum Game](medium/1927-sum-game/solution.md) | Medium | Math, String, Greedy, Game Theory | Mirror-strategy argument: Bob wins only if 2 * diff == 9 * (extra '?' count) |
| 1928 | [Minimum Cost to Reach Destination in Time](hard/1928-minimum-cost-to-reach-destination-in-time/solution.md) · [▶ animation](hard/1928-minimum-cost-to-reach-destination-in-time/animation.html) | Hard | Array, Dynamic Programming, Graph Theory, Dijkstra's Algorithm | DP over (time, city), relaxing every edge at each time |
| 1929 | [Concatenation of Array](easy/1929-concatenation-of-array/solution.md) | Easy | Array, Simulation | Fill ans[i] and ans[i + n] in one pass |
| 1930 | [Unique Length-3 Palindromic Subsequences](medium/1930-unique-length-3-palindromic-subsequences/solution.md) | Medium | Hash Table, String, Bit Manipulation, Prefix Sum | First/last occurrence per letter, bitmask of distinct letters between |
| 1931 | [Painting a Grid With Three Different Colors](hard/1931-painting-a-grid-with-three-different-colors/solution.md) · [▶ animation](hard/1931-painting-a-grid-with-three-different-colors/animation.html) | Hard | Dynamic Programming, Graph Coloring | Column-by-column DP over valid column colourings |
| 1932 | [Merge BSTs to Create Single BST](hard/1932-merge-bsts-to-create-single-bst/solution.md) · [▶ animation](hard/1932-merge-bsts-to-create-single-bst/animation.html) | Hard | Array, Hash Table, Tree, Depth-First Search, Binary Search Tree, Binary Tree | Pick the root that is no leaf, graft trees at matching leaves while checking BST bounds |
| 1935 | [Maximum Number of Words You Can Type](easy/1935-maximum-number-of-words-you-can-type/solution.md) | Easy | Hash Table, String | Set of broken letters, check each word |
| 1936 | [Add Minimum Number of Rungs](medium/1936-add-minimum-number-of-rungs/solution.md) | Medium | Array, Greedy | Greedy per gap: (gap - 1) // dist extra rungs |
| 1937 | [Maximum Number of Points with Cost](medium/1937-maximum-number-of-points-with-cost/solution.md) | Medium | Array, Dynamic Programming, Matrix | Row DP with left-to-right and right-to-left running maxima |
| 1938 | [Maximum Genetic Difference Query](hard/1938-maximum-genetic-difference-query/solution.md) · [▶ animation](hard/1938-maximum-genetic-difference-query/animation.html) | Hard | Array, Hash Table, Bit Manipulation, Depth-First Search, Trie | Offline DFS with a binary trie that holds the root-to-node path |
| 1941 | [Check if All Characters Have Equal Number of Occurrences](easy/1941-check-if-all-characters-have-equal-number-of-occurrences/solution.md) | Easy | Hash Table, String, Counting | Count letters, then check the non-zero counts are all equal |
| 1942 | [The Number of the Smallest Unoccupied Chair](medium/1942-the-number-of-the-smallest-unoccupied-chair/solution.md) | Medium | Array, Hash Table, Heap (Priority Queue) | Event sweep with two min-heaps (free chairs, leaving times) |
| 1943 | [Describe the Painting](medium/1943-describe-the-painting/solution.md) | Medium | Array, Hash Table, Sorting, Prefix Sum | Sweep line over a difference map, keeping every endpoint as a boundary |
| 1944 | [Number of Visible People in a Queue](hard/1944-number-of-visible-people-in-a-queue/solution.md) · [▶ animation](hard/1944-number-of-visible-people-in-a-queue/animation.html) | Hard | Array, Stack, Monotonic Stack | Monotonic decreasing stack scanned from the right |
| 1945 | [Sum of Digits of String After Convert](easy/1945-sum-of-digits-of-string-after-convert/solution.md) | Easy | String, Simulation | Simulation with digit sums, skipping the long digit string |
| 1946 | [Largest Number After Mutating Substring](medium/1946-largest-number-after-mutating-substring/solution.md) | Medium | Array, String, Greedy | Greedy: start at the first improvable digit, stop at the first worse one |
| 1947 | [Maximum Compatibility Score Sum](medium/1947-maximum-compatibility-score-sum/solution.md) | Medium | Array, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask, Hungarian Algorithm, Bipartite Graph, Successive Shortest Path Algorithm, Matching (Graph), Perfect Matching, Minimum-Cost Flow, Flow Network | Bitmask DP over the set of mentors already assigned |
| 1948 | [Delete Duplicate Folders in System](hard/1948-delete-duplicate-folders-in-system/solution.md) · [▶ animation](hard/1948-delete-duplicate-folders-in-system/animation.html) | Hard | Array, Hash Table, String, Depth-First Search, Trie, Sorting, Hash Function | Trie plus canonical subtree ids (sorted child signatures) counted in a hash map |
| 1952 | [Three Divisors](easy/1952-three-divisors/solution.md) | Easy | Math, Enumeration, Number Theory, Prime Factorization, Sieve Theory | Square of a prime check |
| 1953 | [Maximum Number of Weeks for Which You Can Work](medium/1953-maximum-number-of-weeks-for-which-you-can-work/solution.md) | Medium | Array, Greedy | Greedy: compare the largest count with the sum of the rest |
| 1954 | [Minimum Garden Perimeter to Collect Enough Apples](medium/1954-minimum-garden-perimeter-to-collect-enough-apples/solution.md) | Medium | Math, Binary Search | Closed-form count plus binary search on the half side |
| 1955 | [Count Number of Special Subsequences](hard/1955-count-number-of-special-subsequences/solution.md) · [▶ animation](hard/1955-count-number-of-special-subsequences/animation.html) | Hard | Array, Dynamic Programming | State DP over the last phase (0s, 1s, 2s) |
| 1957 | [Delete Characters to Make Fancy String](easy/1957-delete-characters-to-make-fancy-string/solution.md) | Easy | String | Greedy one-pass build, compare with last two kept |
| 1958 | [Check if Move is Legal](medium/1958-check-if-move-is-legal/solution.md) | Medium | Array, Matrix, Enumeration | Walk the eight directions from the move |
| 1959 | [Minimum Total Space Wasted With K Resizing Operations](medium/1959-minimum-total-space-wasted-with-k-resizing-operations/solution.md) | Medium | Array, Dynamic Programming, Prefix Sum | Partition DP into at most k + 1 blocks |
| 1960 | [Maximum Product of the Length of Two Palindromic Substrings](hard/1960-maximum-product-of-the-length-of-two-palindromic-substrings/solution.md) · [▶ animation](hard/1960-maximum-product-of-the-length-of-two-palindromic-substrings/animation.html) | Hard | Two Pointers, String, Rolling Hash, Hash Function, Manacher, Palindromic Tree | Manacher plus best-prefix / best-suffix arrays |
| 1961 | [Check If String Is a Prefix of Array](easy/1961-check-if-string-is-a-prefix-of-array/solution.md) | Easy | Array, Two Pointers, String | Match words one by one with a position pointer |
| 1962 | [Remove Stones to Minimize the Total](medium/1962-remove-stones-to-minimize-the-total/solution.md) | Medium | Array, Greedy, Heap (Priority Queue) | Greedy: always halve the largest pile (bucket counts as a max-heap) |
| 1963 | [Minimum Number of Swaps to Make the String Balanced](medium/1963-minimum-number-of-swaps-to-make-the-string-balanced/solution.md) | Medium | Two Pointers, String, Stack, Greedy, Bracket Sequences | Greedy bracket matching: count unmatched closers |
| 1964 | [Find the Longest Valid Obstacle Course at Each Position](hard/1964-find-the-longest-valid-obstacle-course-at-each-position/solution.md) · [▶ animation](hard/1964-find-the-longest-valid-obstacle-course-at-each-position/animation.html) | Hard | Array, Binary Search, Binary Indexed Tree, Longest Increasing Subsequence | Non-decreasing LIS with tails array and upper-bound binary search |
| 1967 | [Number of Strings That Appear as Substrings in Word](easy/1967-number-of-strings-that-appear-as-substrings-in-word/solution.md) | Easy | Array, String | Substring search for each pattern |
| 1968 | [Array With Elements Not Equal to Average of Neighbors](medium/1968-array-with-elements-not-equal-to-average-of-neighbors/solution.md) | Medium | Array, Greedy, Sorting | Sort, then swap neighbouring pairs to make a zigzag |
| 1969 | [Minimum Non-Zero Product of the Array Elements](medium/1969-minimum-non-zero-product-of-the-array-elements/solution.md) | Medium | Math, Greedy, Recursion | Greedy bit swaps into (max-1, 1) pairs + fast modular exponentiation |
| 1970 | [Last Day Where You Can Still Cross](hard/1970-last-day-where-you-can-still-cross/solution.md) · [▶ animation](hard/1970-last-day-where-you-can-still-cross/animation.html) | Hard | Array, Binary Search, Depth-First Search, Breadth-First Search, Union-Find, Matrix | Reverse time + Union-Find with virtual top and bottom nodes |
| 1971 | [Find if Path Exists in Graph](easy/1971-find-if-path-exists-in-graph/solution.md) | Easy | Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Union-Find connectivity |
| 1974 | [Minimum Time to Type Word Using Special Typewriter](easy/1974-minimum-time-to-type-word-using-special-typewriter/solution.md) | Easy | String, Greedy | Greedy: shorter arc on a circle of 26 letters |
| 1975 | [Maximum Matrix Sum](medium/1975-maximum-matrix-sum/solution.md) | Medium | Array, Greedy, Matrix | Greedy: parity of negatives, sacrifice the smallest magnitude |
| 1976 | [Number of Ways to Arrive at Destination](medium/1976-number-of-ways-to-arrive-at-destination/solution.md) | Medium | Dynamic Programming, Graph Theory, Topological Sort, Shortest Path, Dijkstra's Algorithm | Dijkstra that also counts shortest paths per node |
| 1977 | [Number of Ways to Separate Numbers](hard/1977-number-of-ways-to-separate-numbers/solution.md) · [▶ animation](hard/1977-number-of-ways-to-separate-numbers/animation.html) | Hard | String, Dynamic Programming, Prefix Sum | Suffix DP over (start, minimum length) with LCP comparisons and suffix sums |
| 1979 | [Find Greatest Common Divisor of Array](easy/1979-find-greatest-common-divisor-of-array/solution.md) | Easy | Array, Math, Number Theory, Euclidean Algorithm, Greatest Common Divisor | Euclid's algorithm on the minimum and maximum |
| 1980 | [Find Unique Binary String](medium/1980-find-unique-binary-string/solution.md) | Medium | Array, Hash Table, String, Backtracking | Cantor's diagonal argument: flip the i-th bit of the i-th string |
| 1981 | [Minimize the Difference Between Target and Chosen Elements](medium/1981-minimize-the-difference-between-target-and-chosen-elements/solution.md) | Medium | Array, Dynamic Programming, Matrix | Reachable-sum DP capped at target plus the smallest sum above it |
| 1982 | [Find Array Given Subset Sums](hard/1982-find-array-given-subset-sums/solution.md) · [▶ animation](hard/1982-find-array-given-subset-sums/animation.html) | Hard | Array, Hash Table, Sorting, Counting | Peel one element per round: gap of the two smallest sums, split into pairs, keep the half with 0 |
| 1984 | [Minimum Difference Between Highest and Lowest of K Scores](easy/1984-minimum-difference-between-highest-and-lowest-of-k-scores/solution.md) | Easy | Array, Sliding Window, Sorting | Sort, then slide a window of k consecutive values |
| 1985 | [Find the Kth Largest Integer in the Array](medium/1985-find-the-kth-largest-integer-in-the-array/solution.md) | Medium | Array, String, Divide and Conquer, Sorting, Heap (Priority Queue), Quickselect | Sort numeric strings by (length, text) descending |
| 1986 | [Minimum Number of Work Sessions to Finish the Tasks](medium/1986-minimum-number-of-work-sessions-to-finish-the-tasks/solution.md) | Medium | Array, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask | Bitmask DP storing (sessions, time used in the last session) |
| 1987 | [Number of Unique Good Subsequences](hard/1987-number-of-unique-good-subsequences/solution.md) · [▶ animation](hard/1987-number-of-unique-good-subsequences/animation.html) | Hard | String, Dynamic Programming | Count distinct subsequences by their last character |
| 1991 | [Find the Middle Index in Array](easy/1991-find-the-middle-index-in-array/solution.md) | Easy | Array, Prefix Sum | Running prefix sum compared with total minus prefix |
| 1992 | [Find All Groups of Farmland](medium/1992-find-all-groups-of-farmland/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Matrix | Detect rectangle top-left corners, then extend |
| 1993 | [Operations on Tree](medium/1993-operations-on-tree/solution.md) | Medium | Array, Hash Table, Tree, Depth-First Search, Breadth-First Search, Design | Lock owner array, ancestor walk and subtree DFS |
| 1994 | [The Number of Good Subsets](hard/1994-the-number-of-good-subsets/solution.md) · [▶ animation](hard/1994-the-number-of-good-subsets/animation.html) | Hard | Array, Hash Table, Math, Dynamic Programming, Bit Manipulation, Counting, Number Theory, Bitmask, Sieve Theory | Bitmask DP over the 10 primes below 30 |
| 1995 | [Count Special Quadruplets](easy/1995-count-special-quadruplets/solution.md) | Easy | Array, Hash Table, Enumeration | Meet in the middle: count d - c, match a + b |
| 1996 | [The Number of Weak Characters in the Game](medium/1996-the-number-of-weak-characters-in-the-game/solution.md) | Medium | Array, Stack, Greedy, Sorting, Monotonic Stack | Sort by attack desc / defense asc, track max defense |
| 1997 | [First Day Where You Have Been in All the Rooms](medium/1997-first-day-where-you-have-been-in-all-the-rooms/solution.md) | Medium | Array, Dynamic Programming | DP on first-arrival day with prefix reset |
| 1998 | [GCD Sort of an Array](hard/1998-gcd-sort-of-an-array/solution.md) · [▶ animation](hard/1998-gcd-sort-of-an-array/animation.html) | Hard | Array, Math, Union-Find, Sorting, Number Theory, Prime Factorization, Euclidean Algorithm, Greatest Common Divisor | Union-find over prime factors (SPF sieve) |
| 2000 | [Reverse Prefix of Word](easy/2000-reverse-prefix-of-word/solution.md) | Easy | Two Pointers, String, Stack | Find first occurrence, reverse the prefix |
| 2001 | [Number of Pairs of Interchangeable Rectangles](medium/2001-number-of-pairs-of-interchangeable-rectangles/solution.md) | Medium | Array, Hash Table, Math, Counting, Number Theory | Reduce each ratio by its gcd and count equal ratios |
| 2002 | [Maximum Product of the Length of Two Palindromic Subsequences](medium/2002-maximum-product-of-the-length-of-two-palindromic-subsequences/solution.md) | Medium | String, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask | Bitmask enumeration with best-palindrome-in-submask DP |
| 2003 | [Smallest Missing Genetic Value in Each Subtree](hard/2003-smallest-missing-genetic-value-in-each-subtree/solution.md) · [▶ animation](hard/2003-smallest-missing-genetic-value-in-each-subtree/animation.html) | Hard | Array, Dynamic Programming, Tree, Depth-First Search, Union-Find | Walk up from the node holding 1, DFS new subtrees into a seen set |
| 2006 | [Count Number of Pairs With Absolute Difference K](easy/2006-count-number-of-pairs-with-absolute-difference-k/solution.md) | Easy | Array, Hash Table, Counting | Hash map counting of value plus and minus k |
| 2007 | [Find Original Array From Doubled Array](medium/2007-find-original-array-from-doubled-array/solution.md) | Medium | Array, Hash Table, Greedy, Sorting | Greedy matching from the smallest value with a counter |
| 2008 | [Maximum Earnings From Taxi](medium/2008-maximum-earnings-from-taxi/solution.md) | Medium | Array, Hash Table, Binary Search, Dynamic Programming, Sorting | DP over positions with rides grouped by end point |
| 2009 | [Minimum Number of Operations to Make Array Continuous](hard/2009-minimum-number-of-operations-to-make-array-continuous/solution.md) · [▶ animation](hard/2009-minimum-number-of-operations-to-make-array-continuous/animation.html) | Hard | Array, Hash Table, Binary Search, Sliding Window | Sort unique values and slide a window of width n |
| 2011 | [Final Value of Variable After Performing Operations](easy/2011-final-value-of-variable-after-performing-operations/solution.md) | Easy | Array, String, Simulation | Simulation by the middle character |
| 2012 | [Sum of Beauty in the Array](medium/2012-sum-of-beauty-in-the-array/solution.md) | Medium | Array | Prefix maximum and suffix minimum arrays |
| 2013 | [Detect Squares](medium/2013-detect-squares/solution.md) | Medium | Array, Hash Table, Design, Counting, Data Stream | Point counts with diagonal enumeration |
| 2014 | [Longest Subsequence Repeated k Times](hard/2014-longest-subsequence-repeated-k-times/solution.md) · [▶ animation](hard/2014-longest-subsequence-repeated-k-times/animation.html) | Hard | Hash Table, Two Pointers, String, Backtracking, Counting, Enumeration | BFS over candidate subsequences built from frequent characters |
| 2016 | [Maximum Difference Between Increasing Elements](easy/2016-maximum-difference-between-increasing-elements/solution.md) | Easy | Array | One pass keeping the running minimum |
| 2017 | [Grid Game](medium/2017-grid-game/solution.md) | Medium | Array, Matrix, Prefix Sum | Try every turn column with prefix and suffix sums, minimize the max |
| 2018 | [Check if Word Can Be Placed In Crossword](medium/2018-check-if-word-can-be-placed-in-crossword/solution.md) | Medium | Array, Matrix, Enumeration | Split rows and columns into '#'-bounded runs, match the word both ways |
| 2019 | [The Score of Students Solving Math Expression](hard/2019-the-score-of-students-solving-math-expression/solution.md) · [▶ animation](hard/2019-the-score-of-students-solving-math-expression/animation.html) | Hard | Array, Hash Table, Math, String, Dynamic Programming, Stack, Memoization | Interval DP over value sets, capped above 1000 |
| 2022 | [Convert 1D Array Into 2D Array](easy/2022-convert-1d-array-into-2d-array/solution.md) | Easy | Array, Matrix, Simulation | Size check, then slice row by row (index r * n + c) |
| 2023 | [Number of Pairs of Strings With Concatenation Equal to Target](medium/2023-number-of-pairs-of-strings-with-concatenation-equal-to-target/solution.md) | Medium | Array, Hash Table, String, Counting | Count strings, look up the suffix each prefix needs |
| 2024 | [Maximize the Confusion of an Exam](medium/2024-maximize-the-confusion-of-an-exam/solution.md) | Medium | String, Binary Search, Sliding Window, Prefix Sum | Sliding window while the rarer letter count stays at most k |
| 2025 | [Maximum Number of Ways to Partition an Array](hard/2025-maximum-number-of-ways-to-partition-an-array/solution.md) · [▶ animation](hard/2025-maximum-number-of-ways-to-partition-an-array/animation.html) | Hard | Array, Hash Table, Counting, Enumeration, Prefix Sum | Prefix-sum gaps in two hash maps, split by the changed index |
| 2027 | [Minimum Moves to Convert String](easy/2027-minimum-moves-to-convert-string/solution.md) | Easy | String, Greedy | Greedy: start a 3-wide move at the leftmost remaining X |
| 2028 | [Find Missing Observations](medium/2028-find-missing-observations/solution.md) | Medium | Array, Math, Simulation | Arithmetic: compute the missing total and spread it evenly |
| 2029 | [Stone Game IX](medium/2029-stone-game-ix/solution.md) | Medium | Array, Math, Greedy, Minimax, Counting, Game Theory, Nim Game, Zero-Sum Game | Count residues mod 3 and case analysis |
| 2030 | [Smallest K-Length Subsequence With Occurrences of a Letter](hard/2030-smallest-k-length-subsequence-with-occurrences-of-a-letter/solution.md) · [▶ animation](hard/2030-smallest-k-length-subsequence-with-occurrences-of-a-letter/animation.html) | Hard | String, Stack, Greedy, Monotonic Stack | Monotonic stack with quota guards |
| 2032 | [Two Out of Three](easy/2032-two-out-of-three/solution.md) | Easy | Array, Hash Table, Bit Manipulation | Bitmask of source arrays per value |
| 2033 | [Minimum Operations to Make a Uni-Value Grid](medium/2033-minimum-operations-to-make-a-uni-value-grid/solution.md) | Medium | Array, Math, Sorting, Matrix | Same remainder check, then move everything to the median |
| 2034 | [Stock Price Fluctuation](medium/2034-stock-price-fluctuation/solution.md) | Medium | Hash Table, Design, Heap (Priority Queue), Data Stream, Ordered Set | Hash map plus two heaps with lazy deletion |
| 2035 | [Partition Array Into Two Arrays to Minimize Sum Difference](hard/2035-partition-array-into-two-arrays-to-minimize-sum-difference/solution.md) · [▶ animation](hard/2035-partition-array-into-two-arrays-to-minimize-sum-difference/animation.html) | Hard | Array, Two Pointers, Binary Search, Dynamic Programming, Bit Manipulation, Meet in the Middle, Sorting, Ordered Set, Bitmask | Meet in the middle grouped by subset size, binary search |
| 2037 | [Minimum Number of Moves to Seat Everyone](easy/2037-minimum-number-of-moves-to-seat-everyone/solution.md) | Easy | Array, Greedy, Sorting, Counting Sort | Sort both and pair in order |
| 2038 | [Remove Colored Pieces if Both Neighbors are the Same Color](medium/2038-remove-colored-pieces-if-both-neighbors-are-the-same-color/solution.md) | Medium | Math, String, Greedy, Game Theory | Count each player's independent moves |
| 2039 | [The Time When the Network Becomes Idle](medium/2039-the-time-when-the-network-becomes-idle/solution.md) | Medium | Array, Breadth-First Search, Graph Theory | BFS distances, then a formula for the last resend |
| 2040 | [Kth Smallest Product of Two Sorted Arrays](hard/2040-kth-smallest-product-of-two-sorted-arrays/solution.md) · [▶ animation](hard/2040-kth-smallest-product-of-two-sorted-arrays/animation.html) | Hard | Array, Binary Search | Binary search on the answer with per-row counting |
| 2042 | [Check if Numbers Are Ascending in a Sentence](easy/2042-check-if-numbers-are-ascending-in-a-sentence/solution.md) | Easy | String | Split into tokens and track the previous number |
| 2043 | [Simple Bank System](medium/2043-simple-bank-system/solution.md) | Medium | Array, Hash Table, Design, Simulation | Array of balances with validity checks before each change |
| 2044 | [Count Number of Maximum Bitwise-OR Subsets](medium/2044-count-number-of-maximum-bitwise-or-subsets/solution.md) | Medium | Array, Backtracking, Bit Manipulation, Enumeration | Include/exclude DFS with early count once the OR is full |
| 2045 | [Second Minimum Time to Reach Destination](hard/2045-second-minimum-time-to-reach-destination/solution.md) · [▶ animation](hard/2045-second-minimum-time-to-reach-destination/animation.html) | Hard | Breadth-First Search, Graph Theory, Shortest Path, Dijkstra's Algorithm, K Shortest Path | BFS keeping the two smallest distinct edge counts per node |
| 2047 | [Number of Valid Words in a Sentence](easy/2047-number-of-valid-words-in-a-sentence/solution.md) | Easy | String | Split into tokens and validate each with one scan |
| 2048 | [Next Greater Numerically Balanced Number](medium/2048-next-greater-numerically-balanced-number/solution.md) | Medium | Hash Table, Math, Backtracking, Counting, Enumeration | Enumerate candidates upward with a digit count check |
| 2049 | [Count Nodes With the Highest Score](medium/2049-count-nodes-with-the-highest-score/solution.md) | Medium | Array, Tree, Depth-First Search, Binary Tree, DP on Trees | Subtree sizes, product of the remaining parts |
| 2050 | [Parallel Courses III](hard/2050-parallel-courses-iii/solution.md) · [▶ animation](hard/2050-parallel-courses-iii/animation.html) | Hard | Array, Dynamic Programming, Graph Theory, Topological Sort, Directed Acyclic Graph | Kahn topological order with longest-path DP |
| 2053 | [Kth Distinct String in an Array](easy/2053-kth-distinct-string-in-an-array/solution.md) | Easy | Array, Hash Table, String, Counting | Count occurrences, then scan in order |
| 2054 | [Two Best Non-Overlapping Events](medium/2054-two-best-non-overlapping-events/solution.md) | Medium | Array, Binary Search, Dynamic Programming, Sorting, Heap (Priority Queue) | Sort by start, suffix maximum and binary search |
| 2055 | [Plates Between Candles](medium/2055-plates-between-candles/solution.md) | Medium | Array, String, Binary Search, Prefix Sum | Prefix sums plus nearest-candle arrays |
| 2056 | [Number of Valid Move Combinations On Chessboard](hard/2056-number-of-valid-move-combinations-on-chessboard/solution.md) · [▶ animation](hard/2056-number-of-valid-move-combinations-on-chessboard/animation.html) | Hard | Array, String, Backtracking, Simulation | Backtracking over each piece's moves with a per-second collision check |
| 2057 | [Smallest Index With Equal Value](easy/2057-smallest-index-with-equal-value/solution.md) | Easy | Array | Linear scan with a modulo check |
| 2058 | [Find the Minimum and Maximum Number of Nodes Between Critical Points](medium/2058-find-the-minimum-and-maximum-number-of-nodes-between-critical-points/solution.md) | Medium | Linked List | One pass remembering the first and previous critical index |
| 2059 | [Minimum Operations to Convert Number](medium/2059-minimum-operations-to-convert-number/solution.md) | Medium | Array, Breadth-First Search | BFS over the values 0..1000 |
| 2060 | [Check if an Original String Exists Given Two Encoded Strings](hard/2060-check-if-an-original-string-exists-given-two-encoded-strings/solution.md) · [▶ animation](hard/2060-check-if-an-original-string-exists-given-two-encoded-strings/animation.html) | Hard | String, Dynamic Programming | Memoized DFS on (i, j, length difference) |
| 2062 | [Count Vowel Substrings of a String](easy/2062-count-vowel-substrings-of-a-string/solution.md) | Easy | Hash Table, String | One pass tracking the last index of each vowel and of the last consonant |
| 2063 | [Vowels of All Substrings](medium/2063-vowels-of-all-substrings/solution.md) | Medium | Math, String, Dynamic Programming, Combinatorics | Contribution counting: each vowel appears in (i + 1) * (n - i) substrings |
| 2064 | [Minimized Maximum of Products Distributed to Any Store](medium/2064-minimized-maximum-of-products-distributed-to-any-store/solution.md) | Medium | Array, Binary Search, Greedy | Binary search on the answer with a ceiling-division count |
| 2065 | [Maximum Path Quality of a Graph](hard/2065-maximum-path-quality-of-a-graph/solution.md) · [▶ animation](hard/2065-maximum-path-quality-of-a-graph/animation.html) | Hard | Array, Backtracking, Graph Theory | Backtracking DFS bounded by the time budget, with visit counts |
| 2068 | [Check Whether Two Strings are Almost Equivalent](easy/2068-check-whether-two-strings-are-almost-equivalent/solution.md) | Easy | Hash Table, String, Counting | One 26-slot array of count differences |
| 2069 | [Walking Robot Simulation II](medium/2069-walking-robot-simulation-ii/solution.md) | Medium | Design, Simulation | Track the position as an offset along the perimeter, modulo its length |
| 2070 | [Most Beautiful Item for Each Query](medium/2070-most-beautiful-item-for-each-query/solution.md) | Medium | Array, Binary Search, Sorting | Sort by price, prefix maximum of beauty, binary search each query |
| 2071 | [Maximum Number of Tasks You Can Assign](hard/2071-maximum-number-of-tasks-you-can-assign/solution.md) · [▶ animation](hard/2071-maximum-number-of-tasks-you-can-assign/animation.html) | Hard | Array, Two Pointers, Binary Search, Greedy, Queue, Sorting, Monotonic Queue | Binary search on k with a greedy deque check |
| 2073 | [Time Needed to Buy Tickets](easy/2073-time-needed-to-buy-tickets/solution.md) | Easy | Array, Queue, Simulation | Count each person's purchases before person k finishes, in one pass |
| 2074 | [Reverse Nodes in Even Length Groups](medium/2074-reverse-nodes-in-even-length-groups/solution.md) | Medium | Linked List | Count each group, then reverse it in place when its length is even |
| 2075 | [Decode the Slanted Ciphertext](medium/2075-decode-the-slanted-ciphertext/solution.md) | Medium | String, Simulation | Read the matrix along diagonals, trim trailing spaces |
| 2076 | [Process Restricted Friend Requests](hard/2076-process-restricted-friend-requests/solution.md) · [▶ animation](hard/2076-process-restricted-friend-requests/animation.html) | Hard | Union-Find, Graph Theory | Union-find, check every restriction before each merge |
| 2078 | [Two Furthest Houses With Different Colors](easy/2078-two-furthest-houses-with-different-colors/solution.md) | Easy | Array, Greedy | Greedy: pair each house with the first or last house |
| 2079 | [Watering Plants](medium/2079-watering-plants/solution.md) | Medium | Array, Simulation | Simulation, adding 2i steps for each refill |
| 2080 | [Range Frequency Queries](medium/2080-range-frequency-queries/solution.md) | Medium | Array, Hash Table, Binary Search, Design, Segment Tree | Index lists per value plus binary search |
| 2081 | [Sum of k-Mirror Numbers](hard/2081-sum-of-k-mirror-numbers/solution.md) · [▶ animation](hard/2081-sum-of-k-mirror-numbers/animation.html) | Hard | Math, Enumeration | Generate decimal palindromes in order from their halves, test base k |
| 2085 | [Count Common Words With One Occurrence](easy/2085-count-common-words-with-one-occurrence/solution.md) | Easy | Array, Hash Table, String, Counting | Two frequency maps |
| 2086 | [Minimum Number of Food Buckets to Feed the Hamsters](medium/2086-minimum-number-of-food-buckets-to-feed-the-hamsters/solution.md) | Medium | String, Dynamic Programming, Greedy | Greedy: prefer the empty cell to the right |
| 2087 | [Minimum Cost Homecoming of a Robot in a Grid](medium/2087-minimum-cost-homecoming-of-a-robot-in-a-grid/solution.md) | Medium | Array, Greedy | Greedy: sum the rows and columns that must be entered |
| 2088 | [Count Fertile Pyramids in a Land](hard/2088-count-fertile-pyramids-in-a-land/solution.md) · [▶ animation](hard/2088-count-fertile-pyramids-in-a-land/animation.html) | Hard | Array, Dynamic Programming, Matrix | DP on apex height from the three cells below, run twice |
| 2089 | [Find Target Indices After Sorting Array](easy/2089-find-target-indices-after-sorting-array/solution.md) | Easy | Array, Binary Search, Sorting | Counting smaller and equal values instead of sorting |
| 2090 | [K Radius Subarray Averages](medium/2090-k-radius-subarray-averages/solution.md) | Medium | Array, Sliding Window | Fixed-size sliding window sum |
| 2091 | [Removing Minimum and Maximum From Array](medium/2091-removing-minimum-and-maximum-from-array/solution.md) | Medium | Array, Greedy | Compare the three ways to reach both positions |
| 2092 | [Find All People With Secret](hard/2092-find-all-people-with-secret/solution.md) · [▶ animation](hard/2092-find-all-people-with-secret/animation.html) | Hard | Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Sorting | Union-find per time group, resetting people who did not learn it |
| 2094 | [Finding 3-Digit Even Numbers](easy/2094-finding-3-digit-even-numbers/solution.md) | Easy | Array, Hash Table, Recursion, Sorting, Enumeration | Enumerate the 450 candidates and check digit counts |
| 2095 | [Delete the Middle Node of a Linked List](medium/2095-delete-the-middle-node-of-a-linked-list/solution.md) | Medium | Linked List, Two Pointers | Slow and fast pointers with a head start |
| 2096 | [Step-By-Step Directions From a Binary Tree Node to Another](medium/2096-step-by-step-directions-from-a-binary-tree-node-to-another/solution.md) | Medium | String, Tree, Depth-First Search, Binary Tree, Binary Lifting, Lowest Common Ancestor | Root-to-node paths, strip the common prefix (LCA) |
| 2097 | [Valid Arrangement of Pairs](hard/2097-valid-arrangement-of-pairs/solution.md) · [▶ animation](hard/2097-valid-arrangement-of-pairs/animation.html) | Hard | Array, Depth-First Search, Graph Theory, Eulerian Circuit, Eulerian Path, Semi-Eulerian Graph | Eulerian path (Hierholzer's algorithm) |
| 2099 | [Find Subsequence of Length K With the Largest Sum](easy/2099-find-subsequence-of-length-k-with-the-largest-sum/solution.md) | Easy | Array, Hash Table, Sorting, Heap (Priority Queue) | Pick the k largest by index, then restore original order |
| 2100 | [Find Good Days to Rob the Bank](medium/2100-find-good-days-to-rob-the-bank/solution.md) | Medium | Array, Dynamic Programming, Prefix Sum | Run lengths from both sides (prefix/suffix DP) |
| 2101 | [Detonate the Maximum Bombs](medium/2101-detonate-the-maximum-bombs/solution.md) | Medium | Array, Math, Depth-First Search, Breadth-First Search, Graph Theory, Geometry | Directed reach graph, DFS from every bomb |
| 2102 | [Sequentially Ordinal Rank Tracker](hard/2102-sequentially-ordinal-rank-tracker/solution.md) · [▶ animation](hard/2102-sequentially-ordinal-rank-tracker/animation.html) | Hard | Design, Heap (Priority Queue), Data Stream, Ordered Set | Two heaps split at the query rank |
| 2103 | [Rings and Rods](easy/2103-rings-and-rods/solution.md) | Easy | Hash Table, String | Colour bitmask per rod |
| 2104 | [Sum of Subarray Ranges](medium/2104-sum-of-subarray-ranges/solution.md) | Medium | Array, Stack, Monotonic Stack | Monotonic stack: contribution of each element as max and as min |
| 2105 | [Watering Plants II](medium/2105-watering-plants-ii/solution.md) | Medium | Array, Two Pointers, Simulation | Two pointers from both ends, simulate the cans |
| 2106 | [Maximum Fruits Harvested After at Most K Steps](hard/2106-maximum-fruits-harvested-after-at-most-k-steps/solution.md) · [▶ animation](hard/2106-maximum-fruits-harvested-after-at-most-k-steps/animation.html) | Hard | Array, Binary Search, Sliding Window, Prefix Sum | Sliding window over positions with a turn-once step cost |
| 2108 | [Find First Palindromic String in the Array](easy/2108-find-first-palindromic-string-in-the-array/solution.md) | Easy | Array, Two Pointers, String | Two-pointer palindrome check |
| 2109 | [Adding Spaces to a String](medium/2109-adding-spaces-to-a-string/solution.md) | Medium | Array, Two Pointers, String, Simulation | Copy slices between consecutive space indices |
| 2110 | [Number of Smooth Descent Periods of a Stock](medium/2110-number-of-smooth-descent-periods-of-a-stock/solution.md) | Medium | Array, Math, Two Pointers, Dynamic Programming, Sliding Window | Count runs ending at each day |
| 2111 | [Minimum Operations to Make the Array K-Increasing](hard/2111-minimum-operations-to-make-the-array-k-increasing/solution.md) · [▶ animation](hard/2111-minimum-operations-to-make-the-array-k-increasing/animation.html) | Hard | Array, Binary Search, Longest Increasing Subsequence | Split into k chains, longest non-decreasing subsequence by patience sorting |
| 2114 | [Maximum Number of Words Found in Sentences](easy/2114-maximum-number-of-words-found-in-sentences/solution.md) | Easy | Array, String | Count spaces per sentence |
| 2115 | [Find All Possible Recipes from Given Supplies](medium/2115-find-all-possible-recipes-from-given-supplies/solution.md) | Medium | Array, Hash Table, String, Graph Theory, Topological Sort, Directed Acyclic Graph | Topological sort (Kahn's algorithm) from the supplies |
| 2116 | [Check if a Parentheses String Can Be Valid](medium/2116-check-if-a-parentheses-string-can-be-valid/solution.md) | Medium | String, Stack, Greedy, Bracket Sequences | Two greedy balance scans (left and right) |
| 2117 | [Abbreviating the Product of a Range](hard/2117-abbreviating-the-product-of-a-range/solution.md) · [▶ animation](hard/2117-abbreviating-the-product-of-a-range/animation.html) | Hard | Math, Number Theory | Count 2s and 5s, track last digits mod 10^5 and leading digits as a float |
| 2119 | [A Number After a Double Reversal](easy/2119-a-number-after-a-double-reversal/solution.md) | Easy | Math | Trailing-zero check |
| 2120 | [Execution of All Suffix Instructions Staying in a Grid](medium/2120-execution-of-all-suffix-instructions-staying-in-a-grid/solution.md) | Medium | String, Simulation | Simulate every suffix |
| 2121 | [Intervals Between Identical Elements](medium/2121-intervals-between-identical-elements/solution.md) | Medium | Array, Hash Table, Prefix Sum | Group indices by value, prefix sums of indices |
| 2122 | [Recover the Original Array](hard/2122-recover-the-original-array/solution.md) · [▶ animation](hard/2122-recover-the-original-array/animation.html) | Hard | Array, Hash Table, Two Pointers, Sorting, Enumeration | Enumerate 2k from the smallest value, then greedy two-pointer matching |
| 2124 | [Check if All A's Appears Before All B's](easy/2124-check-if-all-as-appears-before-all-bs/solution.md) | Easy | String | Look for the pattern "ba" |
| 2125 | [Number of Laser Beams in a Bank](medium/2125-number-of-laser-beams-in-a-bank/solution.md) | Medium | Array, Math, String, Matrix | Multiply device counts of consecutive non-empty rows |
| 2126 | [Destroying Asteroids](medium/2126-destroying-asteroids/solution.md) | Medium | Array, Greedy, Sorting | Sort and absorb the smallest first (greedy) |
| 2127 | [Maximum Employees to Be Invited to a Meeting](hard/2127-maximum-employees-to-be-invited-to-a-meeting/solution.md) · [▶ animation](hard/2127-maximum-employees-to-be-invited-to-a-meeting/animation.html) | Hard | Array, Dynamic Programming, Depth-First Search, Graph Theory, Topological Sort, Kosaraju's Algorithm, Tarjan's SCC Algorithm | Functional graph: topological peel, largest cycle vs. 2-cycles with longest tails |
| 2129 | [Capitalize the Title](easy/2129-capitalize-the-title/solution.md) | Easy | String | Split, normalise case per word, join |
| 2130 | [Maximum Twin Sum of a Linked List](medium/2130-maximum-twin-sum-of-a-linked-list/solution.md) | Medium | Linked List, Two Pointers, Stack | Slow/fast pointers, reverse the second half |
| 2131 | [Longest Palindrome by Concatenating Two Letter Words](medium/2131-longest-palindrome-by-concatenating-two-letter-words/solution.md) | Medium | Array, Hash Table, String, Greedy, Counting | Count words, pair each with its reverse |
| 2132 | [Stamping the Grid](hard/2132-stamping-the-grid/solution.md) · [▶ animation](hard/2132-stamping-the-grid/animation.html) | Hard | Array, Greedy, Matrix, Prefix Sum | Greedy placement with 2D prefix sums and a 2D difference array |
| 2133 | [Check if Every Row and Column Contains All Numbers](easy/2133-check-if-every-row-and-column-contains-all-numbers/solution.md) | Easy | Array, Hash Table, Matrix | Seen-array per row and column |
| 2134 | [Minimum Swaps to Group All 1's Together II](medium/2134-minimum-swaps-to-group-all-1s-together-ii/solution.md) | Medium | Array, Sliding Window | Fixed-size sliding window on a circular array |
| 2135 | [Count Words Obtained After Adding a Letter](medium/2135-count-words-obtained-after-adding-a-letter/solution.md) | Medium | Array, Hash Table, String, Bit Manipulation, Sorting | Letter-set bitmasks in a hash set, remove one letter from each target |
| 2136 | [Earliest Possible Day of Full Bloom](hard/2136-earliest-possible-day-of-full-bloom/solution.md) · [▶ animation](hard/2136-earliest-possible-day-of-full-bloom/animation.html) | Hard | Array, Greedy, Sorting | Greedy: sort by grow time descending (exchange argument) |
| 2138 | [Divide a String Into Groups of Size k](easy/2138-divide-a-string-into-groups-of-size-k/solution.md) | Easy | String, Simulation | Chunk by k, pad the last chunk |
| 2139 | [Minimum Moves to Reach Target Score](medium/2139-minimum-moves-to-reach-target-score/solution.md) | Medium | Math, Greedy | Greedy backwards: halve when even, else subtract one |
| 2140 | [Solving Questions With Brainpower](medium/2140-solving-questions-with-brainpower/solution.md) | Medium | Array, Dynamic Programming | Backward DP: skip or solve and jump ahead |
| 2141 | [Maximum Running Time of N Computers](hard/2141-maximum-running-time-of-n-computers/solution.md) · [▶ animation](hard/2141-maximum-running-time-of-n-computers/animation.html) | Hard | Array, Binary Search, Greedy, Sorting | Greedy: retire oversized batteries, then average |
| 2144 | [Minimum Cost of Buying Candies With Discount](easy/2144-minimum-cost-of-buying-candies-with-discount/solution.md) | Easy | Array, Greedy, Sorting | Sort descending, every third item is free |
| 2145 | [Count the Hidden Sequences](medium/2145-count-the-hidden-sequences/solution.md) | Medium | Array, Prefix Sum | Prefix sums: span of the shape versus the allowed range |
| 2146 | [K Highest Ranked Items Within a Price Range](medium/2146-k-highest-ranked-items-within-a-price-range/solution.md) | Medium | Array, Breadth-First Search, Sorting, Heap (Priority Queue), Matrix | Level-by-level BFS, sort each level by (price, row, column) |
| 2147 | [Number of Ways to Divide a Long Corridor](hard/2147-number-of-ways-to-divide-a-long-corridor/solution.md) · [▶ animation](hard/2147-number-of-ways-to-divide-a-long-corridor/animation.html) | Hard | Math, String, Dynamic Programming | Counting: multiply the gap choices between seat pairs |
| 2148 | [Count Elements With Strictly Smaller and Greater Elements](easy/2148-count-elements-with-strictly-smaller-and-greater-elements/solution.md) | Easy | Array, Sorting, Counting | Count values strictly between the minimum and maximum |
| 2149 | [Rearrange Array Elements by Sign](medium/2149-rearrange-array-elements-by-sign/solution.md) | Medium | Array, Two Pointers, Simulation | Two write pointers: even slots for positives, odd for negatives |
| 2150 | [Find All Lonely Numbers in the Array](medium/2150-find-all-lonely-numbers-in-the-array/solution.md) | Medium | Array, Hash Table, Counting | Frequency map, check value and both neighbours |
| 2151 | [Maximum Good People Based on Statements](hard/2151-maximum-good-people-based-on-statements/solution.md) · [▶ animation](hard/2151-maximum-good-people-based-on-statements/animation.html) | Hard | Array, Backtracking, Bit Manipulation, Enumeration | Enumerate bitmasks of good people and check consistency |
| 2154 | [Keep Multiplying Found Values by Two](easy/2154-keep-multiplying-found-values-by-two/solution.md) | Easy | Array, Hash Table, Sorting, Simulation | Hash set lookup while doubling |
| 2155 | [All Divisions With the Highest Score of a Binary Array](medium/2155-all-divisions-with-the-highest-score-of-a-binary-array/solution.md) | Medium | Array | Running score updated one split at a time |
| 2156 | [Find Substring With Given Hash Value](hard/2156-find-substring-with-given-hash-value/solution.md) · [▶ animation](hard/2156-find-substring-with-given-hash-value/animation.html) | Hard | String, Sliding Window, Rolling Hash, Hash Function | Rolling hash slid from right to left |
| 2157 | [Groups of Strings](hard/2157-groups-of-strings/solution.md) · [▶ animation](hard/2157-groups-of-strings/animation.html) | Hard | Array, Hash Table, String, Bit Manipulation, Union-Find | Bitmask union-find with one-letter-removed keys |
| 2160 | [Minimum Sum of Four Digit Number After Splitting Digits](easy/2160-minimum-sum-of-four-digit-number-after-splitting-digits/solution.md) | Easy | Math, Greedy, Sorting | Sort digits, smallest two in the tens places |
| 2161 | [Partition Array According to Given Pivot](medium/2161-partition-array-according-to-given-pivot/solution.md) | Medium | Array, Two Pointers, Simulation | Stable partition with two write pointers |
| 2162 | [Minimum Cost to Set Cooking Time](medium/2162-minimum-cost-to-set-cooking-time/solution.md) | Medium | Math, Enumeration | Enumerate the minute/second readings |
| 2163 | [Minimum Difference in Sums After Removal of Elements](hard/2163-minimum-difference-in-sums-after-removal-of-elements/solution.md) · [▶ animation](hard/2163-minimum-difference-in-sums-after-removal-of-elements/animation.html) | Hard | Array, Dynamic Programming, Heap (Priority Queue) | Prefix min-sums and suffix max-sums with heaps |
| 2164 | [Sort Even and Odd Indices Independently](easy/2164-sort-even-and-odd-indices-independently/solution.md) | Easy | Array, Sorting | Split by index parity, sort, interleave |
| 2165 | [Smallest Value of the Rearranged Number](medium/2165-smallest-value-of-the-rearranged-number/solution.md) | Medium | Math, Sorting | Sort digits, then fix the leading zero |
| 2166 | [Design Bitset](medium/2166-design-bitset/solution.md) | Medium | Array, Hash Table, String, Design | Lazy flip flag with a running count of ones |
| 2167 | [Minimum Time to Remove All Cars Containing Illegal Goods](hard/2167-minimum-time-to-remove-all-cars-containing-illegal-goods/solution.md) · [▶ animation](hard/2167-minimum-time-to-remove-all-cars-containing-illegal-goods/animation.html) | Hard | String, Dynamic Programming | Prefix DP plus right-end suffix in one pass |
| 2169 | [Count Operations to Obtain Zero](easy/2169-count-operations-to-obtain-zero/solution.md) | Easy | Math, Simulation | Euclid-style division instead of repeated subtraction |
| 2170 | [Minimum Operations to Make the Array Alternating](medium/2170-minimum-operations-to-make-the-array-alternating/solution.md) | Medium | Array, Hash Table, Greedy, Counting | Top-two frequencies on even and odd positions |
| 2171 | [Removing Minimum Number of Magic Beans](medium/2171-removing-minimum-number-of-magic-beans/solution.md) | Medium | Array, Greedy, Sorting, Enumeration, Prefix Sum | Sort, then try each value as the common level |
| 2172 | [Maximum AND Sum of Array](hard/2172-maximum-and-sum-of-array/solution.md) · [▶ animation](hard/2172-maximum-and-sum-of-array/animation.html) | Hard | Array, Dynamic Programming, Bit Manipulation, Bitmask | Bitmask DP over seats (two per slot) |
| 2176 | [Count Equal and Divisible Pairs in an Array](easy/2176-count-equal-and-divisible-pairs-in-an-array/solution.md) | Easy | Array | Check every pair |
| 2177 | [Find Three Consecutive Integers That Sum to a Given Number](medium/2177-find-three-consecutive-integers-that-sum-to-a-given-number/solution.md) | Medium | Math, Simulation | Algebra: the middle number is num / 3 |
| 2178 | [Maximum Split of Positive Even Integers](medium/2178-maximum-split-of-positive-even-integers/solution.md) | Medium | Math, Backtracking, Greedy | Greedy: take 2, 4, 6, ... and fold the remainder into the last |
| 2179 | [Count Good Triplets in an Array](hard/2179-count-good-triplets-in-an-array/solution.md) · [▶ animation](hard/2179-count-good-triplets-in-an-array/animation.html) | Hard | Array, Binary Search, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Ordered Set | Fix the middle element, count both sides with a Fenwick tree |
| 2180 | [Count Integers With Even Digit Sum](easy/2180-count-integers-with-even-digit-sum/solution.md) | Easy | Math, Simulation | Simulate: sum the digits of every number |
| 2181 | [Merge Nodes in Between Zeros](medium/2181-merge-nodes-in-between-zeros/solution.md) | Medium | Linked List, Simulation | One pass with a running sum, emit a node at each zero |
| 2182 | [Construct String With Repeat Limit](medium/2182-construct-string-with-repeat-limit/solution.md) | Medium | Hash Table, String, Greedy, Heap (Priority Queue), Counting | Greedy over letter counts, largest letter first with one-letter separators |
| 2183 | [Count Array Pairs Divisible by K](hard/2183-count-array-pairs-divisible-by-k/solution.md) · [▶ animation](hard/2183-count-array-pairs-divisible-by-k/animation.html) | Hard | Array, Hash Table, Math, Counting, Number Theory, Euclidean Algorithm, Greatest Common Divisor | Group numbers by gcd with k, then pair the divisor classes |
| 2185 | [Counting Words With a Given Prefix](easy/2185-counting-words-with-a-given-prefix/solution.md) | Easy | Array, String, String Matching | Check each word's prefix directly |
| 2186 | [Minimum Number of Steps to Make Two Strings Anagram II](medium/2186-minimum-number-of-steps-to-make-two-strings-anagram-ii/solution.md) | Medium | Hash Table, String, Counting | Letter count difference |
| 2187 | [Minimum Time to Complete Trips](medium/2187-minimum-time-to-complete-trips/solution.md) | Medium | Array, Binary Search | Binary search on the answer |
| 2188 | [Minimum Time to Finish the Race](hard/2188-minimum-time-to-finish-the-race/solution.md) · [▶ animation](hard/2188-minimum-time-to-finish-the-race/animation.html) | Hard | Array, Dynamic Programming | Precompute short no-change stints, then 1D DP over laps |
| 2190 | [Most Frequent Number Following Key In an Array](easy/2190-most-frequent-number-following-key-in-an-array/solution.md) | Easy | Array, Hash Table, Counting | Count the successors of key with a hash map |
| 2191 | [Sort the Jumbled Numbers](medium/2191-sort-the-jumbled-numbers/solution.md) | Medium | Array, Sorting | Precompute mapped keys, then stable sort |
| 2192 | [All Ancestors of a Node in a Directed Acyclic Graph](medium/2192-all-ancestors-of-a-node-in-a-directed-acyclic-graph/solution.md) | Medium | Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Directed Acyclic Graph | DFS from every node in increasing order |
| 2193 | [Minimum Number of Moves to Make Palindrome](hard/2193-minimum-number-of-moves-to-make-palindrome/solution.md) · [▶ animation](hard/2193-minimum-number-of-moves-to-make-palindrome/animation.html) | Hard | Two Pointers, String, Greedy, Binary Indexed Tree | Greedy two pointers: fix the outer pair, bubble the partner |
| 2194 | [Cells in a Range on an Excel Sheet](easy/2194-cells-in-a-range-on-an-excel-sheet/solution.md) | Easy | String | Nested loops over column and row characters |
| 2195 | [Append K Integers With Minimal Sum](medium/2195-append-k-integers-with-minimal-sum/solution.md) | Medium | Array, Math, Greedy, Sorting | Sort distinct values and slide the 1..k window (arithmetic series) |
| 2196 | [Create Binary Tree From Descriptions](medium/2196-create-binary-tree-from-descriptions/solution.md) | Medium | Array, Hash Table, Tree, Binary Tree | Hash map of nodes; root is the parent that is never a child |
| 2197 | [Replace Non-Coprime Numbers in Array](hard/2197-replace-non-coprime-numbers-in-array/solution.md) · [▶ animation](hard/2197-replace-non-coprime-numbers-in-array/animation.html) | Hard | Array, Math, Stack, Number Theory, Least Common Multiple, Greatest Common Divisor | Stack merging with gcd/lcm |
| 2200 | [Find All K-Distant Indices in an Array](easy/2200-find-all-k-distant-indices-in-an-array/solution.md) | Easy | Array, Two Pointers | Merge the windows around each key with a moving pointer |
| 2201 | [Count Artifacts That Can Be Extracted](medium/2201-count-artifacts-that-can-be-extracted/solution.md) | Medium | Array, Hash Table, Simulation | Hash set of dug cells, check each artifact's cells |
| 2202 | [Maximize the Topmost Element After K Moves](medium/2202-maximize-the-topmost-element-after-k-moves/solution.md) | Medium | Array, Greedy | Case analysis on k: max of first k-1 or nums[k] |
| 2203 | [Minimum Weighted Subgraph With the Required Paths](hard/2203-minimum-weighted-subgraph-with-the-required-paths/solution.md) · [▶ animation](hard/2203-minimum-weighted-subgraph-with-the-required-paths/animation.html) | Hard | Graph Theory, Heap (Priority Queue), Shortest Path | Three Dijkstra runs (one on the reversed graph), meet at a node |
| 2206 | [Divide Array Into Equal Pairs](easy/2206-divide-array-into-equal-pairs/solution.md) | Easy | Array, Hash Table, Bit Manipulation, Counting | Counting: every value must occur an even number of times |
| 2207 | [Maximize Number of Subsequences in a String](medium/2207-maximize-number-of-subsequences-in-a-string/solution.md) | Medium | String, Greedy, Prefix Sum | Count pairs in one pass; insert at the front or the end |
| 2208 | [Minimum Operations to Halve Array Sum](medium/2208-minimum-operations-to-halve-array-sum/solution.md) | Medium | Array, Greedy, Heap (Priority Queue) | Greedy with a max-heap: always halve the largest |
| 2209 | [Minimum White Tiles After Covering With Carpets](hard/2209-minimum-white-tiles-after-covering-with-carpets/solution.md) · [▶ animation](hard/2209-minimum-white-tiles-after-covering-with-carpets/animation.html) | Hard | String, Dynamic Programming, Prefix Sum | DP over prefix length and carpets used |
| 2210 | [Count Hills and Valleys in an Array](easy/2210-count-hills-and-valleys-in-an-array/solution.md) | Easy | Array | One pass, comparing each run of equal values with its neighbours |
| 2211 | [Count Collisions on a Road](medium/2211-count-collisions-on-a-road/solution.md) | Medium | String, Stack, Simulation | Trim escaping cars at both ends, count the remaining movers |
| 2212 | [Maximum Points in an Archery Competition](medium/2212-maximum-points-in-an-archery-competition/solution.md) | Medium | Array, Backtracking, Bit Manipulation, Enumeration | Bitmask enumeration of the sections to win |
| 2213 | [Longest Substring of One Repeating Character](hard/2213-longest-substring-of-one-repeating-character/solution.md) · [▶ animation](hard/2213-longest-substring-of-one-repeating-character/animation.html) | Hard | Array, String, Segment Tree, Ordered Set | Segment tree storing prefix, suffix and best run per node |
| 2215 | [Find the Difference of Two Arrays](easy/2215-find-the-difference-of-two-arrays/solution.md) | Easy | Array, Hash Table | Hash sets |
| 2216 | [Minimum Deletions to Make Array Beautiful](medium/2216-minimum-deletions-to-make-array-beautiful/solution.md) | Medium | Array, Stack, Greedy | Greedy scan tracking the shifted index parity |
| 2217 | [Find Palindrome With Fixed Length](medium/2217-find-palindrome-with-fixed-length/solution.md) | Medium | Array, Math | Build the k-th left half, then mirror it |
| 2218 | [Maximum Value of K Coins From Piles](hard/2218-maximum-value-of-k-coins-from-piles/solution.md) · [▶ animation](hard/2218-maximum-value-of-k-coins-from-piles/animation.html) | Hard | Array, Dynamic Programming, Prefix Sum | Group knapsack DP over piles with prefix sums |
| 2220 | [Minimum Bit Flips to Convert Number](easy/2220-minimum-bit-flips-to-convert-number/solution.md) | Easy | Bit Manipulation | XOR then count set bits |
| 2221 | [Find Triangular Sum of an Array](medium/2221-find-triangular-sum-of-an-array/solution.md) | Medium | Array, Math, Simulation, Combinatorics, Number Theory | In-place simulation modulo 10 |
| 2222 | [Number of Ways to Select Buildings](medium/2222-number-of-ways-to-select-buildings/solution.md) | Medium | String, Dynamic Programming, Prefix Sum | Counting subsequences by extending shorter patterns |
| 2223 | [Sum of Scores of Built Strings](hard/2223-sum-of-scores-of-built-strings/solution.md) · [▶ animation](hard/2223-sum-of-scores-of-built-strings/animation.html) | Hard | String, Binary Search, Rolling Hash, Suffix Array, String Matching, Hash Function, Z Algorithm, Knuth–Morris–Pratt Algorithm | Z-function |
| 2224 | [Minimum Number of Operations to Convert Time](easy/2224-minimum-number-of-operations-to-convert-time/solution.md) | Easy | String, Greedy | Greedy with the largest step first |
| 2225 | [Find Players With Zero or One Losses](medium/2225-find-players-with-zero-or-one-losses/solution.md) | Medium | Array, Hash Table, Sorting, Counting | Count losses per player in a hash map |
| 2226 | [Maximum Candies Allocated to K Children](medium/2226-maximum-candies-allocated-to-k-children/solution.md) | Medium | Array, Binary Search | Binary search on the answer |
| 2227 | [Encrypt and Decrypt Strings](hard/2227-encrypt-and-decrypt-strings/solution.md) · [▶ animation](hard/2227-encrypt-and-decrypt-strings/animation.html) | Hard | Array, Hash Table, String, Design, Trie | Encrypt the dictionary up front and count the results |
| 2231 | [Largest Number After Digit Swaps by Parity](easy/2231-largest-number-after-digit-swaps-by-parity/solution.md) | Easy | Sorting, Heap (Priority Queue) | Sort each parity's digits descending and refill their positions |
| 2232 | [Minimize Result by Adding Parentheses to Expression](medium/2232-minimize-result-by-adding-parentheses-to-expression/solution.md) | Medium | String, Enumeration | Enumerate both parenthesis positions |
| 2233 | [Maximum Product After K Increments](medium/2233-maximum-product-after-k-increments/solution.md) | Medium | Array, Greedy, Heap (Priority Queue) | Greedy: raise the minimum, done in bulk by leveling a sorted prefix |
| 2234 | [Maximum Total Beauty of the Gardens](hard/2234-maximum-total-beauty-of-the-gardens/solution.md) · [▶ animation](hard/2234-maximum-total-beauty-of-the-gardens/animation.html) | Hard | Array, Two Pointers, Binary Search, Greedy, Sorting, Enumeration, Prefix Sum | Enumerate how many gardens to complete; binary search the best minimum over prefix sums |
| 2235 | [Add Two Integers](easy/2235-add-two-integers/solution.md) | Easy | Math | Direct arithmetic |
| 2236 | [Root Equals Sum of Children](easy/2236-root-equals-sum-of-children/solution.md) | Easy | Tree, Binary Tree | Direct comparison of the root with its two children |
| 2239 | [Find Closest Number to Zero](easy/2239-find-closest-number-to-zero/solution.md) | Easy | Array | Single pass keeping the best by (absolute value, then larger value) |
| 2240 | [Number of Ways to Buy Pens and Pencils](medium/2240-number-of-ways-to-buy-pens-and-pencils/solution.md) | Medium | Math, Enumeration | Enumerate one count, count the other with integer division |
| 2241 | [Design an ATM Machine](medium/2241-design-an-atm-machine/solution.md) | Medium | Array, Greedy, Design | Greedy from the largest note, commit only on success |
| 2242 | [Maximum Score of a Node Sequence](hard/2242-maximum-score-of-a-node-sequence/solution.md) · [▶ animation](hard/2242-maximum-score-of-a-node-sequence/animation.html) | Hard | Array, Graph Theory, Sorting, Enumeration | Enumerate the middle edge; keep the top 3 neighbours of each node |
| 2243 | [Calculate Digit Sum of a String](easy/2243-calculate-digit-sum-of-a-string/solution.md) | Easy | String, Simulation | Simulate rounds of grouping and summing digits |
| 2244 | [Minimum Rounds to Complete All Tasks](medium/2244-minimum-rounds-to-complete-all-tasks/solution.md) | Medium | Array, Hash Table, Greedy, Counting | Count each difficulty, then ceil(count / 3) rounds |
| 2245 | [Maximum Trailing Zeros in a Cornered Path](medium/2245-maximum-trailing-zeros-in-a-cornered-path/solution.md) | Medium | Array, Matrix, Prefix Sum | Row and column prefix sums of factors 2 and 5; try 4 L-shapes per corner |
| 2246 | [Longest Path With Different Adjacent Characters](hard/2246-longest-path-with-different-adjacent-characters/solution.md) · [▶ animation](hard/2246-longest-path-with-different-adjacent-characters/animation.html) | Hard | Array, String, Tree, Depth-First Search, Graph Theory, Topological Sort | Bottom-up tree DP keeping the two longest valid child chains |
| 2248 | [Intersection of Multiple Arrays](easy/2248-intersection-of-multiple-arrays/solution.md) | Easy | Array, Hash Table, Sorting, Counting | Count occurrences over all arrays; keep values seen in every array |
| 2249 | [Count Lattice Points Inside a Circle](medium/2249-count-lattice-points-inside-a-circle/solution.md) | Medium | Array, Hash Table, Math, Geometry, Enumeration | Enumerate grid points in the bounding box and test against each circle |
| 2250 | [Count Number of Rectangles Containing Each Point](medium/2250-count-number-of-rectangles-containing-each-point/solution.md) | Medium | Array, Hash Table, Binary Search, Binary Indexed Tree, Sorting | Bucket rectangles by height; binary search sorted lengths per bucket |
| 2251 | [Number of Flowers in Full Bloom](hard/2251-number-of-flowers-in-full-bloom/solution.md) · [▶ animation](hard/2251-number-of-flowers-in-full-bloom/animation.html) | Hard | Array, Hash Table, Binary Search, Sorting, Prefix Sum, Ordered Set | Sort starts and ends separately; started minus finished via binary search |
| 2255 | [Count Prefixes of a Given String](easy/2255-count-prefixes-of-a-given-string/solution.md) | Easy | Array, String | Check each word with a prefix test |
| 2256 | [Minimum Average Difference](medium/2256-minimum-average-difference/solution.md) | Medium | Array, Prefix Sum | Running prefix sum against the total |
| 2257 | [Count Unguarded Cells in the Grid](medium/2257-count-unguarded-cells-in-the-grid/solution.md) | Medium | Array, Matrix, Simulation | Four directional sweeps with a 'currently seeing' flag |
| 2258 | [Escape the Spreading Fire](hard/2258-escape-the-spreading-fire/solution.md) · [▶ animation](hard/2258-escape-the-spreading-fire/animation.html) | Hard | Array, Binary Search, Breadth-First Search, Matrix | Two BFS passes (fire, person) and the slack at the safehouse |
| 2259 | [Remove Digit From Number to Maximize Result](easy/2259-remove-digit-from-number-to-maximize-result/solution.md) | Easy | String, Greedy, Enumeration | Greedy: first occurrence followed by a larger digit, else the last one |
| 2260 | [Minimum Consecutive Cards to Pick Up](medium/2260-minimum-consecutive-cards-to-pick-up/solution.md) | Medium | Array, Hash Table, Sliding Window | Hash map of last seen index per value |
| 2261 | [K Divisible Elements Subarrays](medium/2261-k-divisible-elements-subarrays/solution.md) | Medium | Array, Hash Table, Trie, Rolling Hash, Hash Function, Enumeration | Trie of subarrays: count new nodes while extending each start |
| 2262 | [Total Appeal of A String](hard/2262-total-appeal-of-a-string/solution.md) · [▶ animation](hard/2262-total-appeal-of-a-string/animation.html) | Hard | Hash Table, String, Dynamic Programming | Contribution counting with the last index of each letter |
| 2264 | [Largest 3-Same-Digit Number in String](easy/2264-largest-3-same-digit-number-in-string/solution.md) | Easy | String | Scan every window of three characters |
| 2265 | [Count Nodes Equal to Average of Subtree](medium/2265-count-nodes-equal-to-average-of-subtree/solution.md) | Medium | Tree, Depth-First Search, Binary Tree | Post-order DFS returning (sum, size) |
| 2266 | [Count Number of Texts](medium/2266-count-number-of-texts/solution.md) | Medium | Hash Table, Math, String, Dynamic Programming | Linear DP over the last letter's press count |
| 2267 | [Check if There Is a Valid Parentheses String Path](hard/2267-check-if-there-is-a-valid-parentheses-string-path/solution.md) · [▶ animation](hard/2267-check-if-there-is-a-valid-parentheses-string-path/animation.html) | Hard | Array, Dynamic Programming, Matrix, Bracket Sequences | Grid DP over reachable bracket balances |
| 2269 | [Find the K-Beauty of a Number](easy/2269-find-the-k-beauty-of-a-number/solution.md) | Easy | Math, String, Sliding Window | Fixed-size window over the decimal digits |
| 2270 | [Number of Ways to Split Array](medium/2270-number-of-ways-to-split-array/solution.md) | Medium | Array, Prefix Sum | Running prefix sum against the total |
| 2271 | [Maximum White Tiles Covered by a Carpet](medium/2271-maximum-white-tiles-covered-by-a-carpet/solution.md) | Medium | Array, Binary Search, Greedy, Sliding Window, Sorting, Prefix Sum | Sort, then sliding window with the carpet starting at a tile |
| 2272 | [Substring With Largest Variance](hard/2272-substring-with-largest-variance/solution.md) · [▶ animation](hard/2272-substring-with-largest-variance/animation.html) | Hard | Hash Table, String, Dynamic Programming, Enumeration | Kadane per letter pair with a must-contain flag |
| 2273 | [Find Resultant Array After Removing Anagrams](easy/2273-find-resultant-array-after-removing-anagrams/solution.md) | Easy | Array, Hash Table, String, Sorting | Compare sorted-letter keys with the last kept word |
| 2274 | [Maximum Consecutive Floors Without Special Floors](medium/2274-maximum-consecutive-floors-without-special-floors/solution.md) | Medium | Array, Sorting | Sort and take the largest gap |
| 2275 | [Largest Combination With Bitwise AND Greater Than Zero](medium/2275-largest-combination-with-bitwise-and-greater-than-zero/solution.md) | Medium | Array, Hash Table, Bit Manipulation, Counting | Count set bits per position |
| 2276 | [Count Integers in Intervals](hard/2276-count-integers-in-intervals/solution.md) | Hard | Design, Segment Tree, Ordered Set | Sorted disjoint intervals merged on insert with a running total |
| 2278 | [Percentage of Letter in String](easy/2278-percentage-of-letter-in-string/solution.md) | Easy | String | Count then integer division |
| 2279 | [Maximum Bags With Full Capacity of Rocks](medium/2279-maximum-bags-with-full-capacity-of-rocks/solution.md) | Medium | Array, Greedy, Sorting | Greedy: fill the bags needing the fewest rocks first |
| 2280 | [Minimum Lines to Represent a Line Chart](medium/2280-minimum-lines-to-represent-a-line-chart/solution.md) | Medium | Array, Math, Geometry, Sorting, Number Theory | Sort by x, compare consecutive slopes by exact cross-multiplication |
| 2281 | [Sum of Total Strength of Wizards](hard/2281-sum-of-total-strength-of-wizards/solution.md) | Hard | Array, Stack, Monotonic Stack, Prefix Sum | Monotonic stack for each minimum's range plus prefix sums of prefix sums |
| 2283 | [Check if Number Has Equal Digit Count and Digit Value](easy/2283-check-if-number-has-equal-digit-count-and-digit-value/solution.md) | Easy | Hash Table, String, Counting | Digit frequency array compared position by position |
| 2284 | [Sender With Largest Word Count](medium/2284-sender-with-largest-word-count/solution.md) | Medium | Array, Hash Table, String, Counting | Hash map of word totals with a tie-break by name |
| 2285 | [Maximum Total Importance of Roads](medium/2285-maximum-total-importance-of-roads/solution.md) | Medium | Greedy, Graph Theory, Sorting, Heap (Priority Queue) | Greedy: larger values to higher-degree cities after sorting degrees |
| 2286 | [Booking Concert Tickets in Groups](hard/2286-booking-concert-tickets-in-groups/solution.md) | Hard | Binary Search, Design, Binary Indexed Tree, Segment Tree | Segment tree of max and sum of free seats per row, with a first-non-full-row pointer |
| 2287 | [Rearrange Characters to Make Target String](easy/2287-rearrange-characters-to-make-target-string/solution.md) | Easy | Hash Table, String, Counting | Letter counts, minimum ratio over needed letters |
| 2288 | [Apply Discount to Prices](medium/2288-apply-discount-to-prices/solution.md) | Medium | String | Word-by-word parsing with exact integer cents |
| 2289 | [Steps to Make Array Non-decreasing](medium/2289-steps-to-make-array-non-decreasing/solution.md) | Medium | Array, Linked List, Dynamic Programming, Stack, Monotonic Stack, Simulation | Monotonic stack storing the step each value is removed |
| 2290 | [Minimum Obstacle Removal to Reach Corner](hard/2290-minimum-obstacle-removal-to-reach-corner/solution.md) | Hard | Array, Breadth-First Search, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path, 0-1 BFS, Dijkstra's Algorithm | 0-1 BFS with a deque on a grid |
| 2293 | [Min Max Game](easy/2293-min-max-game/solution.md) | Easy | Array, Simulation | In-place round-by-round simulation |
| 2294 | [Partition Array Such That Maximum Difference Is K](medium/2294-partition-array-such-that-maximum-difference-is-k/solution.md) | Medium | Array, Greedy, Sorting | Sort, then greedily open a group at the smallest unplaced value |
| 2295 | [Replace Elements in an Array](medium/2295-replace-elements-in-an-array/solution.md) | Medium | Array, Hash Table, Simulation | Hash map from value to index, updated per operation |
| 2296 | [Design a Text Editor](hard/2296-design-a-text-editor/solution.md) | Hard | Linked List, String, Stack, Design, Simulation, Doubly-Linked List | Two stacks split at the cursor |
| 2299 | [Strong Password Checker II](easy/2299-strong-password-checker-ii/solution.md) | Easy | String | Single scan with category flags |
| 2300 | [Successful Pairs of Spells and Potions](medium/2300-successful-pairs-of-spells-and-potions/solution.md) | Medium | Array, Two Pointers, Binary Search, Sorting | Sort potions, binary search the ceiling threshold per spell |
| 2301 | [Match Substring After Replacement](hard/2301-match-substring-after-replacement/solution.md) | Hard | Array, Hash Table, String, String Matching | Brute-force window check with a replacement lookup table |
| 2302 | [Count Subarrays With Score Less Than K](hard/2302-count-subarrays-with-score-less-than-k/solution.md) | Hard | Array, Binary Search, Sliding Window, Prefix Sum | Variable-size sliding window counting subarrays per right end |
| 2303 | [Calculate Amount Paid in Taxes](easy/2303-calculate-amount-paid-in-taxes/solution.md) | Easy | Array, Simulation | Walk the brackets, taxing each slice of income |
| 2304 | [Minimum Path Cost in a Grid](medium/2304-minimum-path-cost-in-a-grid/solution.md) | Medium | Array, Dynamic Programming, Matrix | Row-by-row DP over the previous row's columns |
| 2305 | [Fair Distribution of Cookies](medium/2305-fair-distribution-of-cookies/solution.md) | Medium | Array, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask | Backtracking with branch-and-bound pruning |
| 2306 | [Naming a Company](hard/2306-naming-a-company/solution.md) | Hard | Array, Hash Table, String, Bit Manipulation, Enumeration | Group suffixes by first letter and count pairs of letter groups |
| 2309 | [Greatest English Letter in Upper and Lower Case](easy/2309-greatest-english-letter-in-upper-and-lower-case/solution.md) | Easy | Hash Table, String, Enumeration | Character set, scan letters from Z down |
| 2310 | [Sum of Numbers With Units Digit K](medium/2310-sum-of-numbers-with-units-digit-k/solution.md) | Medium | Math, Dynamic Programming, Greedy, Enumeration | Try counts 1..10 and check the last digit |
| 2311 | [Longest Binary Subsequence Less Than or Equal to K](medium/2311-longest-binary-subsequence-less-than-or-equal-to-k/solution.md) | Medium | String, Dynamic Programming, Greedy, Memoization | Greedy from the right: keep every 0, keep a 1 while it fits |
| 2312 | [Selling Pieces of Wood](hard/2312-selling-pieces-of-wood/solution.md) | Hard | Array, Dynamic Programming, Memoization | 2D interval DP over every cut |
| 2315 | [Count Asterisks](easy/2315-count-asterisks/solution.md) | Easy | String | Single scan with an inside-pair flag |
| 2316 | [Count Unreachable Pairs of Nodes in an Undirected Graph](medium/2316-count-unreachable-pairs-of-nodes-in-an-undirected-graph/solution.md) | Medium | Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Union-Find component sizes |
| 2317 | [Maximum XOR After Operations](medium/2317-maximum-xor-after-operations/solution.md) | Medium | Array, Math, Bit Manipulation | Bitwise OR of all numbers |
| 2318 | [Number of Distinct Roll Sequences](hard/2318-number-of-distinct-roll-sequences/solution.md) | Hard | Dynamic Programming, Memoization | DP over the last two rolls |
| 2319 | [Check if Matrix Is X-Matrix](easy/2319-check-if-matrix-is-x-matrix/solution.md) | Easy | Array, Matrix | Cell-by-cell diagonal check |
| 2320 | [Count Number of Ways to Place Houses](medium/2320-count-number-of-ways-to-place-houses/solution.md) | Medium | Dynamic Programming | Fibonacci DP for one side, then square |
| 2321 | [Maximum Score Of Spliced Array](hard/2321-maximum-score-of-spliced-array/solution.md) | Hard | Array, Dynamic Programming | Kadane on the difference array |
| 2322 | [Minimum Score After Removals on a Tree](hard/2322-minimum-score-after-removals-on-a-tree/solution.md) | Hard | Array, Bit Manipulation, Tree, Depth-First Search | Subtree XOR with DFS entry/exit times |
| 2325 | [Decode the Message](easy/2325-decode-the-message/solution.md) | Easy | Hash Table, String | Hash map built from first occurrences |
| 2326 | [Spiral Matrix IV](medium/2326-spiral-matrix-iv/solution.md) | Medium | Array, Linked List, Matrix, Simulation | Spiral simulation with direction turns |
| 2327 | [Number of People Aware of a Secret](medium/2327-number-of-people-aware-of-a-secret/solution.md) | Medium | Dynamic Programming, Queue, Simulation | DP on new learners per day with a sliding sharer count |
| 2328 | [Number of Increasing Paths in a Grid](hard/2328-number-of-increasing-paths-in-a-grid/solution.md) | Hard | Array, Dynamic Programming, Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Memoization, Matrix | DP over cells sorted by value (topological order) |
| 2331 | [Evaluate Boolean Binary Tree](easy/2331-evaluate-boolean-binary-tree/solution.md) | Easy | Tree, Depth-First Search, Binary Tree | Post-order DFS |
| 2332 | [The Latest Time to Catch a Bus](medium/2332-the-latest-time-to-catch-a-bus/solution.md) | Medium | Array, Two Pointers, Binary Search, Sorting | Sorting and boarding simulation with two pointers |
| 2333 | [Minimum Sum of Squared Difference](medium/2333-minimum-sum-of-squared-difference/solution.md) | Medium | Array, Binary Search, Greedy, Sorting, Heap (Priority Queue) | Binary search on the cap for the largest gaps |
| 2334 | [Subarray With Elements Greater Than Varying Threshold](hard/2334-subarray-with-elements-greater-than-varying-threshold/solution.md) | Hard | Array, Stack, Union-Find, Monotonic Stack | Monotonic stack: widest window per minimum |
| 2335 | [Minimum Amount of Time to Fill Cups](easy/2335-minimum-amount-of-time-to-fill-cups/solution.md) | Easy | Array, Greedy, Sorting, Heap (Priority Queue) | Greedy lower bound: max(largest, ceil(sum / 2)) |
| 2336 | [Smallest Number in Infinite Set](medium/2336-smallest-number-in-infinite-set/solution.md) | Medium | Hash Table, Design, Heap (Priority Queue), Ordered Set | Counter for the untouched tail plus a min-heap of added-back numbers |
| 2337 | [Move Pieces to Obtain a String](medium/2337-move-pieces-to-obtain-a-string/solution.md) | Medium | Two Pointers, String | Two pointers over the pieces, skipping blanks |
| 2338 | [Count the Number of Ideal Arrays](hard/2338-count-the-number-of-ideal-arrays/solution.md) | Hard | Math, Dynamic Programming, Combinatorics, Number Theory, Prime Factorization, Fermat's Little Theorem | Per last value, stars and bars on each prime exponent |
| 2341 | [Maximum Number of Pairs in Array](easy/2341-maximum-number-of-pairs-in-array/solution.md) | Easy | Array, Hash Table, Counting | Count occurrences, pairs = sum of count / 2 |
| 2342 | [Max Sum of a Pair With Equal Sum of Digits](medium/2342-max-sum-of-a-pair-with-equal-sum-of-digits/solution.md) | Medium | Array, Hash Table, Sorting, Heap (Priority Queue) | Hash map from digit sum to the largest value seen |
| 2343 | [Query Kth Smallest Trimmed Number](medium/2343-query-kth-smallest-trimmed-number/solution.md) | Medium | Array, String, Divide and Conquer, Sorting, Heap (Priority Queue), Radix Sort, Quickselect | LSD radix sort, keeping the order after each digit |
| 2344 | [Minimum Deletions to Make Array Divisible](hard/2344-minimum-deletions-to-make-array-divisible/solution.md) | Hard | Array, Math, Sorting, Heap (Priority Queue), Number Theory, Euclidean Algorithm, Greatest Common Divisor | GCD of the targets, smallest divisor in nums, count smaller elements |
| 2347 | [Best Poker Hand](easy/2347-best-poker-hand/solution.md) | Easy | Array, Hash Table, Counting | Check suits, then the highest rank count |
| 2348 | [Number of Zero-Filled Subarrays](medium/2348-number-of-zero-filled-subarrays/solution.md) | Medium | Array, Math | Count subarrays ending at each index via the current zero run |
| 2349 | [Design a Number Container System](medium/2349-design-a-number-container-system/solution.md) | Medium | Hash Table, Design, Heap (Priority Queue), Ordered Set | Per-number min-heaps of indexes with lazy deletion |
| 2350 | [Shortest Impossible Sequence of Rolls](hard/2350-shortest-impossible-sequence-of-rolls/solution.md) | Hard | Array, Hash Table, Greedy | Greedy: count blocks that contain every face |
| 2351 | [First Letter to Appear Twice](easy/2351-first-letter-to-appear-twice/solution.md) | Easy | Hash Table, String, Bit Manipulation, Counting | Seen-set as a 26-bit mask |
| 2352 | [Equal Row and Column Pairs](medium/2352-equal-row-and-column-pairs/solution.md) | Medium | Array, Hash Table, Matrix, Simulation | Hash rows, look up each column |
| 2353 | [Design a Food Rating System](medium/2353-design-a-food-rating-system/solution.md) | Medium | Array, Hash Table, String, Design, Heap (Priority Queue), Ordered Set | Per-cuisine max-heaps with lazy deletion |
| 2354 | [Number of Excellent Pairs](hard/2354-number-of-excellent-pairs/solution.md) | Hard | Array, Hash Table, Binary Search, Bit Manipulation | Bit-count identity, then count buckets by popcount |
| 2357 | [Make Array Zero by Subtracting Equal Amounts](easy/2357-make-array-zero-by-subtracting-equal-amounts/solution.md) | Easy | Array, Hash Table, Greedy, Sorting, Heap (Priority Queue), Simulation | Count distinct positive values |
| 2358 | [Maximum Number of Groups Entering a Competition](medium/2358-maximum-number-of-groups-entering-a-competition/solution.md) | Medium | Array, Math, Binary Search, Greedy | Largest k with k(k+1)/2 <= n |
| 2359 | [Find Closest Node to Given Two Nodes](medium/2359-find-closest-node-to-given-two-nodes/solution.md) | Medium | Depth-First Search, Graph Theory | Walk both functional-graph paths, minimise the larger distance |
| 2360 | [Longest Cycle in a Graph](hard/2360-longest-cycle-in-a-graph/solution.md) | Hard | Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Kosaraju's Algorithm, Tarjan's SCC Algorithm | Walk each functional-graph path once with global timestamps |
| 2363 | [Merge Similar Items](easy/2363-merge-similar-items/solution.md) | Easy | Array, Hash Table, Sorting, Ordered Set | Counting array indexed by value |
| 2364 | [Count Number of Bad Pairs](medium/2364-count-number-of-bad-pairs/solution.md) | Medium | Array, Hash Table, Math, Counting | Rewrite as nums[i] - i, count good pairs with a hash map |
| 2365 | [Task Scheduler II](medium/2365-task-scheduler-ii/solution.md) | Medium | Array, Hash Table, Simulation | Simulation with a map of next allowed day per task type |
| 2366 | [Minimum Replacements to Sort the Array](hard/2366-minimum-replacements-to-sort-the-array/solution.md) | Hard | Array, Math, Greedy | Greedy right to left, splitting into the fewest even pieces |
| 2367 | [Number of Arithmetic Triplets](easy/2367-number-of-arithmetic-triplets/solution.md) | Easy | Array, Hash Table, Two Pointers, Enumeration | Hash set lookup of x - diff and x - 2*diff |
| 2368 | [Reachable Nodes With Restrictions](medium/2368-reachable-nodes-with-restrictions/solution.md) | Medium | Array, Hash Table, Tree, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | BFS from node 0 with restricted nodes pre-marked as visited |
| 2369 | [Check if There is a Valid Partition For The Array](medium/2369-check-if-there-is-a-valid-partition-for-the-array/solution.md) | Medium | Array, Dynamic Programming | Prefix DP over the last block of length 2 or 3 |
| 2370 | [Longest Ideal Subsequence](medium/2370-longest-ideal-subsequence/solution.md) | Medium | Hash Table, String, Dynamic Programming | DP indexed by the last letter (26 states) |
| 2373 | [Largest Local Values in a Matrix](easy/2373-largest-local-values-in-a-matrix/solution.md) | Easy | Array, Matrix | Scan every 3x3 window |
| 2374 | [Node With Highest Edge Score](medium/2374-node-with-highest-edge-score/solution.md) | Medium | Hash Table, Graph Theory | Accumulate scores in an array, then argmax with ties to the smaller index |
| 2375 | [Construct Smallest Number From DI String](medium/2375-construct-smallest-number-from-di-string/solution.md) | Medium | String, Backtracking, Stack, Greedy | Greedy: write 1..n+1 in order and reverse each run under a 'D' block (stack) |
| 2376 | [Count Special Integers](hard/2376-count-special-integers/solution.md) | Hard | Math, Dynamic Programming | Digit counting with permutations of unused digits |
| 2379 | [Minimum Recolors to Get K Consecutive Black Blocks](easy/2379-minimum-recolors-to-get-k-consecutive-black-blocks/solution.md) | Easy | String, Sliding Window | Fixed-size sliding window counting white blocks |
| 2380 | [Time Needed to Rearrange a Binary String](medium/2380-time-needed-to-rearrange-a-binary-string/solution.md) | Medium | String, Dynamic Programming, Simulation | One-pass DP on each '1''s arrival time |
| 2381 | [Shifting Letters II](medium/2381-shifting-letters-ii/solution.md) | Medium | Array, String, Prefix Sum | Difference array of range shifts, then prefix sum |
| 2382 | [Maximum Segment Sum After Removals](hard/2382-maximum-segment-sum-after-removals/solution.md) | Hard | Array, Union-Find, Prefix Sum, Ordered Set | Reverse the removals and merge segments with union-find |
| 2383 | [Minimum Hours of Training to Win a Competition](easy/2383-minimum-hours-of-training-to-win-a-competition/solution.md) | Easy | Array, Greedy | Greedy: energy from the total, experience topped up just in time |
| 2384 | [Largest Palindromic Number](medium/2384-largest-palindromic-number/solution.md) | Medium | Hash Table, String, Greedy, Counting | Count digits, greedy pairs from 9 down, best odd digit in the middle |
| 2385 | [Amount of Time for Binary Tree to Be Infected](medium/2385-amount-of-time-for-binary-tree-to-be-infected/solution.md) | Medium | Hash Table, Tree, Depth-First Search, Breadth-First Search, Binary Tree | Parent map, then BFS from the start node |
| 2386 | [Find the K-Sum of an Array](hard/2386-find-the-k-sum-of-an-array/solution.md) | Hard | Array, Sorting, Heap (Priority Queue) | Max sum minus the k-th smallest loss, found with a min-heap |
| 2389 | [Longest Subsequence With Limited Sum](easy/2389-longest-subsequence-with-limited-sum/solution.md) | Easy | Array, Binary Search, Greedy, Sorting, Prefix Sum | Sort, prefix sums, upper-bound binary search |
| 2390 | [Removing Stars From a String](medium/2390-removing-stars-from-a-string/solution.md) | Medium | String, Stack, Simulation | Stack of kept characters |
| 2391 | [Minimum Amount of Time to Collect Garbage](medium/2391-minimum-amount-of-time-to-collect-garbage/solution.md) | Medium | Array, String, Prefix Sum | Count units plus prefix travel to each kind's last house |
| 2392 | [Build a Matrix With Conditions](hard/2392-build-a-matrix-with-conditions/solution.md) | Hard | Array, Graph Theory, Topological Sort, Matrix, Directed Acyclic Graph | Two independent topological sorts (rows and columns) |
| 2395 | [Find Subarrays With Equal Sum](easy/2395-find-subarrays-with-equal-sum/solution.md) | Easy | Array, Hash Table | Hash set of adjacent pair sums |
| 2396 | [Strictly Palindromic Number](medium/2396-strictly-palindromic-number/solution.md) | Medium | Math, Two Pointers, Brainteaser | Math proof: base n - 2 gives "12" |
| 2397 | [Maximum Rows Covered by Columns](medium/2397-maximum-rows-covered-by-columns/solution.md) | Medium | Array, Backtracking, Bit Manipulation, Matrix, Enumeration | Enumerate column subsets as bitmasks |
| 2398 | [Maximum Number of Robots Within Budget](hard/2398-maximum-number-of-robots-within-budget/solution.md) | Hard | Array, Binary Search, Queue, Sliding Window, Heap (Priority Queue), Prefix Sum, Monotonic Queue | Sliding window with a monotonic deque for the maximum |
| 2399 | [Check Distances Between Same Letters](easy/2399-check-distances-between-same-letters/solution.md) | Easy | Array, Hash Table, String | Remember each letter's first index |
| 2400 | [Number of Ways to Reach a Position After Exactly k Steps](medium/2400-number-of-ways-to-reach-a-position-after-exactly-k-steps/solution.md) | Medium | Math, Dynamic Programming, Combinatorics | Binomial coefficient via Pascal's triangle |
| 2401 | [Longest Nice Subarray](medium/2401-longest-nice-subarray/solution.md) | Medium | Array, Bit Manipulation, Sliding Window | Sliding window with an OR mask of used bits |
| 2402 | [Meeting Rooms III](hard/2402-meeting-rooms-iii/solution.md) | Hard | Array, Hash Table, Sorting, Heap (Priority Queue), Simulation | Two heaps: free rooms by number, busy rooms by end time |
| 2404 | [Most Frequent Even Element](easy/2404-most-frequent-even-element/solution.md) | Easy | Array, Hash Table, Counting | Counting with a hash map, ties to the smallest |
| 2405 | [Optimal Partition of String](medium/2405-optimal-partition-of-string/solution.md) | Medium | Hash Table, String, Greedy | Greedy cut with a letter bitmask |
| 2406 | [Divide Intervals Into Minimum Number of Groups](medium/2406-divide-intervals-into-minimum-number-of-groups/solution.md) | Medium | Array, Two Pointers, Greedy, Sorting, Heap (Priority Queue), Prefix Sum | Sorted starts and ends, sweep for maximum overlap |
| 2407 | [Longest Increasing Subsequence II](hard/2407-longest-increasing-subsequence-ii/solution.md) | Hard | Array, Divide and Conquer, Dynamic Programming, Binary Indexed Tree, Segment Tree, Queue, Monotonic Queue | DP over values with a max segment tree |
| 2408 | [Design SQL](medium/2408-design-sql/solution.md) | Medium | Array, Hash Table, String, Design | Hash map of tables, each an ordered map from row id to row |
| 2409 | [Count Days Spent Together](easy/2409-count-days-spent-together/solution.md) | Easy | Math, String | Convert dates to day-of-year, intersect ranges |
| 2410 | [Maximum Matching of Players With Trainers](medium/2410-maximum-matching-of-players-with-trainers/solution.md) | Medium | Array, Two Pointers, Greedy, Sorting | Sort both, greedy two pointers |
| 2411 | [Smallest Subarrays With Maximum Bitwise OR](medium/2411-smallest-subarrays-with-maximum-bitwise-or/solution.md) | Medium | Array, Binary Search, Bit Manipulation, Sliding Window | Right-to-left scan keeping the nearest index of each bit |
| 2412 | [Minimum Money Required Before Transactions](hard/2412-minimum-money-required-before-transactions/solution.md) | Hard | Array, Greedy, Sorting | Greedy: total loss plus the worst final transaction |
| 2413 | [Smallest Even Multiple](easy/2413-smallest-even-multiple/solution.md) | Easy | Math, Number Theory | Parity check (lcm with 2) |
| 2414 | [Length of the Longest Alphabetical Continuous Substring](medium/2414-length-of-the-longest-alphabetical-continuous-substring/solution.md) | Medium | String | One pass tracking the current run of consecutive letters |
| 2415 | [Reverse Odd Levels of Binary Tree](medium/2415-reverse-odd-levels-of-binary-tree/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Binary Tree | DFS over mirror-image node pairs, swapping values on odd levels |
| 2416 | [Sum of Prefix Scores of Strings](hard/2416-sum-of-prefix-scores-of-strings/solution.md) | Hard | Array, String, Trie, Counting | Trie with a pass-through counter on every node |
| 2418 | [Sort the People](easy/2418-sort-the-people/solution.md) | Easy | Array, Hash Table, String, Sorting | Sort indexes by height in descending order |
| 2419 | [Longest Subarray With Maximum Bitwise AND](medium/2419-longest-subarray-with-maximum-bitwise-and/solution.md) | Medium | Array, Bit Manipulation, Brainteaser | Longest run of the maximum value (AND never increases) |
| 2420 | [Find All Good Indices](medium/2420-find-all-good-indices/solution.md) | Medium | Array, Dynamic Programming, Prefix Sum | Precomputed run lengths from the left and from the right |
| 2421 | [Number of Good Paths](hard/2421-number-of-good-paths/solution.md) | Hard | Array, Hash Table, Tree, Union-Find, Graph Theory, Sorting | Union-Find adding nodes in increasing value order |
| 2423 | [Remove Letter To Equalize Frequency](easy/2423-remove-letter-to-equalize-frequency/solution.md) | Easy | Hash Table, String, Counting | Count letters, then try removing each letter once |
| 2424 | [Longest Uploaded Prefix](medium/2424-longest-uploaded-prefix/solution.md) | Medium | Hash Table, Binary Search, Union-Find, Design, Binary Indexed Tree, Segment Tree, Heap (Priority Queue), Ordered Set | Boolean array with a pointer that only moves forward |
| 2425 | [Bitwise XOR of All Pairings](medium/2425-bitwise-xor-of-all-pairings/solution.md) | Medium | Array, Bit Manipulation, Brainteaser | XOR parity: count how often each element appears |
| 2426 | [Number of Pairs Satisfying Inequality](hard/2426-number-of-pairs-satisfying-inequality/solution.md) | Hard | Array, Binary Search, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Ordered Set | Rewrite as d[i] <= d[j] + diff, count with a Fenwick tree |
| 2427 | [Number of Common Factors](easy/2427-number-of-common-factors/solution.md) | Easy | Math, Enumeration, Number Theory, Euclidean Algorithm, Greatest Common Divisor | Count divisors of the GCD up to its square root |
| 2428 | [Maximum Sum of an Hourglass](medium/2428-maximum-sum-of-an-hourglass/solution.md) | Medium | Array, Matrix, Prefix Sum | Enumerate every 3 x 3 window |
| 2429 | [Minimize XOR](medium/2429-minimize-xor/solution.md) | Medium | Greedy, Bit Manipulation | Greedy bit placement from high to low |
| 2430 | [Maximum Deletions on a String](hard/2430-maximum-deletions-on-a-string/solution.md) | Hard | String, Dynamic Programming, Rolling Hash, String Matching, Hash Function | Suffix DP with a longest-common-prefix table |
| 2432 | [The Employee That Worked on the Longest Task](easy/2432-the-employee-that-worked-on-the-longest-task/solution.md) | Easy | Array | One pass tracking the previous end time |
| 2433 | [Find The Original Array of Prefix Xor](medium/2433-find-the-original-array-of-prefix-xor/solution.md) | Medium | Array, Bit Manipulation | XOR of neighbouring prefix values |
| 2434 | [Using a Robot to Print the Lexicographically Smallest String](medium/2434-using-a-robot-to-print-the-lexicographically-smallest-string/solution.md) | Medium | Hash Table, String, Stack, Greedy | Greedy stack with suffix minimums |
| 2435 | [Paths in Matrix Whose Sum Is Divisible by K](hard/2435-paths-in-matrix-whose-sum-is-divisible-by-k/solution.md) | Hard | Array, Dynamic Programming, Matrix | Grid DP with the remainder as an extra state |
| 2437 | [Number of Valid Clock Times](easy/2437-number-of-valid-clock-times/solution.md) | Easy | String, Enumeration | Count matching hours and minutes separately, then multiply |
| 2438 | [Range Product Queries of Powers](medium/2438-range-product-queries-of-powers/solution.md) | Medium | Array, Bit Manipulation, Prefix Sum | Prefix sums of exponents of the set bits |
| 2439 | [Minimize Maximum of Array](medium/2439-minimize-maximum-of-array/solution.md) | Medium | Array, Binary Search, Dynamic Programming, Greedy, Prefix Sum | Prefix sum averages (ceil) |
| 2440 | [Create Components With Same Value](hard/2440-create-components-with-same-value/solution.md) | Hard | Array, Math, Tree, Depth-First Search, Enumeration | Divisor enumeration + subtree sums |
| 2441 | [Largest Positive Integer That Exists With Its Negative](easy/2441-largest-positive-integer-that-exists-with-its-negative/solution.md) | Easy | Array, Hash Table, Two Pointers, Sorting | Hash set lookup |
| 2442 | [Count Number of Distinct Integers After Reverse Operations](medium/2442-count-number-of-distinct-integers-after-reverse-operations/solution.md) | Medium | Array, Hash Table, Math, Counting | Hash set + digit reversal |
| 2443 | [Sum of Number and Its Reverse](medium/2443-sum-of-number-and-its-reverse/solution.md) | Medium | Math, Enumeration | Brute-force enumeration |
| 2444 | [Count Subarrays With Fixed Bounds](hard/2444-count-subarrays-with-fixed-bounds/solution.md) | Hard | Array, Queue, Sliding Window, Monotonic Queue | Last-seen positions |
| 2446 | [Determine if Two Events Have Conflict](easy/2446-determine-if-two-events-have-conflict/solution.md) | Easy | Array, String | Interval overlap via string comparison |
| 2447 | [Number of Subarrays With GCD Equal to K](medium/2447-number-of-subarrays-with-gcd-equal-to-k/solution.md) | Medium | Array, Math, Number Theory | Running GCD per start index |
| 2448 | [Minimum Cost to Make Array Equal](hard/2448-minimum-cost-to-make-array-equal/solution.md) | Hard | Array, Binary Search, Greedy, Sorting, Prefix Sum | Weighted median |
| 2449 | [Minimum Number of Operations to Make Arrays Similar](hard/2449-minimum-number-of-operations-to-make-arrays-similar/solution.md) | Hard | Array, Greedy, Sorting | Sort by parity and pair up |
| 2451 | [Odd String Difference](easy/2451-odd-string-difference/solution.md) | Easy | Array, Hash Table, String | Difference arrays as hash keys, find the unique one |
| 2452 | [Words Within Two Edits of Dictionary](medium/2452-words-within-two-edits-of-dictionary/solution.md) | Medium | Array, String, Trie | Brute-force comparison counting mismatched positions |
| 2453 | [Destroy Sequential Targets](medium/2453-destroy-sequential-targets/solution.md) | Medium | Array, Hash Table, Counting | Count values by remainder modulo space |
| 2454 | [Next Greater Element IV](hard/2454-next-greater-element-iv/solution.md) | Hard | Array, Binary Search, Stack, Sorting, Heap (Priority Queue), Monotonic Stack | Two monotonic stacks (waiting for first and second greater) |
| 2455 | [Average Value of Even Numbers That Are Divisible by Three](easy/2455-average-value-of-even-numbers-that-are-divisible-by-three/solution.md) | Easy | Array, Math | Filter multiples of 6 and average |
| 2456 | [Most Popular Video Creator](medium/2456-most-popular-video-creator/solution.md) | Medium | Array, Hash Table, String, Sorting, Heap (Priority Queue) | Hash maps of view totals and best video per creator |
| 2457 | [Minimum Addition to Make Integer Beautiful](medium/2457-minimum-addition-to-make-integer-beautiful/solution.md) | Medium | Math, Greedy | Greedy rounding up digit by digit |
| 2458 | [Height of Binary Tree After Subtree Removal Queries](hard/2458-height-of-binary-tree-after-subtree-removal-queries/solution.md) | Hard | Array, Tree, Depth-First Search, Breadth-First Search, Binary Tree | Per-depth top two heights after one DFS/BFS pass |
| 2460 | [Apply Operations to an Array](easy/2460-apply-operations-to-an-array/solution.md) | Easy | Array, Two Pointers, Simulation | Simulation then stable zero compaction |
| 2461 | [Maximum Sum of Distinct Subarrays With Length K](medium/2461-maximum-sum-of-distinct-subarrays-with-length-k/solution.md) | Medium | Array, Hash Table, Sliding Window | Fixed-size sliding window with a count map |
| 2462 | [Total Cost to Hire K Workers](medium/2462-total-cost-to-hire-k-workers/solution.md) | Medium | Array, Two Pointers, Heap (Priority Queue), Simulation | Min-heap over two candidate ends with two pointers |
| 2463 | [Minimum Total Distance Traveled](hard/2463-minimum-total-distance-traveled/solution.md) | Hard | Array, Dynamic Programming, Sorting | Sort both sides, DP over factories taking a contiguous block of robots |
| 2465 | [Number of Distinct Averages](easy/2465-number-of-distinct-averages/solution.md) | Easy | Array, Hash Table, Two Pointers, Sorting | Sort, pair ends with two pointers, set of sums |
| 2466 | [Count Ways To Build Good Strings](medium/2466-count-ways-to-build-good-strings/solution.md) | Medium | Dynamic Programming | Bottom-up DP on string length (climbing stairs with two step sizes) |
| 2467 | [Most Profitable Path in a Tree](medium/2467-most-profitable-path-in-a-tree/solution.md) | Medium | Array, Tree, Depth-First Search, Breadth-First Search, Graph Theory | BFS for parents and depths, Bob's arrival times on his path, then root-to-leaf sums |
| 2468 | [Split Message Based on Limit](hard/2468-split-message-based-on-limit/solution.md) | Hard | String, Enumeration | Enumerate the part count with a running digit total, then cut greedily |
| 2469 | [Convert the Temperature](easy/2469-convert-the-temperature/solution.md) | Easy | Math | Direct formulas |
| 2470 | [Number of Subarrays With LCM Equal to K](medium/2470-number-of-subarrays-with-lcm-equal-to-k/solution.md) | Medium | Array, Math, Number Theory | Extend each start, running LCM with early stop when it stops dividing k |
| 2471 | [Minimum Number of Operations to Sort a Binary Tree by Level](medium/2471-minimum-number-of-operations-to-sort-a-binary-tree-by-level/solution.md) | Medium | Tree, Breadth-First Search, Binary Tree | Level-order BFS, then count permutation cycles per level |
| 2472 | [Maximum Number of Non-overlapping Palindrome Substrings](hard/2472-maximum-number-of-non-overlapping-palindrome-substrings/solution.md) | Hard | Two Pointers, String, Dynamic Programming, Greedy | Greedy earliest end, checking only lengths k and k + 1 |
| 2475 | [Number of Unequal Triplets in Array](easy/2475-number-of-unequal-triplets-in-array/solution.md) | Easy | Array, Hash Table, Sorting | Count values, then before x group x after for each group |
| 2476 | [Closest Nodes Queries in a Binary Search Tree](medium/2476-closest-nodes-queries-in-a-binary-search-tree/solution.md) | Medium | Array, Binary Search, Tree, Depth-First Search, Binary Search Tree, Binary Tree | In-order traversal to a sorted array, then binary search per query |
| 2477 | [Minimum Fuel Cost to Report to the Capital](medium/2477-minimum-fuel-cost-to-report-to-the-capital/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Graph Theory | Subtree sizes by DFS; each edge costs ceil(size / seats) |
| 2478 | [Number of Beautiful Partitions](hard/2478-number-of-beautiful-partitions/solution.md) | Hard | String, Dynamic Programming, Prefix Sum | DP over legal cut points with a running prefix sum per layer |
| 2481 | [Minimum Cuts to Divide a Circle](easy/2481-minimum-cuts-to-divide-a-circle/solution.md) | Easy | Math, Geometry | Parity case analysis: diameters for even n, radii for odd n |
| 2482 | [Difference Between Ones and Zeros in Row and Column](medium/2482-difference-between-ones-and-zeros-in-row-and-column/solution.md) | Medium | Array, Matrix, Simulation | Precompute row and column counts of ones |
| 2483 | [Minimum Penalty for a Shop](medium/2483-minimum-penalty-for-a-shop/solution.md) | Medium | String, Prefix Sum | One-pass running balance (prefix sum of +1/-1) |
| 2484 | [Count Palindromic Subsequences](hard/2484-count-palindromic-subsequences/solution.md) | Hard | String, Dynamic Programming | Fix the middle; prefix and suffix digit-pair counts (10 x 10) |
| 2485 | [Find the Pivot Integer](easy/2485-find-the-pivot-integer/solution.md) | Easy | Math, Prefix Sum | Algebra: the pivot is the square root of n(n+1)/2 |
| 2486 | [Append Characters to String to Make Subsequence](medium/2486-append-characters-to-string-to-make-subsequence/solution.md) | Medium | Two Pointers, String, Greedy | Two pointers: greedy subsequence matching of t's prefix |
| 2487 | [Remove Nodes From Linked List](medium/2487-remove-nodes-from-linked-list/solution.md) | Medium | Linked List, Stack, Recursion, Monotonic Stack | Reverse, keep nodes not below the running maximum, reverse back |
| 2488 | [Count Subarrays With Median K](hard/2488-count-subarrays-with-median-k/solution.md) | Hard | Array, Hash Table, Prefix Sum | Balance counting around k's position |
| 2490 | [Circular Sentence](easy/2490-circular-sentence/solution.md) | Easy | String | Check characters around each space |
| 2491 | [Divide Players Into Teams of Equal Skill](medium/2491-divide-players-into-teams-of-equal-skill/solution.md) | Medium | Array, Hash Table, Two Pointers, Sorting | Sort and pair smallest with largest |
| 2492 | [Minimum Score of a Path Between Two Cities](medium/2492-minimum-score-of-a-path-between-two-cities/solution.md) | Medium | Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Union-Find, then minimum edge in city 1's component |
| 2493 | [Divide Nodes Into the Maximum Number of Groups](hard/2493-divide-nodes-into-the-maximum-number-of-groups/solution.md) | Hard | Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | BFS from every node, best depth per component |
| 2496 | [Maximum Value of a String in an Array](easy/2496-maximum-value-of-a-string-in-an-array/solution.md) | Easy | Array, String | Direct evaluation |
| 2497 | [Maximum Star Sum of a Graph](medium/2497-maximum-star-sum-of-a-graph/solution.md) | Medium | Array, Greedy, Graph Theory, Sorting, Heap (Priority Queue) | Greedy: top k positive neighbours per centre |
| 2498 | [Frog Jump II](medium/2498-frog-jump-ii/solution.md) | Medium | Array, Binary Search, Greedy | Greedy: alternate stones, max gap of i to i+2 |
| 2499 | [Minimum Total Cost to Make Arrays Unequal](hard/2499-minimum-total-cost-to-make-arrays-unequal/solution.md) | Hard | Array, Hash Table, Greedy, Counting | Majority value among clashes, cheapest helpers greedily |
| 2500 | [Delete Greatest Value in Each Row](easy/2500-delete-greatest-value-in-each-row/solution.md) | Easy | Array, Sorting, Heap (Priority Queue), Matrix, Simulation | Sort each row, sum column maxima |
| 2501 | [Longest Square Streak in an Array](medium/2501-longest-square-streak-in-an-array/solution.md) | Medium | Array, Hash Table, Binary Search, Dynamic Programming, Sorting | Hash set: follow the chain x, x^2, x^4, ... |
| 2502 | [Design Memory Allocator](medium/2502-design-memory-allocator/solution.md) | Medium | Array, Hash Table, Design, Simulation | Owner array with a leftmost free-run scan |
| 2503 | [Maximum Number of Points From Grid Queries](hard/2503-maximum-number-of-points-from-grid-queries/solution.md) | Hard | Array, Two Pointers, Breadth-First Search, Union-Find, Sorting, Heap (Priority Queue), Matrix | Offline sorted queries + min-heap flood fill |
| 2506 | [Count Pairs Of Similar Strings](easy/2506-count-pairs-of-similar-strings/solution.md) | Easy | Array, Hash Table, String, Bit Manipulation, Counting | Bitmask of letters + counting equal masks |
| 2507 | [Smallest Value After Replacing With Sum of Prime Factors](medium/2507-smallest-value-after-replacing-with-sum-of-prime-factors/solution.md) | Medium | Math, Simulation, Number Theory, Prime Factorization, Primality Test, Sieve Theory, Prime Number Sieve | Simulation with trial-division factorisation |
| 2508 | [Add Edges to Make Degrees of All Nodes Even](hard/2508-add-edges-to-make-degrees-of-all-nodes-even/solution.md) | Hard | Hash Table, Graph Theory | Case analysis on the number of odd-degree nodes |
| 2509 | [Cycle Length Queries in a Tree](hard/2509-cycle-length-queries-in-a-tree/solution.md) | Hard | Array, Tree, Binary Tree, Binary Lifting, Lowest Common Ancestor | LCA in a heap-numbered tree by halving labels |
| 2511 | [Maximum Enemy Forts That Can Be Captured](easy/2511-maximum-enemy-forts-that-can-be-captured/solution.md) | Easy | Array, Two Pointers | One pass remembering the last non-zero cell |
| 2512 | [Reward Top K Students](medium/2512-reward-top-k-students/solution.md) | Medium | Array, Hash Table, String, Sorting, Heap (Priority Queue) | Hash map of word weights + sort by (score desc, id asc) |
| 2513 | [Minimize the Maximum of Two Arrays](medium/2513-minimize-the-maximum-of-two-arrays/solution.md) | Medium | Math, Binary Search, Number Theory, Least Common Multiple, Inclusion-Exclusion Principle | Binary search on the answer + inclusion-exclusion counting |
| 2514 | [Count Anagrams](hard/2514-count-anagrams/solution.md) | Hard | Hash Table, Math, String, Combinatorics, Counting, Fermat's Little Theorem | Multinomial coefficients with modular inverse factorials |
| 2515 | [Shortest Distance to Target String in a Circular Array](easy/2515-shortest-distance-to-target-string-in-a-circular-array/solution.md) | Easy | Array, String | Linear scan with circular distance min(d, n - d) |
| 2516 | [Take K of Each Character From Left and Right](medium/2516-take-k-of-each-character-from-left-and-right/solution.md) | Medium | Hash Table, String, Sliding Window | Complement: longest middle window to leave untaken |
| 2517 | [Maximum Tastiness of Candy Basket](medium/2517-maximum-tastiness-of-candy-basket/solution.md) | Medium | Array, Binary Search, Greedy, Sorting | Binary search on the answer with a greedy check |
| 2518 | [Number of Great Partitions](hard/2518-number-of-great-partitions/solution.md) | Hard | Array, Dynamic Programming | Complement counting with a 0/1 knapsack over small sums |
| 2520 | [Count the Digits That Divide a Number](easy/2520-count-the-digits-that-divide-a-number/solution.md) | Easy | Math | Peel digits with % 10 and test divisibility |
| 2521 | [Distinct Prime Factors of Product of Array](medium/2521-distinct-prime-factors-of-product-of-array/solution.md) | Medium | Array, Hash Table, Math, Number Theory, Prime Factorization, Euclidean Algorithm, Primality Test, Greatest Common Divisor, Sieve Theory, Prime Number Sieve | Trial division of each number into a set of primes |
| 2522 | [Partition String Into Substrings With Values at Most K](medium/2522-partition-string-into-substrings-with-values-at-most-k/solution.md) | Medium | String, Dynamic Programming, Greedy | Greedy: extend each piece as long as it stays <= k |
| 2523 | [Closest Prime Numbers in Range](medium/2523-closest-prime-numbers-in-range/solution.md) | Medium | Math, Number Theory, Primality Test, Sieve Theory, Prime Number Sieve | Sieve of Eratosthenes, then compare consecutive primes |
| 2525 | [Categorize Box According to Criteria](easy/2525-categorize-box-according-to-criteria/solution.md) | Easy | Math | Two boolean flags, 64-bit volume |
| 2526 | [Find Consecutive Integers from a Data Stream](medium/2526-find-consecutive-integers-from-a-data-stream/solution.md) | Medium | Hash Table, Design, Queue, Counting, Data Stream | Running streak counter |
| 2527 | [Find Xor-Beauty of Array](medium/2527-find-xor-beauty-of-array/solution.md) | Medium | Array, Math, Bit Manipulation | Symmetry cancels triples; answer is XOR of all values |
| 2528 | [Maximize the Minimum Powered City](hard/2528-maximize-the-minimum-powered-city/solution.md) | Hard | Array, Binary Search, Greedy, Queue, Sliding Window, Prefix Sum | Binary search on the answer, greedy placement with a difference array |
| 2529 | [Maximum Count of Positive Integer and Negative Integer](easy/2529-maximum-count-of-positive-integer-and-negative-integer/solution.md) | Easy | Array, Binary Search, Counting | Two lower-bound binary searches (for 0 and for 1) |
| 2530 | [Maximal Score After Applying K Operations](medium/2530-maximal-score-after-applying-k-operations/solution.md) | Medium | Array, Greedy, Heap (Priority Queue) | Greedy with a max-heap |
| 2531 | [Make Number of Distinct Characters Equal](medium/2531-make-number-of-distinct-characters-equal/solution.md) | Medium | Hash Table, String, Counting | Try all 26 x 26 letter swaps on count arrays |
| 2532 | [Time to Cross a Bridge](hard/2532-time-to-cross-a-bridge/solution.md) · [▶ animation](hard/2532-time-to-cross-a-bridge/animation.html) | Hard | Array, Heap (Priority Queue), Simulation | Event simulation with four priority queues |
| 2535 | [Difference Between Element Sum and Digit Sum of an Array](easy/2535-difference-between-element-sum-and-digit-sum-of-an-array/solution.md) | Easy | Array, Math | Digit extraction with % 10 and / 10 |
| 2536 | [Increment Submatrices by One](medium/2536-increment-submatrices-by-one/solution.md) | Medium | Array, Matrix, Prefix Sum | 2D difference array plus 2D prefix sum |
| 2537 | [Count the Number of Good Subarrays](medium/2537-count-the-number-of-good-subarrays/solution.md) | Medium | Array, Hash Table, Sliding Window | Sliding window counting equal pairs |
| 2538 | [Difference Between Maximum and Minimum Price Sum](hard/2538-difference-between-maximum-and-minimum-price-sum/solution.md) · [▶ animation](hard/2538-difference-between-maximum-and-minimum-price-sum/animation.html) | Hard | Array, Dynamic Programming, Tree, Depth-First Search, DP on Trees | Tree DP on paths with one end left out |
| 2540 | [Minimum Common Value](easy/2540-minimum-common-value/solution.md) | Easy | Array, Hash Table, Two Pointers, Binary Search | Two pointers on sorted arrays |
| 2541 | [Minimum Operations to Make Array Equal II](medium/2541-minimum-operations-to-make-array-equal-ii/solution.md) | Medium | Array, Math, Greedy | Balance of surplus and deficit in steps of k |
| 2542 | [Maximum Subsequence Score](medium/2542-maximum-subsequence-score/solution.md) | Medium | Array, Greedy, Sorting, Heap (Priority Queue) | Sort by the minimum factor, min-heap of the k largest sums |
| 2543 | [Check if Point Is Reachable](hard/2543-check-if-point-is-reachable/solution.md) · [▶ animation](hard/2543-check-if-point-is-reachable/animation.html) | Hard | Math, Number Theory, Euclidean Algorithm, Greatest Common Divisor | GCD invariant: the gcd must be a power of two |
| 2544 | [Alternating Digit Sum](easy/2544-alternating-digit-sum/solution.md) | Easy | Math | Digit extraction with an alternating sign |
| 2545 | [Sort the Students by Their Kth Score](medium/2545-sort-the-students-by-their-kth-score/solution.md) | Medium | Array, Sorting, Matrix | Sort rows by a key column |
| 2546 | [Apply Bitwise Operations to Make Strings Equal](medium/2546-apply-bitwise-operations-to-make-strings-equal/solution.md) | Medium | String, Bit Manipulation | Invariant: presence of a 1 |
| 2547 | [Minimum Cost to Split an Array](hard/2547-minimum-cost-to-split-an-array/solution.md) · [▶ animation](hard/2547-minimum-cost-to-split-an-array/animation.html) | Hard | Array, Hash Table, Dynamic Programming, Counting | Partition DP with running duplicate count |
| 2549 | [Count Distinct Numbers on Board](easy/2549-count-distinct-numbers-on-board/solution.md) | Easy | Array, Hash Table, Math, Simulation | Math: x - 1 always divides x mod (x - 1) = 1 |
| 2550 | [Count Collisions of Monkeys on a Polygon](medium/2550-count-collisions-of-monkeys-on-a-polygon/solution.md) | Medium | Math, Recursion | Complement counting + fast modular power |
| 2551 | [Put Marbles in Bags](hard/2551-put-marbles-in-bags/solution.md) · [▶ animation](hard/2551-put-marbles-in-bags/animation.html) | Hard | Array, Greedy, Sorting, Heap (Priority Queue) | Greedy: sort boundary pair sums |
| 2552 | [Count Increasing Quadruplets](hard/2552-count-increasing-quadruplets/solution.md) · [▶ animation](hard/2552-count-increasing-quadruplets/animation.html) | Hard | Array, Dynamic Programming, Binary Indexed Tree, Enumeration, Prefix Sum | O(n^2) DP counting 132-triplets per middle index |
| 2553 | [Separate the Digits in an Array](easy/2553-separate-the-digits-in-an-array/solution.md) | Easy | Array, Simulation | Simulation: digits via decimal string |
| 2554 | [Maximum Number of Integers to Choose From a Range I](medium/2554-maximum-number-of-integers-to-choose-from-a-range-i/solution.md) | Medium | Array, Hash Table, Binary Search, Greedy, Sorting | Greedy: take smallest allowed numbers first |
| 2555 | [Maximize Win From Two Segments](medium/2555-maximize-win-from-two-segments/solution.md) | Medium | Array, Binary Search, Sliding Window | Sliding window + prefix best |
| 2556 | [Disconnect Path in a Binary Matrix by at Most One Flip](medium/2556-disconnect-path-in-a-binary-matrix-by-at-most-one-flip/solution.md) | Medium | Array, Dynamic Programming, Depth-First Search, Breadth-First Search, Matrix | Forward/backward reachability, anti-diagonal cut cell |
| 2558 | [Take Gifts From the Richest Pile](easy/2558-take-gifts-from-the-richest-pile/solution.md) | Easy | Array, Heap (Priority Queue), Simulation | Max-heap simulation |
| 2559 | [Count Vowel Strings in Ranges](medium/2559-count-vowel-strings-in-ranges/solution.md) | Medium | Array, String, Prefix Sum | Prefix sum over a 0/1 flag |
| 2560 | [House Robber IV](medium/2560-house-robber-iv/solution.md) | Medium | Array, Binary Search, Dynamic Programming, Greedy | Binary search on the answer with a greedy check |
| 2561 | [Rearranging Fruits](hard/2561-rearranging-fruits/solution.md) · [▶ animation](hard/2561-rearranging-fruits/animation.html) | Hard | Array, Hash Table, Greedy, Sort | Count surplus, pair cheapest with dearest, or swap via the global minimum |
| 2562 | [Find the Array Concatenation Value](easy/2562-find-the-array-concatenation-value/solution.md) | Easy | Array, Two Pointers, Simulation | Two pointers from both ends |
| 2563 | [Count the Number of Fair Pairs](medium/2563-count-the-number-of-fair-pairs/solution.md) | Medium | Array, Two Pointers, Binary Search, Sorting | Sort, then count pairs with sum at most X by two pointers |
| 2564 | [Substring XOR Queries](medium/2564-substring-xor-queries/solution.md) | Medium | Array, Hash Table, String, Bit Manipulation | XOR inversion plus a table of short substrings |
| 2565 | [Subsequence With the Minimum Score](hard/2565-subsequence-with-the-minimum-score/solution.md) · [▶ animation](hard/2565-subsequence-with-the-minimum-score/animation.html) | Hard | Two Pointers, String, Binary Search | Prefix and suffix greedy matching with two pointers |
| 2566 | [Maximum Difference by Remapping a Digit](easy/2566-maximum-difference-by-remapping-a-digit/solution.md) | Easy | Math, Greedy | Greedy: change the most significant digit that can still change |
| 2567 | [Minimum Score by Changing Two Elements](medium/2567-minimum-score-by-changing-two-elements/solution.md) | Medium | Array, Greedy, Sorting | Sort and try the three ways to drop two extremes |
| 2568 | [Minimum Impossible OR](medium/2568-minimum-impossible-or/solution.md) | Medium | Array, Bit Manipulation, Brainteaser | Smallest missing power of two |
| 2569 | [Handling Sum Queries After Update](hard/2569-handling-sum-queries-after-update/solution.md) · [▶ animation](hard/2569-handling-sum-queries-after-update/animation.html) | Hard | Array, Segment Tree | Segment tree with lazy range flip counting ones |
| 2570 | [Merge Two 2D Arrays by Summing Values](easy/2570-merge-two-2d-arrays-by-summing-values/solution.md) | Easy | Array, Hash Table, Two Pointers | Two pointers merge of sorted lists |
| 2571 | [Minimum Operations to Reduce an Integer to 0](medium/2571-minimum-operations-to-reduce-an-integer-to-0/solution.md) | Medium | Dynamic Programming, Greedy, Bit Manipulation | Greedy on runs of set bits |
| 2572 | [Count the Number of Square-Free Subsets](medium/2572-count-the-number-of-square-free-subsets/solution.md) | Medium | Array, Math, Dynamic Programming, Bit Manipulation, Number Theory, Bitmask | Bitmask DP over the ten primes below 30 |
| 2573 | [Find the String with LCP](hard/2573-find-the-string-with-lcp/solution.md) · [▶ animation](hard/2573-find-the-string-with-lcp/animation.html) | Hard | Array, String, Dynamic Programming, Greedy, Union-Find, Matrix | Greedy letter assignment, then DP verification of the LCP table |
| 2574 | [Left and Right Sum Differences](easy/2574-left-and-right-sum-differences/solution.md) | Easy | Array, Prefix Sum | Running left sum and remaining right sum |
| 2575 | [Find the Divisibility Array of a String](medium/2575-find-the-divisibility-array-of-a-string/solution.md) | Medium | Array, Math, String | Running remainder of a prefix number |
| 2576 | [Find the Maximum Number of Marked Indices](medium/2576-find-the-maximum-number-of-marked-indices/solution.md) | Medium | Array, Two Pointers, Binary Search, Greedy, Sorting | Sort, then greedily pair the smaller half with the larger half |
| 2577 | [Minimum Time to Visit a Cell In a Grid](hard/2577-minimum-time-to-visit-a-cell-in-a-grid/solution.md) · [▶ animation](hard/2577-minimum-time-to-visit-a-cell-in-a-grid/animation.html) | Hard | Array, Breadth-First Search, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path | Dijkstra with parity-adjusted waiting |
| 2578 | [Split With Minimum Sum](easy/2578-split-with-minimum-sum/solution.md) | Easy | Math, Greedy, Sorting | Sort digits and deal them alternately |
| 2579 | [Count Total Number of Colored Cells](medium/2579-count-total-number-of-colored-cells/solution.md) | Medium | Math | Closed formula: sum of diamond rings |
| 2580 | [Count Ways to Group Overlapping Ranges](medium/2580-count-ways-to-group-overlapping-ranges/solution.md) | Medium | Array, Sorting | Sort and merge intervals, answer 2^blocks |
| 2581 | [Count Number of Possible Root Nodes](hard/2581-count-number-of-possible-root-nodes/solution.md) · [▶ animation](hard/2581-count-number-of-possible-root-nodes/animation.html) | Hard | Array, Hash Table, Dynamic Programming, Tree, Depth-First Search | Rerooting: count for one root, adjust across each edge |
| 2582 | [Pass the Pillow](easy/2582-pass-the-pillow/solution.md) | Easy | Math, Simulation | Divide time into sweeps of length n - 1 |
| 2583 | [Kth Largest Sum in a Binary Tree](medium/2583-kth-largest-sum-in-a-binary-tree/solution.md) | Medium | Tree, Breadth-First Search, Sorting, Binary Tree | Level-order BFS, then sort the level sums |
| 2584 | [Split the Array to Make Coprime Products](hard/2584-split-the-array-to-make-coprime-products/solution.md) · [▶ animation](hard/2584-split-the-array-to-make-coprime-products/animation.html) | Hard | Array, Hash Table, Math, Number Theory, Prime Factorization | Prime factorization + last occurrence of each prime (interval reach) |
| 2585 | [Number of Ways to Earn Points](hard/2585-number-of-ways-to-earn-points/solution.md) · [▶ animation](hard/2585-number-of-ways-to-earn-points/animation.html) | Hard | Array, Dynamic Programming, Knapsack Problem, Multiple Knapsack | Bounded knapsack counting DP |
| 2586 | [Count the Number of Vowel Strings in Range](easy/2586-count-the-number-of-vowel-strings-in-range/solution.md) | Easy | Array, String, Counting | Linear scan checking first and last character |
| 2587 | [Rearrange Array to Maximize Prefix Score](medium/2587-rearrange-array-to-maximize-prefix-score/solution.md) | Medium | Array, Greedy, Sorting, Prefix Sum | Greedy: sort descending, count positive prefix sums |
| 2588 | [Count the Number of Beautiful Subarrays](medium/2588-count-the-number-of-beautiful-subarrays/solution.md) | Medium | Array, Hash Table, Bit Manipulation, Prefix Sum | Prefix XOR with a hash map of counts |
| 2589 | [Minimum Time to Complete All Tasks](hard/2589-minimum-time-to-complete-all-tasks/solution.md) · [▶ animation](hard/2589-minimum-time-to-complete-all-tasks/animation.html) | Hard | Array, Binary Search, Stack, Greedy, Sorting | Greedy by end time, fill latest free seconds |
| 2591 | [Distribute Money to Maximum Children](easy/2591-distribute-money-to-maximum-children/solution.md) | Easy | Math, Greedy | Greedy: give 1 each, then 7 more, fix two corner cases |
| 2592 | [Maximize Greatness of an Array](medium/2592-maximize-greatness-of-an-array/solution.md) | Medium | Array, Two Pointers, Greedy, Sorting | Sort + two pointers greedy matching |
| 2593 | [Find Score of an Array After Marking All Elements](medium/2593-find-score-of-an-array-after-marking-all-elements/solution.md) | Medium | Array, Hash Table, Sorting, Heap (Priority Queue), Simulation | Sort indices by (value, index) and simulate marking |
| 2594 | [Minimum Time to Repair Cars](medium/2594-minimum-time-to-repair-cars/solution.md) | Medium | Array, Binary Search | Binary search on the answer (time) |
| 2595 | [Number of Even and Odd Bits](easy/2595-number-of-even-and-odd-bits/solution.md) | Easy | Bit Manipulation | Bit scan with index parity |
| 2596 | [Check Knight Tour Configuration](medium/2596-check-knight-tour-configuration/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Matrix, Simulation | Position table + check each consecutive move |
| 2597 | [The Number of Beautiful Subsets](medium/2597-the-number-of-beautiful-subsets/solution.md) | Medium | Array, Hash Table, Math, Dynamic Programming, Backtracking, Sorting, Combinatorics | Group by remainder mod k + house-robber DP |
| 2598 | [Smallest Missing Non-negative Integer After Operations](medium/2598-smallest-missing-non-negative-integer-after-operations/solution.md) | Medium | Array, Hash Table, Math, Greedy | Count residues mod value, greedily build 0, 1, 2, ... |
| 2600 | [K Items With the Maximum Sum](easy/2600-k-items-with-the-maximum-sum/solution.md) | Easy | Math, Greedy | Greedy: ones, then zeros, then minus ones |
| 2601 | [Prime Subtraction Operation](medium/2601-prime-subtraction-operation/solution.md) | Medium | Array, Math, Binary Search, Greedy, Number Theory | Greedy: subtract the largest prime that keeps the array increasing |
| 2602 | [Minimum Operations to Make All Array Elements Equal](medium/2602-minimum-operations-to-make-all-array-elements-equal/solution.md) | Medium | Array, Binary Search, Sorting, Prefix Sum | Sort, prefix sums and binary search per query |
| 2603 | [Collect Coins in a Tree](hard/2603-collect-coins-in-a-tree/solution.md) · [▶ animation](hard/2603-collect-coins-in-a-tree/animation.html) | Hard | Array, Tree, Graph Theory, Topological Sort | Prune coinless leaves, then trim two leaf layers |
| 2605 | [Form Smallest Number From Two Digit Arrays](easy/2605-form-smallest-number-from-two-digit-arrays/solution.md) | Easy | Array, Hash Table, Enumeration | Common digit if any, otherwise the two minimum digits |
| 2606 | [Find the Substring With Maximum Cost](medium/2606-find-the-substring-with-maximum-cost/solution.md) | Medium | Array, Hash Table, String, Dynamic Programming | Kadane's maximum subarray over character values |
| 2607 | [Make K-Subarray Sums Equal](medium/2607-make-k-subarray-sums-equal/solution.md) | Medium | Array, Math, Greedy, Sorting, Number Theory | Split into gcd(n, k) cyclic classes, move each to its median |
| 2608 | [Shortest Cycle in a Graph](hard/2608-shortest-cycle-in-a-graph/solution.md) · [▶ animation](hard/2608-shortest-cycle-in-a-graph/animation.html) | Hard | Breadth-First Search, Graph Theory | BFS from every vertex; a non-tree edge closes a cycle |
| 2609 | [Find the Longest Balanced Substring of a Binary String](easy/2609-find-the-longest-balanced-substring-of-a-binary-string/solution.md) | Easy | String | Scan runs of zeros followed by ones |
| 2610 | [Convert an Array Into a 2D Array With Conditions](medium/2610-convert-an-array-into-a-2d-array-with-conditions/solution.md) | Medium | Array, Hash Table | Counting: the k-th copy of a value goes to row k |
| 2611 | [Mice and Cheese](medium/2611-mice-and-cheese/solution.md) | Medium | Array, Greedy, Sorting, Heap (Priority Queue) | Give mouse 2 everything, then switch the k largest differences |
| 2612 | [Minimum Reverse Operations](hard/2612-minimum-reverse-operations/solution.md) · [▶ animation](hard/2612-minimum-reverse-operations/animation.html) | Hard | Array, Hash Table, Breadth-First Search, Union-Find, Ordered Set | BFS with next-unvisited pointers per parity |
| 2614 | [Prime In Diagonal](easy/2614-prime-in-diagonal/solution.md) | Easy | Array, Math, Matrix, Number Theory | Trial division on both diagonals |
| 2615 | [Sum of Distances](medium/2615-sum-of-distances/solution.md) | Medium | Array, Hash Table, Prefix Sum | Group indices by value, prefix sums of indices |
| 2616 | [Minimize the Maximum Difference of Pairs](medium/2616-minimize-the-maximum-difference-of-pairs/solution.md) | Medium | Array, Binary Search, Dynamic Programming, Greedy, Sorting | Binary search on the answer with greedy adjacent pairing |
| 2617 | [Minimum Number of Visited Cells in a Grid](hard/2617-minimum-number-of-visited-cells-in-a-grid/solution.md) · [▶ animation](hard/2617-minimum-number-of-visited-cells-in-a-grid/animation.html) | Hard | Array, Dynamic Programming, Stack, Breadth-First Search, Union-Find, Heap (Priority Queue), Matrix, Monotonic Stack | BFS with per-row and per-column union-find to skip reached cells |
| 2639 | [Find the Width of Columns of a Grid](easy/2639-find-the-width-of-columns-of-a-grid/solution.md) | Easy | Array, Matrix | Column-wise maximum of string lengths |
| 2640 | [Find the Score of All Prefixes of an Array](medium/2640-find-the-score-of-all-prefixes-of-an-array/solution.md) | Medium | Array, Prefix Sum | Running prefix maximum and running sum |
| 2641 | [Cousins in Binary Tree II](medium/2641-cousins-in-binary-tree-ii/solution.md) | Medium | Hash Table, Tree, Depth-First Search, Breadth-First Search, Binary Tree | Level-order BFS: next-level sum minus sibling sum |
| 2642 | [Design Graph With Shortest Path Calculator](hard/2642-design-graph-with-shortest-path-calculator/solution.md) · [▶ animation](hard/2642-design-graph-with-shortest-path-calculator/animation.html) | Hard | Graph Theory, Design, Heap (Priority Queue), Shortest Path | Adjacency list with Dijkstra per query |
| 2643 | [Row With Maximum Ones](easy/2643-row-with-maximum-ones/solution.md) | Easy | Array, Matrix | Count ones per row, keep the first maximum |
| 2644 | [Find the Maximum Divisibility Score](easy/2644-find-the-maximum-divisibility-score/solution.md) | Easy | Array | Brute-force count per divisor with tie-break |
| 2645 | [Minimum Additions to Make Valid String](medium/2645-minimum-additions-to-make-valid-string/solution.md) | Medium | String, Dynamic Programming, Stack, Greedy | Count "abc" blocks by counting non-increasing steps |
| 2646 | [Minimize the Total Price of the Trips](hard/2646-minimize-the-total-price-of-the-trips/solution.md) · [▶ animation](hard/2646-minimize-the-total-price-of-the-trips/animation.html) | Hard | Array, Dynamic Programming, Tree, Depth-First Search, Graph Theory | Count node usage along trip paths, then tree DP with halve/keep states |
| 2651 | [Calculate Delayed Arrival Time](easy/2651-calculate-delayed-arrival-time/solution.md) | Easy | Math | Modulo 24 arithmetic |
| 2652 | [Sum Multiples](easy/2652-sum-multiples/solution.md) | Easy | Math | Inclusion-exclusion with arithmetic series |
| 2653 | [Sliding Subarray Beauty](medium/2653-sliding-subarray-beauty/solution.md) | Medium | Array, Hash Table, Sliding Window | Sliding window with a counting array over the small value range |
| 2654 | [Minimum Number of Operations to Make All Array Elements Equal to 1](medium/2654-minimum-number-of-operations-to-make-all-array-elements-equal-to-1/solution.md) | Medium | Array, Math, Number Theory, Euclidean Algorithm, Greatest Common Divisor | Count ones, else shortest subarray with GCD 1 |
| 2656 | [Maximum Sum With Exactly K Elements](easy/2656-maximum-sum-with-exactly-k-elements/solution.md) | Easy | Array, Greedy | Greedy: always take the maximum (arithmetic series) |
| 2657 | [Find the Prefix Common Array of Two Arrays](medium/2657-find-the-prefix-common-array-of-two-arrays/solution.md) | Medium | Array, Hash Table, Bit Manipulation | Counting seen values in one pass |
| 2658 | [Maximum Number of Fish in a Grid](medium/2658-maximum-number-of-fish-in-a-grid/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix | Flood fill (iterative DFS) summing each water component |
| 2659 | [Make Array Empty](hard/2659-make-array-empty/solution.md) · [▶ animation](hard/2659-make-array-empty/animation.html) | Hard | Array, Binary Search, Greedy, Binary Indexed Tree, Segment Tree, Sorting, Ordered Set | Sort positions by value; count wrap-arounds |
| 2660 | [Determine the Winner of a Bowling Game](easy/2660-determine-the-winner-of-a-bowling-game/solution.md) | Easy | Array, Simulation | Simulation with a look-back of two turns |
| 2661 | [First Completely Painted Row or Column](medium/2661-first-completely-painted-row-or-column/solution.md) | Medium | Array, Hash Table, Matrix | Position lookup plus row/column counters |
| 2662 | [Minimum Cost of a Path With Special Roads](medium/2662-minimum-cost-of-a-path-with-special-roads/solution.md) | Medium | Array, Graph Theory, Heap (Priority Queue), Shortest Path | Dense Dijkstra over the start and the road endpoints |
| 2663 | [Lexicographically Smallest Beautiful String](hard/2663-lexicographically-smallest-beautiful-string/solution.md) · [▶ animation](hard/2663-lexicographically-smallest-beautiful-string/animation.html) | Hard | String, Greedy | Greedy: bump the rightmost possible character, refill with the smallest letters |
| 2670 | [Find the Distinct Difference Array](easy/2670-find-the-distinct-difference-array/solution.md) | Easy | Array, Hash Table | Prefix and suffix distinct counts with sets |
| 2671 | [Frequency Tracker](medium/2671-frequency-tracker/solution.md) | Medium | Hash Table, Design | Two hash maps: value counts and counts of counts |
| 2672 | [Number of Adjacent Elements With the Same Color](medium/2672-number-of-adjacent-elements-with-the-same-color/solution.md) | Medium | Array | Incremental counting: update only the two neighbouring pairs |
| 2673 | [Make Costs of Paths Equal in a Binary Tree](medium/2673-make-costs-of-paths-equal-in-a-binary-tree/solution.md) | Medium | Array, Dynamic Programming, Greedy, Tree, Binary Tree | Bottom-up greedy: level each sibling pair |
| 2678 | [Number of Senior Citizens](easy/2678-number-of-senior-citizens/solution.md) | Easy | Array, String | Parse fixed-position digits |
| 2679 | [Sum in a Matrix](medium/2679-sum-in-a-matrix/solution.md) | Medium | Array, Sorting, Heap (Priority Queue), Matrix, Simulation | Sort each row, then take column maxima |
| 2680 | [Maximum OR](medium/2680-maximum-or/solution.md) | Medium | Array, Greedy, Bit Manipulation, Prefix Sum | Greedy: all doublings on one element, prefix and suffix OR |
| 2681 | [Power of Heroes](hard/2681-power-of-heroes/solution.md) · [▶ animation](hard/2681-power-of-heroes/animation.html) | Hard | Array, Math, Dynamic Programming, Sorting, Prefix Sum | Sort, fix the maximum, running weighted sum of minima |
| 2682 | [Find the Losers of the Circular Game](easy/2682-find-the-losers-of-the-circular-game/solution.md) | Easy | Array, Hash Table, Simulation | Simulation with a visited array |
| 2683 | [Neighboring Bitwise XOR](medium/2683-neighboring-bitwise-xor/solution.md) | Medium | Array, Bit Manipulation | XOR of all values must be zero |
| 2684 | [Maximum Number of Moves in a Grid](medium/2684-maximum-number-of-moves-in-a-grid/solution.md) | Medium | Array, Dynamic Programming, Matrix | Column-by-column reachability DP |
| 2685 | [Count the Number of Complete Components](medium/2685-count-the-number-of-complete-components/solution.md) | Medium | Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Union-Find, compare edge count with v(v-1)/2 |
| 2696 | [Minimum String Length After Removing Substrings](easy/2696-minimum-string-length-after-removing-substrings/solution.md) | Easy | String, Stack, Simulation | Stack cancels matching pairs |
| 2697 | [Lexicographically Smallest Palindrome](easy/2697-lexicographically-smallest-palindrome/solution.md) | Easy | Two Pointers, String, Greedy | Two pointers, keep the smaller letter of each pair |
| 2698 | [Find the Punishment Number of an Integer](medium/2698-find-the-punishment-number-of-an-integer/solution.md) | Medium | Math, Backtracking | Backtracking over digit splits of i squared |
| 2699 | [Modify Graph Edge Weights](hard/2699-modify-graph-edge-weights/solution.md) · [▶ animation](hard/2699-modify-graph-edge-weights/animation.html) | Hard | Graph Theory, Heap (Priority Queue), Shortest Path | Two Dijkstra passes, raising free edges on the fly |
| 2706 | [Buy Two Chocolates](easy/2706-buy-two-chocolates/solution.md) | Easy | Array, Greedy, Sorting | One pass for the two smallest values |
| 2707 | [Extra Characters in a String](medium/2707-extra-characters-in-a-string/solution.md) | Medium | Array, Hash Table, String, Dynamic Programming, Trie | Suffix DP over a word set: skip a character or jump over a matching word |
| 2708 | [Maximum Strength of a Group](medium/2708-maximum-strength-of-a-group/solution.md) | Medium | Array, Dynamic Programming, Backtracking, Greedy, Bit Manipulation, Sorting, Enumeration | Greedy product: drop zeros and the negative closest to zero when negatives are odd |
| 2709 | [Greatest Common Divisor Traversal](hard/2709-greatest-common-divisor-traversal/solution.md) · [▶ animation](hard/2709-greatest-common-divisor-traversal/animation.html) | Hard | Array, Math, Union-Find, Number Theory, Prime Factorization, Euclidean Algorithm, Greatest Common Divisor | Union-find joining each index with its prime factors (smallest-prime-factor sieve) |
| 2710 | [Remove Trailing Zeros From a String](easy/2710-remove-trailing-zeros-from-a-string/solution.md) | Easy | String | Scan from the end past the zeros |
| 2711 | [Difference of Number of Distinct Values on Diagonals](medium/2711-difference-of-number-of-distinct-values-on-diagonals/solution.md) | Medium | Array, Hash Table, Matrix | Walk each diagonal twice with a set: prefix and suffix distinct counts |
| 2712 | [Minimum Cost to Make All Characters Equal](medium/2712-minimum-cost-to-make-all-characters-equal/solution.md) | Medium | String, Dynamic Programming, Greedy | Greedy: each boundary costs min(i, n - i) |
| 2713 | [Maximum Strictly Increasing Cells in a Matrix](hard/2713-maximum-strictly-increasing-cells-in-a-matrix/solution.md) · [▶ animation](hard/2713-maximum-strictly-increasing-cells-in-a-matrix/animation.html) | Hard | Array, Hash Table, Binary Search, Dynamic Programming, Memoization, Sorting, Matrix, Ordered Set | Sort values, process equal-value groups with best-per-row and best-per-column |
| 2716 | [Minimize String Length](easy/2716-minimize-string-length/solution.md) | Easy | Hash Table, String | Count distinct characters with a set |
| 2717 | [Semi-Ordered Permutation](easy/2717-semi-ordered-permutation/solution.md) | Easy | Array, Simulation | Find positions of 1 and n; subtract one swap when they cross |
| 2718 | [Sum of Matrix After Queries](medium/2718-sum-of-matrix-after-queries/solution.md) | Medium | Array, Hash Table | Process queries backwards, counting untouched rows and columns |
| 2719 | [Count of Integers](hard/2719-count-of-integers/solution.md) · [▶ animation](hard/2719-count-of-integers/animation.html) | Hard | Math, String, Dynamic Programming | Digit DP: count(num2) - count(num1) plus a check of num1 |
| 2729 | [Check if The Number is Fascinating](easy/2729-check-if-the-number-is-fascinating/solution.md) | Easy | Hash Table, Math | Concatenate n, 2n, 3n and check the digits 1-9 appear once |
| 2730 | [Find the Longest Semi-Repetitive Substring](medium/2730-find-the-longest-semi-repetitive-substring/solution.md) | Medium | String, Sliding Window | Sliding window allowing one equal adjacent pair |
| 2731 | [Movement of Robots](medium/2731-movement-of-robots/solution.md) | Medium | Array, Brainteaser, Sorting, Prefix Sum | Collisions as pass-through, then sorted prefix sums of pairwise distances |
| 2732 | [Find a Good Subset of the Matrix](hard/2732-find-a-good-subset-of-the-matrix/solution.md) · [▶ animation](hard/2732-find-a-good-subset-of-the-matrix/animation.html) | Hard | Array, Hash Table, Bit Manipulation, Matrix | Row bitmasks: an all-zero row or two disjoint masks |
| 2733 | [Neither Minimum nor Maximum](easy/2733-neither-minimum-nor-maximum/solution.md) | Easy | Array, Sorting | Median of the first three elements |
| 2734 | [Lexicographically Smallest String After Substring Operation](medium/2734-lexicographically-smallest-string-after-substring-operation/solution.md) | Medium | String, Greedy | Greedy: decrement the first run of non-'a' letters |
| 2735 | [Collecting Chocolates](medium/2735-collecting-chocolates/solution.md) | Medium | Array, Enumeration | Enumerate the rotation count with running minimums |
| 2736 | [Maximum Sum Queries](hard/2736-maximum-sum-queries/solution.md) · [▶ animation](hard/2736-maximum-sum-queries/animation.html) | Hard | Array, Binary Search, Stack, Binary Indexed Tree, Segment Tree, Sorting, Monotonic Stack | Offline queries sorted by x with a monotonic stack and binary search |
| 2739 | [Total Distance Traveled](easy/2739-total-distance-traveled/solution.md) | Easy | Math, Simulation | Simulate in steps of five litres |
| 2740 | [Find the Value of the Partition](medium/2740-find-the-value-of-the-partition/solution.md) | Medium | Array, Sorting | Sort and take the smallest adjacent gap |
| 2741 | [Special Permutations](medium/2741-special-permutations/solution.md) | Medium | Array, Dynamic Programming, Bit Manipulation, Bitmask | Bitmask DP over (used set, last element) |
| 2742 | [Painting the Walls](hard/2742-painting-the-walls/solution.md) · [▶ animation](hard/2742-painting-the-walls/animation.html) | Hard | Array, Dynamic Programming | 0/1 knapsack on walls covered |
| 2744 | [Find Maximum Number of String Pairs](easy/2744-find-maximum-number-of-string-pairs/solution.md) | Easy | Array, Hash Table, String, Simulation | Hash set of words seen, look up each reversal |
| 2745 | [Construct the Longest New String](medium/2745-construct-the-longest-new-string/solution.md) | Medium | Math, Dynamic Programming, Greedy, Brainteaser | Closed-form count: alternate AA/BB, append all AB |
| 2746 | [Decremental String Concatenation](medium/2746-decremental-string-concatenation/solution.md) | Medium | Array, String, Dynamic Programming | DP over the first and last letter of the built string |
| 2747 | [Count Zero Request Servers](medium/2747-count-zero-request-servers/solution.md) | Medium | Array, Hash Table, Sliding Window, Sorting | Offline queries with a sliding time window |
| 2748 | [Number of Beautiful Pairs](easy/2748-number-of-beautiful-pairs/solution.md) | Easy | Array, Hash Table, Math, Counting, Number Theory | Count leading digits seen so far, check gcd against the last digit |
| 2749 | [Minimum Operations to Make the Integer Zero](medium/2749-minimum-operations-to-make-the-integer-zero/solution.md) | Medium | Bit Manipulation, Brainteaser, Enumeration | Enumerate the number of operations, check popcount bounds |
| 2750 | [Ways to Split Array Into Good Subarrays](medium/2750-ways-to-split-array-into-good-subarrays/solution.md) | Medium | Array, Math, Dynamic Programming | Multiply the gaps between consecutive ones |
| 2751 | [Robot Collisions](hard/2751-robot-collisions/solution.md) · [▶ animation](hard/2751-robot-collisions/animation.html) | Hard | Array, Stack, Sorting, Simulation | Sort by position, stack of right-moving robots |
| 2760 | [Longest Even Odd Subarray With Threshold](easy/2760-longest-even-odd-subarray-with-threshold/solution.md) | Easy | Array, Sliding Window | One pass tracking the valid run ending here |
| 2761 | [Prime Pairs With Target Sum](medium/2761-prime-pairs-with-target-sum/solution.md) | Medium | Array, Math, Enumeration, Number Theory | Sieve of Eratosthenes, then scan x up to n/2 |
| 2762 | [Continuous Subarrays](medium/2762-continuous-subarrays/solution.md) | Medium | Array, Queue, Sliding Window, Heap (Priority Queue), Ordered Set, Monotonic Queue | Sliding window with monotonic max and min deques |
| 2763 | [Sum of Imbalance Numbers of All Subarrays](hard/2763-sum-of-imbalance-numbers-of-all-subarrays/solution.md) · [▶ animation](hard/2763-sum-of-imbalance-numbers-of-all-subarrays/animation.html) | Hard | Array, Hash Table, Enumeration | Extend each start, count runs of consecutive values incrementally |
| 2765 | [Longest Alternating Subarray](easy/2765-longest-alternating-subarray/solution.md) | Easy | Array, Enumeration | Linear scan over maximal +1/-1 runs |
| 2766 | [Relocate Marbles](medium/2766-relocate-marbles/solution.md) | Medium | Array, Hash Table, Sorting, Simulation | Hash set of occupied positions |
| 2767 | [Partition String Into Minimum Beautiful Substrings](medium/2767-partition-string-into-minimum-beautiful-substrings/solution.md) | Medium | Hash Table, String, Dynamic Programming, Backtracking | DP over cut positions with a set of powers |
| 2768 | [Number of Black Blocks](medium/2768-number-of-black-blocks/solution.md) | Medium | Array, Hash Table, Enumeration | Hash map over the 2x2 blocks each black cell touches |
| 2769 | [Find the Maximum Achievable Number](easy/2769-find-the-maximum-achievable-number/solution.md) | Easy | Math | Math: the gap closes by 2 per step |
| 2770 | [Maximum Number of Jumps to Reach the Last Index](medium/2770-maximum-number-of-jumps-to-reach-the-last-index/solution.md) | Medium | Array, Dynamic Programming | Longest path DP over forward jumps |
| 2771 | [Longest Non-decreasing Subarray From Two Arrays](medium/2771-longest-non-decreasing-subarray-from-two-arrays/solution.md) | Medium | Array, Dynamic Programming | Two-state DP over the last pick |
| 2772 | [Apply Operations to Make All Array Elements Equal to Zero](medium/2772-apply-operations-to-make-all-array-elements-equal-to-zero/solution.md) | Medium | Array, Prefix Sum | Greedy with a difference array |
| 2778 | [Sum of Squares of Special Elements](easy/2778-sum-of-squares-of-special-elements/solution.md) | Easy | Array, Enumeration | Enumerate the divisors of n |
| 2779 | [Maximum Beauty of an Array After Applying Operation](medium/2779-maximum-beauty-of-an-array-after-applying-operation/solution.md) | Medium | Array, Binary Search, Sliding Window, Sorting | Sort and sliding window of width 2k |
| 2780 | [Minimum Index of a Valid Split](medium/2780-minimum-index-of-a-valid-split/solution.md) | Medium | Array, Hash Table, Sorting | Majority vote and a prefix count sweep |
| 2781 | [Length of the Longest Valid Substring](hard/2781-length-of-the-longest-valid-substring/solution.md) · [▶ animation](hard/2781-length-of-the-longest-valid-substring/animation.html) | Hard | Array, Hash Table, String, Sliding Window | Sliding window with a hash set of short suffixes |
| 2784 | [Check if Array is Good](easy/2784-check-if-array-is-good/solution.md) | Easy | Array, Hash Table, Sorting | Counting with the length fixing the maximum |
| 2785 | [Sort Vowels in a String](medium/2785-sort-vowels-in-a-string/solution.md) | Medium | String, Sorting | Extract, sort and write back into the vowel slots |
| 2786 | [Visit Array Positions to Maximize Score](medium/2786-visit-array-positions-to-maximize-score/solution.md) | Medium | Array, Dynamic Programming | DP keeping the best score per parity of the last value |
| 2787 | [Ways to Express an Integer as Sum of Powers](medium/2787-ways-to-express-an-integer-as-sum-of-powers/solution.md) | Medium | Dynamic Programming | 0/1 knapsack counting over the powers |
| 2788 | [Split Strings by Separator](easy/2788-split-strings-by-separator/solution.md) | Easy | Array, String | Split each string and drop empty pieces |
| 2789 | [Largest Element in an Array after Merge Operations](medium/2789-largest-element-in-an-array-after-merge-operations/solution.md) | Medium | Array, Greedy | Greedy right-to-left accumulation |
| 2790 | [Maximum Number of Groups With Increasing Length](hard/2790-maximum-number-of-groups-with-increasing-length/solution.md) · [▶ animation](hard/2790-maximum-number-of-groups-with-increasing-length/animation.html) | Hard | Array, Math, Binary Search, Greedy, Sorting | Sort and compare prefix sums with triangular numbers |
| 2791 | [Count Paths That Can Form a Palindrome in a Tree](hard/2791-count-paths-that-can-form-a-palindrome-in-a-tree/solution.md) · [▶ animation](hard/2791-count-paths-that-can-form-a-palindrome-in-a-tree/animation.html) | Hard | Hash Table, Bit Manipulation, Tree, Depth-First Search | Root-to-node parity bitmasks counted in a hash map |
| 2798 | [Number of Employees Who Met the Target](easy/2798-number-of-employees-who-met-the-target/solution.md) | Easy | Array | Single pass count |
| 2799 | [Count Complete Subarrays in an Array](medium/2799-count-complete-subarrays-in-an-array/solution.md) | Medium | Array, Hash Table, Sliding Window | Sliding window counting valid start positions |
| 2800 | [Shortest String That Contains Three Strings](medium/2800-shortest-string-that-contains-three-strings/solution.md) | Medium | String, Greedy, Enumeration | Try all 6 orders, merging with maximum overlap |
| 2801 | [Count Stepping Numbers in Range](hard/2801-count-stepping-numbers-in-range/solution.md) · [▶ animation](hard/2801-count-stepping-numbers-in-range/animation.html) | Hard | String, Dynamic Programming | Digit DP on (previous digit, tight, started), count(high) - count(low) |
| 2806 | [Account Balance After Rounded Purchase](easy/2806-account-balance-after-rounded-purchase/solution.md) | Easy | Math | Round half up to a multiple of 10 with integer division |
| 2807 | [Insert Greatest Common Divisors in Linked List](medium/2807-insert-greatest-common-divisors-in-linked-list/solution.md) | Medium | Linked List, Math, Number Theory | Single pass splicing a GCD node between neighbours |
| 2808 | [Minimum Seconds to Equalize a Circular Array](medium/2808-minimum-seconds-to-equalize-a-circular-array/solution.md) | Medium | Array, Hash Table | Largest circular gap between equal values, halved |
| 2809 | [Minimum Time to Make Array Sum At Most x](hard/2809-minimum-time-to-make-array-sum-at-most-x/solution.md) · [▶ animation](hard/2809-minimum-time-to-make-array-sum-at-most-x/animation.html) | Hard | Array, Dynamic Programming, Sorting | Sort by growth rate, then knapsack-style DP on number of resets |
| 2810 | [Faulty Keyboard](easy/2810-faulty-keyboard/solution.md) | Easy | String, Simulation | Lazy reversal: double-ended buffer plus a direction flag |
| 2811 | [Check if it is Possible to Split Array](medium/2811-check-if-it-is-possible-to-split-array/solution.md) | Medium | Array, Dynamic Programming, Greedy | Greedy observation: some adjacent pair must reach m |
| 2812 | [Find the Safest Path in a Grid](medium/2812-find-the-safest-path-in-a-grid/solution.md) | Medium | Array, Binary Search, Breadth-First Search, Union-Find, Heap (Priority Queue), Matrix | Multi-source BFS, then union-find opening cells by decreasing distance |
| 2813 | [Maximum Elegance of a K-Length Subsequence](hard/2813-maximum-elegance-of-a-k-length-subsequence/solution.md) · [▶ animation](hard/2813-maximum-elegance-of-a-k-length-subsequence/animation.html) | Hard | Array, Hash Table, Stack, Greedy, Sorting, Heap (Priority Queue) | Greedy top-k by profit, then swap cheapest duplicates for new categories |
| 2815 | [Max Pair Sum in an Array](easy/2815-max-pair-sum-in-an-array/solution.md) | Easy | Array, Hash Table | Bucket by largest digit, keep the best value per bucket |
| 2816 | [Double a Number Represented as a Linked List](medium/2816-double-a-number-represented-as-a-linked-list/solution.md) | Medium | Linked List, Math, Stack | Look-ahead carry: next digit >= 5 adds one |
| 2817 | [Minimum Absolute Difference Between Elements With Constraint](medium/2817-minimum-absolute-difference-between-elements-with-constraint/solution.md) | Medium | Array, Binary Search, Ordered Set | Ordered set (Fenwick tree over ranks) with predecessor/successor queries |
| 2818 | [Apply Operations to Maximize Score](hard/2818-apply-operations-to-maximize-score/solution.md) · [▶ animation](hard/2818-apply-operations-to-maximize-score/animation.html) | Hard | Array, Math, Stack, Greedy, Sorting, Monotonic Stack, Number Theory | Prime-factor sieve, monotonic stack for subarray counts, greedy by value with fast power |
| 2824 | [Count Pairs Whose Sum is Less than Target](easy/2824-count-pairs-whose-sum-is-less-than-target/solution.md) | Easy | Array, Two Pointers, Binary Search, Sorting | Sort, then two pointers counting pairs in bulk |
| 2825 | [Make String a Subsequence Using Cyclic Increments](medium/2825-make-string-a-subsequence-using-cyclic-increments/solution.md) | Medium | Two Pointers, String | Greedy two-pointer subsequence matching |
| 2826 | [Sorting Three Groups](medium/2826-sorting-three-groups/solution.md) | Medium | Array, Binary Search, Dynamic Programming | DP over the last kept value (1, 2 or 3) |
| 2827 | [Number of Beautiful Integers in the Range](hard/2827-number-of-beautiful-integers-in-the-range/solution.md) · [▶ animation](hard/2827-number-of-beautiful-integers-in-the-range/animation.html) | Hard | Math, Dynamic Programming | Digit DP over (position, even-odd balance, remainder) |
| 2828 | [Check if a String Is an Acronym of Words](easy/2828-check-if-a-string-is-an-acronym-of-words/solution.md) | Easy | Array, String | Length check, then compare first letters |
| 2829 | [Determine the Minimum Sum of a k-avoiding Array](medium/2829-determine-the-minimum-sum-of-a-k-avoiding-array/solution.md) | Medium | Math, Greedy | Greedy smallest values, closed-form sum |
| 2830 | [Maximize the Profit as the Salesman](medium/2830-maximize-the-profit-as-the-salesman/solution.md) | Medium | Array, Hash Table, Binary Search, Dynamic Programming, Sorting | Weighted interval scheduling DP, offers grouped by end |
| 2831 | [Find the Longest Equal Subarray](medium/2831-find-the-longest-equal-subarray/solution.md) | Medium | Array, Hash Table, Binary Search, Sliding Window | Sliding window over each value's index list |
| 2833 | [Furthest Point From Origin](easy/2833-furthest-point-from-origin/solution.md) | Easy | String, Counting | Count L, R and wildcards; wildcards follow the majority |
| 2834 | [Find the Minimum Possible Sum of a Beautiful Array](medium/2834-find-the-minimum-possible-sum-of-a-beautiful-array/solution.md) | Medium | Math, Greedy | Greedy smallest values, closed-form sum modulo 1e9+7 |
| 2835 | [Minimum Operations to Form Subsequence With Target Sum](hard/2835-minimum-operations-to-form-subsequence-with-target-sum/solution.md) · [▶ animation](hard/2835-minimum-operations-to-form-subsequence-with-target-sum/animation.html) | Hard | Array, Greedy, Bit Manipulation | Greedy over target bits from low to high, carrying spare powers up |
| 2836 | [Maximize Value of Function in a Ball Passing Game](hard/2836-maximize-value-of-function-in-a-ball-passing-game/solution.md) · [▶ animation](hard/2836-maximize-value-of-function-in-a-ball-passing-game/animation.html) | Hard | Array, Dynamic Programming, Bit Manipulation | Binary lifting: jump and sum tables doubled per bit of k |
| 2839 | [Check if Strings Can be Made Equal With Operations I](easy/2839-check-if-strings-can-be-made-equal-with-operations-i/solution.md) | Easy | String | Compare the even and odd index pairs |
| 2840 | [Check if Strings Can be Made Equal With Operations II](medium/2840-check-if-strings-can-be-made-equal-with-operations-ii/solution.md) | Medium | Hash Table, String, Sorting | Letter counts per index parity |
| 2841 | [Maximum Sum of Almost Unique Subarray](medium/2841-maximum-sum-of-almost-unique-subarray/solution.md) | Medium | Array, Hash Table, Sliding Window | Fixed-size sliding window with a count map |
| 2842 | [Count K-Subsequences of a String With Maximum Beauty](hard/2842-count-k-subsequences-of-a-string-with-maximum-beauty/solution.md) · [▶ animation](hard/2842-count-k-subsequences-of-a-string-with-maximum-beauty/animation.html) | Hard | Hash Table, Math, String, Greedy, Sorting, Combinatorics, Fermat's Little Theorem | Greedy top-k frequencies with combinations |
| 2843 | [Count Symmetric Integers](easy/2843-count-symmetric-integers/solution.md) | Easy | Math, Enumeration | Enumerate and compare half digit sums |
| 2844 | [Minimum Operations to Make a Special Number](medium/2844-minimum-operations-to-make-a-special-number/solution.md) | Medium | Math, String, Greedy, Enumeration | Enumerate the four two-digit endings greedily |
| 2845 | [Count of Interesting Subarrays](medium/2845-count-of-interesting-subarrays/solution.md) | Medium | Array, Hash Table, Prefix Sum | Prefix count modulo with a hash map |
| 2846 | [Minimum Edge Weight Equilibrium Queries in a Tree](hard/2846-minimum-edge-weight-equilibrium-queries-in-a-tree/solution.md) · [▶ animation](hard/2846-minimum-edge-weight-equilibrium-queries-in-a-tree/animation.html) | Hard | Array, Dynamic Programming, Bit Manipulation, Tree, Depth-First Search | LCA with binary lifting and prefix weight counts |
| 2848 | [Points That Intersect With Cars](easy/2848-points-that-intersect-with-cars/solution.md) | Easy | Array, Hash Table, Prefix Sum | Difference array over the number line |
| 2849 | [Determine if a Cell Is Reachable at a Given Time](medium/2849-determine-if-a-cell-is-reachable-at-a-given-time/solution.md) | Medium | Math | Chebyshev distance with a zero-distance special case |
| 2850 | [Minimum Moves to Spread Stones Over Grid](medium/2850-minimum-moves-to-spread-stones-over-grid/solution.md) | Medium | Array, Dynamic Programming, Backtracking, Bit Manipulation, Matrix, Bitmask | Backtracking assignment of surplus stones to empty cells |
| 2851 | [String Transformation](hard/2851-string-transformation/solution.md) · [▶ animation](hard/2851-string-transformation/animation.html) | Hard | Math, String, Dynamic Programming, String Matching | KMP rotation matching plus closed-form rotation counting |
| 2855 | [Minimum Right Shifts to Sort the Array](easy/2855-minimum-right-shifts-to-sort-the-array/solution.md) | Easy | Array | Find the single descent of a rotated sorted array |
| 2856 | [Minimum Array Length After Pair Removals](medium/2856-minimum-array-length-after-pair-removals/solution.md) | Medium | Array, Hash Table, Two Pointers, Binary Search, Greedy, Counting | Majority count decides the leftover |
| 2857 | [Count Pairs of Points With Distance k](medium/2857-count-pairs-of-points-with-distance-k/solution.md) | Medium | Array, Hash Table, Bit Manipulation | Enumerate the split of k and look up the partner in a hash map |
| 2858 | [Minimum Edge Reversals So Every Node Is Reachable](hard/2858-minimum-edge-reversals-so-every-node-is-reachable/solution.md) · [▶ animation](hard/2858-minimum-edge-reversals-so-every-node-is-reachable/animation.html) | Hard | Dynamic Programming, Depth-First Search, Breadth-First Search, Graph Theory | Rerooting DP on a tree with 0/1 edge costs |
| 2859 | [Sum of Values at Indices With K Set Bits](easy/2859-sum-of-values-at-indices-with-k-set-bits/solution.md) | Easy | Array, Bit Manipulation | Popcount of each index |
| 2860 | [Happy Students](medium/2860-happy-students/solution.md) | Medium | Array, Sorting, Enumeration | Sort and enumerate the group size |
| 2861 | [Maximum Number of Alloys](medium/2861-maximum-number-of-alloys/solution.md) | Medium | Array, Binary Search | Binary search on the answer for each machine |
| 2862 | [Maximum Element-Sum of a Complete Subset of Indices](hard/2862-maximum-element-sum-of-a-complete-subset-of-indices/solution.md) · [▶ animation](hard/2862-maximum-element-sum-of-a-complete-subset-of-indices/animation.html) | Hard | Array, Math, Number Theory | Group indices by square-free part (s * j^2) |
| 2864 | [Maximum Odd Binary Number](easy/2864-maximum-odd-binary-number/solution.md) | Easy | Math, String, Greedy | Greedy: count the ones, keep one for the last bit |
| 2865 | [Beautiful Towers I](medium/2865-beautiful-towers-i/solution.md) | Medium | Array, Stack, Monotonic Stack | Try every peak, spread running minimums outward |
| 2866 | [Beautiful Towers II](medium/2866-beautiful-towers-ii/solution.md) | Medium | Array, Stack, Monotonic Stack | Monotonic stack for prefix and suffix mountain sums |
| 2867 | [Count Valid Paths in a Tree](hard/2867-count-valid-paths-in-a-tree/solution.md) · [▶ animation](hard/2867-count-valid-paths-in-a-tree/animation.html) | Hard | Math, Dynamic Programming, Tree, Depth-First Search, Number Theory, Primality Test, Sieve Theory, Prime Number Sieve | Sieve + union-find of non-prime components, count around each prime |
| 2869 | [Minimum Operations to Collect Elements](easy/2869-minimum-operations-to-collect-elements/solution.md) | Easy | Array, Hash Table, Bit Manipulation | Scan from the end with a set of collected values |
| 2870 | [Minimum Number of Operations to Make Array Empty](medium/2870-minimum-number-of-operations-to-make-array-empty/solution.md) | Medium | Array, Hash Table, Greedy, Counting | Count frequencies, ceil(count / 3) per value |
| 2871 | [Split Array Into Maximum Number of Subarrays](medium/2871-split-array-into-maximum-number-of-subarrays/solution.md) | Medium | Array, Greedy, Bit Manipulation | Greedy cut whenever the running AND hits zero |
| 2872 | [Maximum Number of K-Divisible Components](hard/2872-maximum-number-of-k-divisible-components/solution.md) · [▶ animation](hard/2872-maximum-number-of-k-divisible-components/animation.html) | Hard | Tree, Depth-First Search | Post-order subtree sums modulo k, cut when divisible |
| 2873 | [Maximum Value of an Ordered Triplet I](easy/2873-maximum-value-of-an-ordered-triplet-i/solution.md) | Easy | Array, Prefix Sum | One pass tracking best prefix max and best difference |
| 2874 | [Maximum Value of an Ordered Triplet II](medium/2874-maximum-value-of-an-ordered-triplet-ii/solution.md) | Medium | Array, Prefix Sum | One pass tracking best prefix max and best difference |
| 2875 | [Minimum Size Subarray in Infinite Array](medium/2875-minimum-size-subarray-in-infinite-array/solution.md) | Medium | Array, Hash Table, Sliding Window, Prefix Sum | Whole copies plus a sliding window over the doubled array |
| 2876 | [Count Visited Nodes in a Directed Graph](hard/2876-count-visited-nodes-in-a-directed-graph/solution.md) · [▶ animation](hard/2876-count-visited-nodes-in-a-directed-graph/animation.html) | Hard | Dynamic Programming, Depth-First Search, Graph Theory, Topological Sort, Memoization, Kosaraju's Algorithm, Tarjan's SCC Algorithm | Kahn peeling to find cycles, then DP back along the order |
| 2894 | [Divisible and Non-divisible Sums Difference](easy/2894-divisible-and-non-divisible-sums-difference/solution.md) | Easy | Math | Arithmetic series: total minus twice the multiples |
| 2895 | [Minimum Processing Time](medium/2895-minimum-processing-time/solution.md) | Medium | Array, Greedy, Sorting | Sort both, pair earliest processor with longest tasks |
| 2896 | [Apply Operations to Make Two Strings Equal](medium/2896-apply-operations-to-make-two-strings-equal/solution.md) | Medium | String, Dynamic Programming | DP over mismatch positions with half-cost x |
| 2897 | [Apply Operations on Array to Maximize Sum of Squares](hard/2897-apply-operations-on-array-to-maximize-sum-of-squares/solution.md) · [▶ animation](hard/2897-apply-operations-on-array-to-maximize-sum-of-squares/animation.html) | Hard | Array, Hash Table, Greedy, Bit Manipulation | Count bits per position, greedily rebuild k largest numbers |
| 2899 | [Last Visited Integers](easy/2899-last-visited-integers/solution.md) | Easy | Array, Simulation | Simulation with a run counter |
| 2900 | [Longest Unequal Adjacent Groups Subsequence I](easy/2900-longest-unequal-adjacent-groups-subsequence-i/solution.md) | Easy | Array, String, Dynamic Programming, Greedy | Greedy: one word per run of equal groups |
| 2901 | [Longest Unequal Adjacent Groups Subsequence II](medium/2901-longest-unequal-adjacent-groups-subsequence-ii/solution.md) | Medium | Array, String, Dynamic Programming | LIS-style DP with parent pointers |
| 2902 | [Count of Sub-Multisets With Bounded Sum](hard/2902-count-of-sub-multisets-with-bounded-sum/solution.md) · [▶ animation](hard/2902-count-of-sub-multisets-with-bounded-sum/animation.html) | Hard | Array, Hash Table, Dynamic Programming, Sliding Window, Knapsack Problem, Multiple Knapsack | Bounded knapsack DP with sliding window sums |
| 2903 | [Find Indices With Index and Value Difference I](easy/2903-find-indices-with-index-and-value-difference-i/solution.md) | Easy | Array, Two Pointers | Sliding gap with running min/max index |
| 2904 | [Shortest and Lexicographically Smallest Beautiful String](medium/2904-shortest-and-lexicographically-smallest-beautiful-string/solution.md) | Medium | String, Sliding Window | Sliding window trimmed to start at a one |
| 2905 | [Find Indices With Index and Value Difference II](medium/2905-find-indices-with-index-and-value-difference-ii/solution.md) | Medium | Array, Two Pointers | Sliding gap with running min/max index |
| 2906 | [Construct Product Matrix](medium/2906-construct-product-matrix/solution.md) | Medium | Array, Matrix, Prefix Sum | Prefix and suffix products over the flattened grid |
| 2908 | [Minimum Sum of Mountain Triplets I](easy/2908-minimum-sum-of-mountain-triplets-i/solution.md) | Easy | Array | Fix the peak, take the smallest value on each side |
| 2909 | [Minimum Sum of Mountain Triplets II](medium/2909-minimum-sum-of-mountain-triplets-ii/solution.md) | Medium | Array, Prefix Sum | Prefix and suffix minimums around each peak |
| 2910 | [Minimum Number of Groups to Create a Valid Assignment](medium/2910-minimum-number-of-groups-to-create-a-valid-assignment/solution.md) | Medium | Array, Hash Table, Greedy | Try group sizes from the smallest frequency down |
| 2911 | [Minimum Changes to Make K Semi-palindromes](hard/2911-minimum-changes-to-make-k-semi-palindromes/solution.md) · [▶ animation](hard/2911-minimum-changes-to-make-k-semi-palindromes/animation.html) | Hard | Two Pointers, String, Dynamic Programming | Divisor cost table plus partition DP |
| 2913 | [Subarrays Distinct Element Sum of Squares I](easy/2913-subarrays-distinct-element-sum-of-squares-i/solution.md) | Easy | Array, Hash Table, Binary Indexed Tree, Segment Tree | Brute force over all subarrays with a set |
| 2914 | [Minimum Number of Changes to Make Binary String Beautiful](medium/2914-minimum-number-of-changes-to-make-binary-string-beautiful/solution.md) | Medium | String | Count mismatched aligned pairs |
| 2915 | [Length of the Longest Subsequence That Sums to Target](medium/2915-length-of-the-longest-subsequence-that-sums-to-target/solution.md) | Medium | Array, Dynamic Programming, Knapsack Problem, 0-1 Knapsack | 0/1 knapsack DP on the sum |
| 2916 | [Subarrays Distinct Element Sum of Squares II](hard/2916-subarrays-distinct-element-sum-of-squares-ii/solution.md) · [▶ animation](hard/2916-subarrays-distinct-element-sum-of-squares-ii/animation.html) | Hard | Array, Hash Table, Binary Indexed Tree, Segment Tree | Sweep the right end with range-add range-sum Fenwick trees |
| 2917 | [Find the K-or of an Array](easy/2917-find-the-k-or-of-an-array/solution.md) | Easy | Array, Bit Manipulation | Count set bits per position |
| 2918 | [Minimum Equal Sum of Two Arrays After Replacing Zeros](medium/2918-minimum-equal-sum-of-two-arrays-after-replacing-zeros/solution.md) | Medium | Array, Greedy | Compare minimum sums with zeros set to 1 |
| 2919 | [Minimum Increment Operations to Make Array Beautiful](medium/2919-minimum-increment-operations-to-make-array-beautiful/solution.md) | Medium | Array, Dynamic Programming | Rolling DP over the last raised index |
| 2920 | [Maximum Points After Collecting Coins From All Nodes](hard/2920-maximum-points-after-collecting-coins-from-all-nodes/solution.md) · [▶ animation](hard/2920-maximum-points-after-collecting-coins-from-all-nodes/animation.html) | Hard | Array, Dynamic Programming, Bit Manipulation, Tree, Depth-First Search, Memoization, DP on Trees | Tree DP over (node, halvings so far), capped at 14 |
| 2923 | [Find Champion I](easy/2923-find-champion-i/solution.md) | Easy | Array, Matrix | Candidate elimination in one pass |
| 2924 | [Find Champion II](medium/2924-find-champion-ii/solution.md) | Medium | Graph Theory | Count nodes with in-degree zero |
| 2925 | [Maximum Score After Applying Operations on a Tree](medium/2925-maximum-score-after-applying-operations-on-a-tree/solution.md) | Medium | Dynamic Programming, Tree, Depth-First Search, DP on Trees | Tree DP on the cheapest value to leave behind |
| 2926 | [Maximum Balanced Subsequence Sum](hard/2926-maximum-balanced-subsequence-sum/solution.md) · [▶ animation](hard/2926-maximum-balanced-subsequence-sum/animation.html) | Hard | Array, Binary Search, Dynamic Programming, Binary Indexed Tree, Segment Tree | DP on nums[i] - i with a Fenwick tree of prefix maxima |
| 2928 | [Distribute Candies Among Children I](easy/2928-distribute-candies-among-children-i/solution.md) | Easy | Math, Combinatorics, Enumeration | Stars and bars with inclusion-exclusion |
| 2929 | [Distribute Candies Among Children II](medium/2929-distribute-candies-among-children-ii/solution.md) | Medium | Math, Combinatorics, Enumeration | Stars and bars with inclusion-exclusion |
| 2930 | [Number of Strings Which Can Be Rearranged to Contain Substring](medium/2930-number-of-strings-which-can-be-rearranged-to-contain-substring/solution.md) | Medium | Math, Dynamic Programming, Combinatorics | Inclusion-exclusion with modular powers |
| 2931 | [Maximum Spending After Buying Items](hard/2931-maximum-spending-after-buying-items/solution.md) · [▶ animation](hard/2931-maximum-spending-after-buying-items/animation.html) | Hard | Array, Greedy, Sorting, Heap (Priority Queue), Matrix | Greedy: buy cheapest first, by sorting all items |
| 2932 | [Maximum Strong Pair XOR I](easy/2932-maximum-strong-pair-xor-i/solution.md) | Easy | Array, Hash Table, Bit Manipulation, Trie, Sliding Window | Brute force over all pairs |
| 2933 | [High-Access Employees](medium/2933-high-access-employees/solution.md) | Medium | Array, Hash Table, String, Sorting | Group by name, sort times, check windows of three |
| 2934 | [Minimum Operations to Maximize Last Elements in Arrays](medium/2934-minimum-operations-to-maximize-last-elements-in-arrays/solution.md) | Medium | Array, Enumeration | Enumerate whether the last pair is swapped, then greedy per index |
| 2935 | [Maximum Strong Pair XOR II](hard/2935-maximum-strong-pair-xor-ii/solution.md) · [▶ animation](hard/2935-maximum-strong-pair-xor-ii/animation.html) | Hard | Array, Hash Table, Bit Manipulation, Trie, Sliding Window | Sorted sliding window with a binary trie that supports deletion |
| 2937 | [Make Three Strings Equal](easy/2937-make-three-strings-equal/solution.md) | Easy | String | Longest common prefix |
| 2938 | [Separate Black and White Balls](medium/2938-separate-black-and-white-balls/solution.md) | Medium | Two Pointers, String, Greedy | Count inversions: ones seen before each zero |
| 2939 | [Maximum Xor Product](medium/2939-maximum-xor-product/solution.md) | Medium | Math, Greedy, Bit Manipulation | Greedy bit assignment from the top, balancing the two factors |
| 2940 | [Find Building Where Alice and Bob Can Meet](hard/2940-find-building-where-alice-and-bob-can-meet/solution.md) · [▶ animation](hard/2940-find-building-where-alice-and-bob-can-meet/animation.html) | Hard | Array, Binary Search, Stack, Binary Indexed Tree, Segment Tree, Heap (Priority Queue), Monotonic Stack | Offline queries, right-to-left monotonic stack with binary search |
| 2942 | [Find Words Containing Character](easy/2942-find-words-containing-character/solution.md) | Easy | Array, String | Linear scan |
| 2943 | [Maximize Area of Square Hole in Grid](medium/2943-maximize-area-of-square-hole-in-grid/solution.md) | Medium | Array, Sorting | Sort and find the longest run of consecutive bars |
| 2944 | [Minimum Number of Coins for Fruits](medium/2944-minimum-number-of-coins-for-fruits/solution.md) | Medium | Array, Dynamic Programming, Queue, Heap (Priority Queue), Monotonic Queue | Suffix DP with a sliding-window minimum (monotonic deque) |
| 2945 | [Find Maximum Non-decreasing Array Length](hard/2945-find-maximum-non-decreasing-array-length/solution.md) · [▶ animation](hard/2945-find-maximum-non-decreasing-array-length/animation.html) | Hard | Array, Binary Search, Dynamic Programming, Stack, Queue, Monotonic Stack, Prefix Sum, Monotonic Queue | Prefix-sum DP with a monotonic queue of split points |
| 2946 | [Matrix Similarity After Cyclic Shifts](easy/2946-matrix-similarity-after-cyclic-shifts/solution.md) | Easy | Array, Math, Matrix, Simulation | Compare each element with the one k places ahead, cyclically |
| 2947 | [Count Beautiful Substrings I](medium/2947-count-beautiful-substrings-i/solution.md) | Medium | Hash Table, Math, String, Enumeration, Number Theory, Prefix Sum | Enumerate substrings with running vowel and consonant counts |
| 2948 | [Make Lexicographically Smallest Array by Swapping Elements](medium/2948-make-lexicographically-smallest-array-by-swapping-elements/solution.md) | Medium | Array, Union-Find, Sorting | Sort values and group neighbours within the limit, then refill each group's positions |
| 2949 | [Count Beautiful Substrings II](hard/2949-count-beautiful-substrings-ii/solution.md) · [▶ animation](hard/2949-count-beautiful-substrings-ii/animation.html) | Hard | Hash Table, Math, String, Number Theory, Prefix Sum | Prefix balance plus length modulo 2d in a hash map |
| 2951 | [Find the Peaks](easy/2951-find-the-peaks/solution.md) | Easy | Array, Enumeration | Single linear scan comparing each element with both neighbours |
| 2952 | [Minimum Number of Coins to be Added](medium/2952-minimum-number-of-coins-to-be-added/solution.md) | Medium | Array, Greedy, Sorting | Greedy reachable-sum range (patching) |
| 2953 | [Count Complete Substrings](hard/2953-count-complete-substrings/solution.md) · [▶ animation](hard/2953-count-complete-substrings/animation.html) | Hard | Hash Table, String, Sliding Window | Split on big jumps, sliding window for each count of distinct letters |
| 2954 | [Count the Number of Infection Sequences](hard/2954-count-the-number-of-infection-sequences/solution.md) · [▶ animation](hard/2954-count-the-number-of-infection-sequences/animation.html) | Hard | Array, Math, Combinatorics, Fermat's Little Theorem | Combinatorics: multinomial over gaps with 2^(g-1) for inner gaps |
| 2956 | [Find Common Elements Between Two Arrays](easy/2956-find-common-elements-between-two-arrays/solution.md) | Easy | Array, Hash Table | Hash sets for membership counts |
| 2957 | [Remove Adjacent Almost-Equal Characters](medium/2957-remove-adjacent-almost-equal-characters/solution.md) | Medium | String, Dynamic Programming, Greedy | Greedy scan, change every second character of a bad run |
| 2958 | [Length of Longest Subarray With at Most K Frequency](medium/2958-length-of-longest-subarray-with-at-most-k-frequency/solution.md) | Medium | Array, Hash Table, Sliding Window | Sliding window with a frequency map |
| 2959 | [Number of Possible Sets of Closing Branches](hard/2959-number-of-possible-sets-of-closing-branches/solution.md) · [▶ animation](hard/2959-number-of-possible-sets-of-closing-branches/animation.html) | Hard | Bit Manipulation, Graph Theory, Heap (Priority Queue), Enumeration, Shortest Path | Enumerate subsets with bitmask, Floyd-Warshall on each |
| 2960 | [Count Tested Devices After Test Operations](easy/2960-count-tested-devices-after-test-operations/solution.md) | Easy | Array, Simulation, Counting | Lazy decrement: compare each value with the tested count |
| 2961 | [Double Modular Exponentiation](medium/2961-double-modular-exponentiation/solution.md) | Medium | Array, Math, Simulation | Fast modular exponentiation, applied twice |
| 2962 | [Count Subarrays Where Max Element Appears at Least K Times](medium/2962-count-subarrays-where-max-element-appears-at-least-k-times/solution.md) | Medium | Array, Sliding Window | Sliding window counting valid start positions |
| 2963 | [Count the Number of Good Partitions](hard/2963-count-the-number-of-good-partitions/solution.md) · [▶ animation](hard/2963-count-the-number-of-good-partitions/animation.html) | Hard | Array, Hash Table, Math, Combinatorics | Merge intervals by last occurrence, then 2^(blocks - 1) |
| 2965 | [Find Missing and Repeated Values](easy/2965-find-missing-and-repeated-values/solution.md) | Easy | Array, Hash Table, Math, Matrix | Counting array over 1..n^2 |
| 2966 | [Divide Array Into Arrays With Max Difference](medium/2966-divide-array-into-arrays-with-max-difference/solution.md) | Medium | Array, Greedy, Sorting | Sort, then cut into consecutive triples |
| 2967 | [Minimum Cost to Make Array Equalindromic](medium/2967-minimum-cost-to-make-array-equalindromic/solution.md) | Medium | Array, Math, Binary Search, Greedy, Sorting | Median, then the nearest palindromes on each side |
| 2968 | [Apply Operations to Maximize Frequency Score](hard/2968-apply-operations-to-maximize-frequency-score/solution.md) · [▶ animation](hard/2968-apply-operations-to-maximize-frequency-score/animation.html) | Hard | Array, Binary Search, Sliding Window, Sorting, Prefix Sum | Sort, then sliding window with median cost from prefix sums |
| 2970 | [Count the Number of Incremovable Subarrays I](easy/2970-count-the-number-of-incremovable-subarrays-i/solution.md) | Easy | Array, Two Pointers, Binary Search, Enumeration | Increasing prefix and suffix with two pointers |
| 2971 | [Find Polygon With the Largest Perimeter](medium/2971-find-polygon-with-the-largest-perimeter/solution.md) | Medium | Array, Greedy, Sorting, Prefix Sum, Polygons | Sort, then prefix sum check for the longest side |
| 2972 | [Count the Number of Incremovable Subarrays II](hard/2972-count-the-number-of-incremovable-subarrays-ii/solution.md) · [▶ animation](hard/2972-count-the-number-of-incremovable-subarrays-ii/animation.html) | Hard | Array, Two Pointers, Binary Search | Increasing prefix and suffix with two pointers |
| 2973 | [Find Number of Coins to Place in Tree Nodes](hard/2973-find-number-of-coins-to-place-in-tree-nodes/solution.md) · [▶ animation](hard/2973-find-number-of-coins-to-place-in-tree-nodes/animation.html) | Hard | Dynamic Programming, Tree, Depth-First Search, Sorting, Heap (Priority Queue), DP on Trees | Post-order DFS keeping 3 largest and 2 smallest values |
| 2974 | [Minimum Number Game](easy/2974-minimum-number-game/solution.md) | Easy | Array, Sorting, Heap (Priority Queue), Simulation | Sort, then swap each adjacent pair |
| 2975 | [Maximum Square Area by Removing Fences From a Field](medium/2975-maximum-square-area-by-removing-fences-from-a-field/solution.md) | Medium | Array, Hash Table, Enumeration | Set of all pairwise gaps, intersect both directions |
| 2976 | [Minimum Cost to Convert String I](medium/2976-minimum-cost-to-convert-string-i/solution.md) | Medium | Array, String, Graph Theory, Shortest Path | Floyd-Warshall on the 26 letters |
| 2977 | [Minimum Cost to Convert String II](hard/2977-minimum-cost-to-convert-string-ii/solution.md) · [▶ animation](hard/2977-minimum-cost-to-convert-string-ii/animation.html) | Hard | Array, String, Dynamic Programming, Graph Theory, Trie, Shortest Path | Trie ids + Floyd-Warshall + prefix DP |
| 2980 | [Check if Bitwise OR Has Trailing Zeros](easy/2980-check-if-bitwise-or-has-trailing-zeros/solution.md) | Easy | Array, Bit Manipulation | Count even numbers |
| 2981 | [Find Longest Special Substring That Occurs Thrice I](medium/2981-find-longest-special-substring-that-occurs-thrice-i/solution.md) | Medium | Hash Table, String, Binary Search, Sliding Window, Counting | Three longest runs per letter |
| 2982 | [Find Longest Special Substring That Occurs Thrice II](medium/2982-find-longest-special-substring-that-occurs-thrice-ii/solution.md) | Medium | Hash Table, String, Binary Search, Sliding Window, Counting | Three longest runs per letter |
| 2983 | [Palindrome Rearrangement Queries](hard/2983-palindrome-rearrangement-queries/solution.md) · [▶ animation](hard/2983-palindrome-rearrangement-queries/animation.html) | Hard | Array, Hash Table, String, Prefix Sum | Prefix letter counts with interval case analysis |
| 2996 | [Smallest Missing Integer Greater Than Sequential Prefix Sum](easy/2996-smallest-missing-integer-greater-than-sequential-prefix-sum/solution.md) | Easy | Array, Hash Table, Sorting | Scan prefix, then hash set lookup |
| 2997 | [Minimum Number of Operations to Make Array XOR Equal to K](medium/2997-minimum-number-of-operations-to-make-array-xor-equal-to-k/solution.md) | Medium | Array, Bit Manipulation | XOR all, count set bits |
| 2998 | [Minimum Number of Operations to Make X and Y Equal](medium/2998-minimum-number-of-operations-to-make-x-and-y-equal/solution.md) | Medium | Dynamic Programming, Breadth-First Search, Memoization | Memoized recursion around multiples of 5 and 11 |
| 2999 | [Count the Number of Powerful Integers](hard/2999-count-the-number-of-powerful-integers/solution.md) · [▶ animation](hard/2999-count-the-number-of-powerful-integers/animation.html) | Hard | Math, String, Dynamic Programming | Digit counting over the free prefix |
| 3000 | [Maximum Area of Longest Diagonal Rectangle](easy/3000-maximum-area-of-longest-diagonal-rectangle/solution.md) | Easy | Array | Single pass comparing squared diagonals |
| 3001 | [Minimum Moves to Capture The Queen](medium/3001-minimum-moves-to-capture-the-queen/solution.md) | Medium | Math, Enumeration | Case analysis of rook and bishop lines |
| 3002 | [Maximum Size of a Set After Removals](medium/3002-maximum-size-of-a-set-after-removals/solution.md) | Medium | Array, Hash Table, Greedy | Greedy count of unique and shared values |
| 3003 | [Maximize the Number of Partitions After Operations](hard/3003-maximize-the-number-of-partitions-after-operations/solution.md) · [▶ animation](hard/3003-maximize-the-number-of-partitions-after-operations/animation.html) | Hard | String, Dynamic Programming, Bit Manipulation, Bitmask | Prefix simulation plus suffix partition counts |
| 3005 | [Count Elements With Maximum Frequency](easy/3005-count-elements-with-maximum-frequency/solution.md) | Easy | Array, Hash Table, Counting | Frequency counting |
| 3006 | [Find Beautiful Indices in the Given Array I](medium/3006-find-beautiful-indices-in-the-given-array-i/solution.md) | Medium | Two Pointers, String, Binary Search, Rolling Hash, String Matching, Hash Function, Z Algorithm, Knuth–Morris–Pratt Algorithm, Boyer–Moore String-Search Algorithm | KMP matching plus two pointers |
| 3007 | [Maximum Number That Sum of the Prices Is Less Than or Equal to K](medium/3007-maximum-number-that-sum-of-the-prices-is-less-than-or-equal-to-k/solution.md) | Medium | Math, Binary Search, Dynamic Programming, Bit Manipulation | Binary search on the answer with per-bit counting |
| 3008 | [Find Beautiful Indices in the Given Array II](hard/3008-find-beautiful-indices-in-the-given-array-ii/solution.md) · [▶ animation](hard/3008-find-beautiful-indices-in-the-given-array-ii/animation.html) | Hard | Two Pointers, String, Binary Search, Rolling Hash, String Matching, Hash Function, Z Algorithm, Knuth–Morris–Pratt Algorithm, Boyer–Moore String-Search Algorithm | KMP matching plus two pointers |
| 3010 | [Divide an Array Into Subarrays With Minimum Cost I](easy/3010-divide-an-array-into-subarrays-with-minimum-cost-i/solution.md) | Easy | Array, Sorting, Enumeration | Pick the two smallest after the first |
| 3011 | [Find if Array Can Be Sorted](medium/3011-find-if-array-can-be-sorted/solution.md) | Medium | Array, Bit Manipulation, Sorting | Groups of equal set-bit counts |
| 3012 | [Minimize Length of Array Using Operations](medium/3012-minimize-length-of-array-using-operations/solution.md) | Medium | Array, Math, Greedy, Number Theory | Math on the minimum value |
| 3013 | [Divide an Array Into Subarrays With Minimum Cost II](hard/3013-divide-an-array-into-subarrays-with-minimum-cost-ii/solution.md) · [▶ animation](hard/3013-divide-an-array-into-subarrays-with-minimum-cost-ii/animation.html) | Hard | Array, Hash Table, Sliding Window, Heap (Priority Queue) | Sliding window with Fenwick-tree order statistics |
| 3014 | [Minimum Number of Pushes to Type Word I](easy/3014-minimum-number-of-pushes-to-type-word-i/solution.md) | Easy | Math, String, Greedy | Greedy fill of eight keys |
| 3015 | [Count the Number of Houses at a Certain Distance I](medium/3015-count-the-number-of-houses-at-a-certain-distance-i/solution.md) | Medium | Breadth-First Search, Graph Theory, Prefix Sum | Shortest distance by enumerating pairs |
| 3016 | [Minimum Number of Pushes to Type Word II](medium/3016-minimum-number-of-pushes-to-type-word-ii/solution.md) | Medium | Hash Table, String, Greedy, Sorting, Counting | Greedy: most frequent letters get the cheapest key slots |
| 3017 | [Count the Number of Houses at a Certain Distance II](hard/3017-count-the-number-of-houses-at-a-certain-distance-ii/solution.md) · [▶ animation](hard/3017-count-the-number-of-houses-at-a-certain-distance-ii/animation.html) | Hard | Graph Theory, Prefix Sum | Distance intervals per source on a cycle with tails, difference array |
| 3019 | [Number of Changing Keys](easy/3019-number-of-changing-keys/solution.md) | Easy | String | Compare case-folded neighbours |
| 3020 | [Find the Maximum Number of Elements in Subset](medium/3020-find-the-maximum-number-of-elements-in-subset/solution.md) | Medium | Array, Hash Table, Enumeration | Count values, climb the chain of squares from each start |
| 3021 | [Alice and Bob Playing Flower Game](medium/3021-alice-and-bob-playing-flower-game/solution.md) | Medium | Math | Parity counting |
| 3022 | [Minimize OR of Remaining Elements Using Operations](hard/3022-minimize-or-of-remaining-elements-using-operations/solution.md) · [▶ animation](hard/3022-minimize-or-of-remaining-elements-using-operations/animation.html) | Hard | Array, Greedy, Bit Manipulation | Bit-by-bit greedy from the top bit with a greedy grouping check |
| 3024 | [Type of Triangle](easy/3024-type-of-triangle/solution.md) | Easy | Array, Math, Sorting, Polygons | Sort the sides, triangle inequality, compare equal sides |
| 3025 | [Find the Number of Ways to Place People I](medium/3025-find-the-number-of-ways-to-place-people-i/solution.md) | Medium | Array, Math, Geometry, Sorting, Enumeration | Sort by x then y descending, scan right keeping the highest y below |
| 3026 | [Maximum Good Subarray Sum](medium/3026-maximum-good-subarray-sum/solution.md) | Medium | Array, Hash Table, Prefix Sum | Prefix sums with a hash map of the smallest prefix before each value |
| 3027 | [Find the Number of Ways to Place People II](hard/3027-find-the-number-of-ways-to-place-people-ii/solution.md) · [▶ animation](hard/3027-find-the-number-of-ways-to-place-people-ii/animation.html) | Hard | Array, Math, Geometry, Sorting, Enumeration | Sort by x then y descending, scan right keeping the highest y below |
| 3028 | [Ant on the Boundary](easy/3028-ant-on-the-boundary/solution.md) | Easy | Array, Simulation, Prefix Sum | Running prefix sum, count zeros |
| 3029 | [Minimum Time to Revert Word to Initial State I](medium/3029-minimum-time-to-revert-word-to-initial-state-i/solution.md) | Medium | String, Rolling Hash, String Matching, Hash Function | Try each shift: is the suffix at t*k a prefix of the word? |
| 3030 | [Find the Grid of Region Average](medium/3030-find-the-grid-of-region-average/solution.md) | Medium | Array, Matrix | Check every 3x3 window, accumulate averages per cell |
| 3031 | [Minimum Time to Revert Word to Initial State II](hard/3031-minimum-time-to-revert-word-to-initial-state-ii/solution.md) · [▶ animation](hard/3031-minimum-time-to-revert-word-to-initial-state-ii/animation.html) | Hard | String, Rolling Hash, String Matching, Hash Function | Z-function on suffixes at multiples of k |
| 3033 | [Modify the Matrix](easy/3033-modify-the-matrix/solution.md) | Easy | Array, Matrix | Column maximum, then fill |
| 3034 | [Number of Subarrays That Match a Pattern I](medium/3034-number-of-subarrays-that-match-a-pattern-i/solution.md) | Medium | Array, Rolling Hash, String Matching, Hash Function | Brute-force window check on comparison signs |
| 3035 | [Maximum Palindromes After Operations](medium/3035-maximum-palindromes-after-operations/solution.md) | Medium | Array, Hash Table, String, Greedy, Sorting, Counting | Count letter pairs, fill shortest words first |
| 3036 | [Number of Subarrays That Match a Pattern II](hard/3036-number-of-subarrays-that-match-a-pattern-ii/solution.md) · [▶ animation](hard/3036-number-of-subarrays-that-match-a-pattern-ii/animation.html) | Hard | Array, Rolling Hash, String Matching, Hash Function | KMP over the sign sequence |
| 3038 | [Maximum Number of Operations With the Same Score I](easy/3038-maximum-number-of-operations-with-the-same-score-i/solution.md) | Easy | Array, Simulation | Simulation over consecutive pairs |
| 3039 | [Apply Operations to Make String Empty](medium/3039-apply-operations-to-make-string-empty/solution.md) | Medium | Array, Hash Table, Sorting, Counting | Max frequency letters ordered by last index |
| 3040 | [Maximum Number of Operations With the Same Score II](medium/3040-maximum-number-of-operations-with-the-same-score-ii/solution.md) | Medium | Array, Dynamic Programming, Memoization | Interval DP for each of three scores |
| 3041 | [Maximize Consecutive Elements in an Array After Modification](hard/3041-maximize-consecutive-elements-in-an-array-after-modification/solution.md) · [▶ animation](hard/3041-maximize-consecutive-elements-in-an-array-after-modification/animation.html) | Hard | Array, Dynamic Programming, Sorting | Sort, then DP on the value a run ends at |
| 3042 | [Count Prefix and Suffix Pairs I](easy/3042-count-prefix-and-suffix-pairs-i/solution.md) | Easy | Array, String, Trie, Rolling Hash, String Matching, Hash Function | Check every pair |
| 3043 | [Find the Length of the Longest Common Prefix](medium/3043-find-the-length-of-the-longest-common-prefix/solution.md) | Medium | Array, Hash Table, String, Trie | Hash set of numeric prefixes |
| 3044 | [Most Frequent Prime](medium/3044-most-frequent-prime/solution.md) | Medium | Array, Hash Table, Math, Matrix, Counting, Enumeration, Number Theory, Primality Test, Sieve Theory, Prime Number Sieve | Enumerate 8-direction rays, count primes |
| 3045 | [Count Prefix and Suffix Pairs II](hard/3045-count-prefix-and-suffix-pairs-ii/solution.md) · [▶ animation](hard/3045-count-prefix-and-suffix-pairs-ii/animation.html) | Hard | Array, String, Trie, Rolling Hash, String Matching, Hash Function, Z Algorithm | Trie over (prefix char, suffix char) pairs |
| 3046 | [Split the Array](easy/3046-split-the-array/solution.md) | Easy | Array, Hash Table, Counting | Count occurrences, each value at most twice |
| 3047 | [Find the Largest Area of Square Inside Two Rectangles](medium/3047-find-the-largest-area-of-square-inside-two-rectangles/solution.md) | Medium | Array, Math, Geometry | Pairwise rectangle intersection |
| 3048 | [Earliest Second to Mark Indices I](medium/3048-earliest-second-to-mark-indices-i/solution.md) | Medium | Array, Binary Search | Binary search on the answer with a greedy check |
| 3049 | [Earliest Second to Mark Indices II](hard/3049-earliest-second-to-mark-indices-ii/solution.md) · [▶ animation](hard/3049-earliest-second-to-mark-indices-ii/animation.html) | Hard | Array, Binary Search, Greedy, Heap (Priority Queue) | Binary search on the answer, backward greedy with a min-heap |
| 3065 | [Minimum Operations to Exceed Threshold Value I](easy/3065-minimum-operations-to-exceed-threshold-value-i/solution.md) | Easy | Array | Count values below the threshold |
| 3066 | [Minimum Operations to Exceed Threshold Value II](medium/3066-minimum-operations-to-exceed-threshold-value-ii/solution.md) | Medium | Array, Heap (Priority Queue), Simulation | Min-heap simulation |
| 3067 | [Count Pairs of Connectable Servers in a Weighted Tree Network](medium/3067-count-pairs-of-connectable-servers-in-a-weighted-tree-network/solution.md) | Medium | Array, Tree, Depth-First Search | DFS from every node, counting per branch |
| 3068 | [Find the Maximum Sum of Node Values](hard/3068-find-the-maximum-sum-of-node-values/solution.md) · [▶ animation](hard/3068-find-the-maximum-sum-of-node-values/animation.html) | Hard | Array, Dynamic Programming, Greedy, Bit Manipulation, Tree, Sorting | Greedy XOR with parity fix-up |
| 3069 | [Distribute Elements Into Two Arrays I](easy/3069-distribute-elements-into-two-arrays-i/solution.md) | Easy | Array, Two Pointers, Simulation | Direct simulation |
| 3070 | [Count Submatrices with Top-Left Element and Sum Less Than k](medium/3070-count-submatrices-with-top-left-element-and-sum-less-than-k/solution.md) | Medium | Array, Matrix, Prefix Sum | Running column sums over prefix rectangles |
| 3071 | [Minimum Operations to Write the Letter Y on a Grid](medium/3071-minimum-operations-to-write-the-letter-y-on-a-grid/solution.md) | Medium | Array, Hash Table, Matrix, Counting | Count values on and off the Y, try every color pair |
| 3072 | [Distribute Elements Into Two Arrays II](hard/3072-distribute-elements-into-two-arrays-ii/solution.md) · [▶ animation](hard/3072-distribute-elements-into-two-arrays-ii/animation.html) | Hard | Array, Binary Indexed Tree, Segment Tree, Simulation | Simulation with Fenwick trees over compressed values |
| 3074 | [Apple Redistribution into Boxes](easy/3074-apple-redistribution-into-boxes/solution.md) | Easy | Array, Greedy, Sorting | Greedy: largest boxes first |
| 3075 | [Maximize Happiness of Selected Children](medium/3075-maximize-happiness-of-selected-children/solution.md) | Medium | Array, Greedy, Sorting | Sort descending, greedy |
| 3076 | [Shortest Uncommon Substring in an Array](medium/3076-shortest-uncommon-substring-in-an-array/solution.md) | Medium | Array, Hash Table, String, Trie | Substring counting with hash map |
| 3077 | [Maximum Strength of K Disjoint Subarrays](hard/3077-maximum-strength-of-k-disjoint-subarrays/solution.md) · [▶ animation](hard/3077-maximum-strength-of-k-disjoint-subarrays/animation.html) | Hard | Array, Dynamic Programming, Prefix Sum | DP over subarray count with open/closed states |
| 3079 | [Find the Sum of Encrypted Integers](easy/3079-find-the-sum-of-encrypted-integers/solution.md) | Easy | Array, Math | Digit manipulation |
| 3080 | [Mark Elements on Array by Performing Queries](medium/3080-mark-elements-on-array-by-performing-queries/solution.md) | Medium | Array, Hash Table, Sorting, Heap (Priority Queue), Simulation | Sorted index order with a moving pointer |
| 3081 | [Replace Question Marks in String to Minimize Its Value](medium/3081-replace-question-marks-in-string-to-minimize-its-value/solution.md) | Medium | Hash Table, String, Greedy, Sorting, Heap (Priority Queue), Counting | Greedy least-frequent letter, then sort |
| 3082 | [Find the Sum of the Power of All Subsequences](hard/3082-find-the-sum-of-the-power-of-all-subsequences/solution.md) · [▶ animation](hard/3082-find-the-sum-of-the-power-of-all-subsequences/animation.html) | Hard | Array, Dynamic Programming, Knapsack Problem, 0-1 Knapsack | 0/1 knapsack counting with doubling |
| 3083 | [Existence of a Substring in a String and Its Reverse](easy/3083-existence-of-a-substring-in-a-string-and-its-reverse/solution.md) | Easy | Hash Table, String | Hash set of adjacent pairs |
| 3084 | [Count Substrings Starting and Ending with Given Character](medium/3084-count-substrings-starting-and-ending-with-given-character/solution.md) | Medium | Math, String, Counting | Counting pairs (combinatorics) |
| 3085 | [Minimum Deletions to Make String K-Special](medium/3085-minimum-deletions-to-make-string-k-special/solution.md) | Medium | Hash Table, String, Greedy, Sorting, Counting | Try every kept minimum frequency |
| 3086 | [Minimum Moves to Pick K Ones](hard/3086-minimum-moves-to-pick-k-ones/solution.md) · [▶ animation](hard/3086-minimum-moves-to-pick-k-ones/animation.html) | Hard | Array, Greedy, Sliding Window, Prefix Sum | Greedy cases plus sliding median window |
| 3090 | [Maximum Length Substring With Two Occurrences](easy/3090-maximum-length-substring-with-two-occurrences/solution.md) | Easy | Hash Table, String, Sliding Window | Sliding window with counts |
| 3091 | [Apply Operations to Make Sum of Array Greater Than or Equal to k](medium/3091-apply-operations-to-make-sum-of-array-greater-than-or-equal-to-k/solution.md) | Medium | Math, Greedy, Enumeration | Enumerate the final element value |
| 3092 | [Most Frequent IDs](medium/3092-most-frequent-ids/solution.md) | Medium | Array, Hash Table, Heap (Priority Queue), Ordered Set | Max-heap with lazy deletion |
| 3093 | [Longest Common Suffix Queries](hard/3093-longest-common-suffix-queries/solution.md) · [▶ animation](hard/3093-longest-common-suffix-queries/animation.html) | Hard | Array, String, Trie | Trie of reversed words storing the best index per node |
| 3095 | [Shortest Subarray With OR at Least K I](easy/3095-shortest-subarray-with-or-at-least-k-i/solution.md) | Easy | Array, Bit Manipulation, Sliding Window | Extend each start until the OR reaches k |
| 3096 | [Minimum Levels to Gain More Points](medium/3096-minimum-levels-to-gain-more-points/solution.md) | Medium | Array, Prefix Sum | Prefix sum against the total |
| 3097 | [Shortest Subarray With OR at Least K II](medium/3097-shortest-subarray-with-or-at-least-k-ii/solution.md) | Medium | Array, Bit Manipulation, Sliding Window | Sliding window with per-bit counts |
| 3098 | [Find the Sum of Subsequence Powers](hard/3098-find-the-sum-of-subsequence-powers/solution.md) · [▶ animation](hard/3098-find-the-sum-of-subsequence-powers/animation.html) | Hard | Array, Dynamic Programming, Sorting | Count subsequences with every gap at least d, then take differences |
| 3099 | [Harshad Number](easy/3099-harshad-number/solution.md) | Easy | Math | Digit sum and a divisibility check |
| 3100 | [Water Bottles II](medium/3100-water-bottles-ii/solution.md) | Medium | Math, Simulation | Simulation |
| 3101 | [Count Alternating Subarrays](medium/3101-count-alternating-subarrays/solution.md) | Medium | Array, Math | Count subarrays by their right end |
| 3102 | [Minimize Manhattan Distances](hard/3102-minimize-manhattan-distances/solution.md) · [▶ animation](hard/3102-minimize-manhattan-distances/animation.html) | Hard | Array, Math, Geometry, Sorting, Ordered Set | Rotate to x+y and x-y, try removing each extreme point |
| 3105 | [Longest Strictly Increasing or Strictly Decreasing Subarray](easy/3105-longest-strictly-increasing-or-strictly-decreasing-subarray/solution.md) | Easy | Array | One pass tracking increasing and decreasing run lengths |
| 3106 | [Lexicographically Smallest String After Operations With Constraint](medium/3106-lexicographically-smallest-string-after-operations-with-constraint/solution.md) | Medium | String, Greedy | Greedy left to right with cyclic distance |
| 3107 | [Minimum Operations to Make Median of Array Equal to K](medium/3107-minimum-operations-to-make-median-of-array-equal-to-k/solution.md) | Medium | Array, Greedy, Sorting | Sort, then fix the median and the values that cross k |
| 3108 | [Minimum Cost Walk in Weighted Graph](hard/3108-minimum-cost-walk-in-weighted-graph/solution.md) · [▶ animation](hard/3108-minimum-cost-walk-in-weighted-graph/animation.html) | Hard | Array, Bit Manipulation, Union-Find, Graph Theory | Union-Find with AND of all weights per component |
| 3110 | [Score of a String](easy/3110-score-of-a-string/solution.md) | Easy | String | Single pass over adjacent pairs |
| 3111 | [Minimum Rectangles to Cover Points](medium/3111-minimum-rectangles-to-cover-points/solution.md) | Medium | Array, Greedy, Sorting | Sort x-coordinates, greedy interval covering |
| 3112 | [Minimum Time to Visit Disappearing Nodes](medium/3112-minimum-time-to-visit-disappearing-nodes/solution.md) | Medium | Array, Graph Theory, Heap (Priority Queue), Shortest Path | Dijkstra that skips arrivals at or after a node's deadline |
| 3113 | [Find the Number of Subarrays Where Boundary Elements Are Maximum](hard/3113-find-the-number-of-subarrays-where-boundary-elements-are-maximum/solution.md) · [▶ animation](hard/3113-find-the-number-of-subarrays-where-boundary-elements-are-maximum/animation.html) | Hard | Array, Binary Search, Stack, Monotonic Stack | Monotonic decreasing stack with counts of equal values |
| 3114 | [Latest Time You Can Obtain After Replacing Characters](easy/3114-latest-time-you-can-obtain-after-replacing-characters/solution.md) | Easy | String, Enumeration | Enumerate all 720 times from latest to earliest |
| 3115 | [Maximum Prime Difference](medium/3115-maximum-prime-difference/solution.md) | Medium | Array, Math, Number Theory, Primality Test | First and last prime index by trial division |
| 3116 | [Kth Smallest Amount With Single Denomination Combination](hard/3116-kth-smallest-amount-with-single-denomination-combination/solution.md) · [▶ animation](hard/3116-kth-smallest-amount-with-single-denomination-combination/animation.html) | Hard | Array, Math, Binary Search, Bit Manipulation, Combinatorics, Number Theory | Binary search on the answer with inclusion-exclusion over subset LCMs |
| 3117 | [Minimum Sum of Values by Dividing Array](hard/3117-minimum-sum-of-values-by-dividing-array/solution.md) · [▶ animation](hard/3117-minimum-sum-of-values-by-dividing-array/animation.html) | Hard | Array, Binary Search, Dynamic Programming, Bit Manipulation, Segment Tree, Queue | Forward DP over (piece index, running AND) with few distinct ANDs |
| 3120 | [Count the Number of Special Characters I](easy/3120-count-the-number-of-special-characters-i/solution.md) | Easy | Hash Table, String | Set of seen characters, check both cases per letter |
| 3121 | [Count the Number of Special Characters II](medium/3121-count-the-number-of-special-characters-ii/solution.md) | Medium | Hash Table, String | Last lowercase vs first uppercase index |
| 3122 | [Minimum Number of Operations to Satisfy Conditions](medium/3122-minimum-number-of-operations-to-satisfy-conditions/solution.md) | Medium | Array, Dynamic Programming, Matrix | Column DP over the 10 digit values |
| 3123 | [Find Edges in Shortest Paths](hard/3123-find-edges-in-shortest-paths/solution.md) · [▶ animation](hard/3123-find-edges-in-shortest-paths/animation.html) | Hard | Depth-First Search, Breadth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path | Dijkstra from both ends |
| 3127 | [Make a Square with the Same Color](easy/3127-make-a-square-with-the-same-color/solution.md) | Easy | Array, Matrix, Enumeration | Count colors in each 2x2 block |
| 3128 | [Right Triangles](medium/3128-right-triangles/solution.md) | Medium | Array, Hash Table, Math, Combinatorics, Counting | Row and column counts of ones |
| 3129 | [Find All Possible Stable Binary Arrays I](medium/3129-find-all-possible-stable-binary-arrays-i/solution.md) | Medium | Dynamic Programming, Prefix Sum | DP on counts with a run-length subtraction |
| 3130 | [Find All Possible Stable Binary Arrays II](hard/3130-find-all-possible-stable-binary-arrays-ii/solution.md) · [▶ animation](hard/3130-find-all-possible-stable-binary-arrays-ii/animation.html) | Hard | Dynamic Programming, Prefix Sum | DP on counts with a run-length subtraction |
| 3131 | [Find the Integer Added to Array I](easy/3131-find-the-integer-added-to-array-i/solution.md) | Easy | Array | Difference of minimums |
| 3132 | [Find the Integer Added to Array II](medium/3132-find-the-integer-added-to-array-ii/solution.md) | Medium | Array, Two Pointers, Sorting, Enumeration | Sorting plus subsequence check for three candidates |
| 3133 | [Minimum Array End](medium/3133-minimum-array-end/solution.md) | Medium | Bit Manipulation | Fill the free bits of x with the bits of n - 1 |
| 3134 | [Find the Median of the Uniqueness Array](hard/3134-find-the-median-of-the-uniqueness-array/solution.md) · [▶ animation](hard/3134-find-the-median-of-the-uniqueness-array/animation.html) | Hard | Array, Hash Table, Binary Search, Sliding Window | Binary search on the answer with a sliding-window count |
| 3136 | [Valid Word](easy/3136-valid-word/solution.md) | Easy | String | Single scan with character classes |
| 3137 | [Minimum Number of Operations to Make Word K-Periodic](medium/3137-minimum-number-of-operations-to-make-word-k-periodic/solution.md) | Medium | Hash Table, String, Counting | Count the k-length blocks, keep the most common one |
| 3138 | [Minimum Length of Anagram Concatenation](medium/3138-minimum-length-of-anagram-concatenation/solution.md) | Medium | Hash Table, String, Counting | Try divisors of n, compare letter counts of each block |
| 3139 | [Minimum Cost to Equalize Array](hard/3139-minimum-cost-to-equalize-array/solution.md) · [▶ animation](hard/3139-minimum-cost-to-equalize-array/animation.html) | Hard | Array, Greedy, Enumeration | Enumerate the final value, pair increments greedily |
| 3142 | [Check if Grid Satisfies Conditions](easy/3142-check-if-grid-satisfies-conditions/solution.md) | Easy | Array, Matrix | Compare each cell with its lower and right neighbour |
| 3143 | [Maximum Points Inside the Square](medium/3143-maximum-points-inside-the-square/solution.md) | Medium | Array, Hash Table, String, Binary Search, Sorting | Track nearest and second-nearest distance per tag |
| 3144 | [Minimum Substring Partition of Equal Character Frequency](medium/3144-minimum-substring-partition-of-equal-character-frequency/solution.md) | Medium | Hash Table, String, Dynamic Programming, Counting | Prefix DP, balance test by max count times distinct letters |
| 3145 | [Find Products of Elements of Big Array](hard/3145-find-products-of-elements-of-big-array/solution.md) · [▶ animation](hard/3145-find-products-of-elements-of-big-array/animation.html) | Hard | Array, Binary Search, Bit Manipulation | Binary search on per-bit counts, product as a power of two |
| 3146 | [Permutation Difference between Two Strings](easy/3146-permutation-difference-between-two-strings/solution.md) | Easy | Hash Table, String | Store each letter's index, sum the index gaps |
| 3147 | [Taking Maximum Energy From the Mystic Dungeon](medium/3147-taking-maximum-energy-from-the-mystic-dungeon/solution.md) | Medium | Array, Dynamic Programming, Prefix Sum | Suffix sums with stride k |
| 3148 | [Maximum Difference Score in a Grid](medium/3148-maximum-difference-score-in-a-grid/solution.md) | Medium | Array, Dynamic Programming, Matrix | Telescoping sum plus 2D prefix minimum |
| 3149 | [Find the Minimum Cost Array Permutation](hard/3149-find-the-minimum-cost-array-permutation/solution.md) · [▶ animation](hard/3149-find-the-minimum-cost-array-permutation/animation.html) | Hard | Array, Dynamic Programming, Bit Manipulation, Bitmask | Bitmask DP over a cycle fixed at 0, greedy reconstruction |
| 3151 | [Special Array I](easy/3151-special-array-i/solution.md) | Easy | Array | Check parity of each adjacent pair |
| 3152 | [Special Array II](medium/3152-special-array-ii/solution.md) | Medium | Array, Binary Search, Prefix Sum | Prefix count of same-parity neighbours |
| 3153 | [Sum of Digit Differences of All Pairs](medium/3153-sum-of-digit-differences-of-all-pairs/solution.md) | Medium | Array, Hash Table, Math, Counting | Per-digit-position counting |
| 3154 | [Find Number of Ways to Reach the K-th Stair](hard/3154-find-number-of-ways-to-reach-the-k-th-stair/solution.md) · [▶ animation](hard/3154-find-number-of-ways-to-reach-the-k-th-stair/animation.html) | Hard | Math, Dynamic Programming, Bit Manipulation, Memoization, Combinatorics | Combinatorics: binomial count of down-step placements |
| 3158 | [Find the XOR of Numbers Which Appear Twice](easy/3158-find-the-xor-of-numbers-which-appear-twice/solution.md) | Easy | Array, Hash Table, Bit Manipulation | Hash set with XOR accumulation |
| 3159 | [Find Occurrences of an Element in an Array](medium/3159-find-occurrences-of-an-element-in-an-array/solution.md) | Medium | Array, Hash Table | Precomputed occurrence index list |
| 3160 | [Find the Number of Distinct Colors Among the Balls](medium/3160-find-the-number-of-distinct-colors-among-the-balls/solution.md) | Medium | Array, Hash Table, Simulation | Two hash maps with color counts |
| 3161 | [Block Placement Queries](hard/3161-block-placement-queries/solution.md) · [▶ animation](hard/3161-block-placement-queries/animation.html) | Hard | Array, Binary Search, Binary Indexed Tree, Segment Tree, Ordered Set | Offline reverse with max segment tree and union-find |
| 3162 | [Find the Number of Good Pairs I](easy/3162-find-the-number-of-good-pairs-i/solution.md) | Easy | Array, Hash Table | Brute force over all pairs |
| 3163 | [String Compression III](medium/3163-string-compression-iii/solution.md) | Medium | String | Run-length scan capped at 9 |
| 3164 | [Find the Number of Good Pairs II](medium/3164-find-the-number-of-good-pairs-ii/solution.md) | Medium | Array, Hash Table | Counting with multiples enumeration (harmonic sum) |
| 3165 | [Maximum Sum of Subsequence With Non-adjacent Elements](hard/3165-maximum-sum-of-subsequence-with-non-adjacent-elements/solution.md) · [▶ animation](hard/3165-maximum-sum-of-subsequence-with-non-adjacent-elements/animation.html) | Hard | Array, Divide and Conquer, Dynamic Programming, Segment Tree | Segment tree with endpoint-state DP |
| 3168 | [Minimum Number of Chairs in a Waiting Room](easy/3168-minimum-number-of-chairs-in-a-waiting-room/solution.md) | Easy | String, Simulation | Running balance simulation |
| 3169 | [Count Days Without Meetings](medium/3169-count-days-without-meetings/solution.md) | Medium | Array, Sorting | Sort and merge intervals |
| 3170 | [Lexicographically Minimum String After Removing Stars](medium/3170-lexicographically-minimum-string-after-removing-stars/solution.md) | Medium | Hash Table, String, Stack, Greedy, Heap (Priority Queue) | Greedy with one stack of positions per letter |
| 3171 | [Find Subarray With Bitwise OR Closest to K](hard/3171-find-subarray-with-bitwise-or-closest-to-k/solution.md) · [▶ animation](hard/3171-find-subarray-with-bitwise-or-closest-to-k/animation.html) | Hard | Array, Binary Search, Bit Manipulation, Segment Tree | Distinct OR values of subarrays ending at each index |
| 3174 | [Clear Digits](easy/3174-clear-digits/solution.md) | Easy | String, Stack, Simulation | Stack of letters |
| 3175 | [Find The First Player to win K Games in a Row](medium/3175-find-the-first-player-to-win-k-games-in-a-row/solution.md) | Medium | Array, Simulation | One-pass champion simulation |
| 3176 | [Find the Maximum Length of a Good Subsequence I](medium/3176-find-the-maximum-length-of-a-good-subsequence-i/solution.md) | Medium | Array, Hash Table, Dynamic Programming | DP by last value and change count, with a running best per count |
| 3177 | [Find the Maximum Length of a Good Subsequence II](hard/3177-find-the-maximum-length-of-a-good-subsequence-ii/solution.md) · [▶ animation](hard/3177-find-the-maximum-length-of-a-good-subsequence-ii/animation.html) | Hard | Array, Hash Table, Dynamic Programming | DP by last value and change count, with a running best per count |
| 3178 | [Find the Child Who Has the Ball After K Seconds](easy/3178-find-the-child-who-has-the-ball-after-k-seconds/solution.md) | Easy | Math, Simulation | Reduce modulo the round-trip period |
| 3179 | [Find the N-th Value After K Seconds](medium/3179-find-the-n-th-value-after-k-seconds/solution.md) | Medium | Array, Math, Simulation, Combinatorics, Prefix Sum | Repeated prefix sums (binomial coefficient) |
| 3180 | [Maximum Total Reward Using Operations I](medium/3180-maximum-total-reward-using-operations-i/solution.md) | Medium | Array, Dynamic Programming, Bit Manipulation, Sorting | Sort, then bitset subset-sum restricted to totals below each value |
| 3181 | [Maximum Total Reward Using Operations II](hard/3181-maximum-total-reward-using-operations-ii/solution.md) · [▶ animation](hard/3181-maximum-total-reward-using-operations-ii/animation.html) | Hard | Array, Dynamic Programming, Bit Manipulation, Sorting | Sort, then bitset subset-sum restricted to totals below each value |
| 3184 | [Count Pairs That Form a Complete Day I](easy/3184-count-pairs-that-form-a-complete-day-i/solution.md) | Easy | Array, Hash Table, Counting | Count remainders mod 24 |
| 3185 | [Count Pairs That Form a Complete Day II](medium/3185-count-pairs-that-form-a-complete-day-ii/solution.md) | Medium | Array, Hash Table, Counting | Counting remainders mod 24 |
| 3186 | [Maximum Total Damage With Spell Casting](medium/3186-maximum-total-damage-with-spell-casting/solution.md) | Medium | Array, Hash Table, Two Pointers, Binary Search, Dynamic Programming, Sorting, Counting | Sort distinct values, DP with a lagging pointer |
| 3187 | [Peaks in Array](hard/3187-peaks-in-array/solution.md) · [▶ animation](hard/3187-peaks-in-array/animation.html) | Hard | Array, Binary Indexed Tree, Segment Tree | Fenwick tree over peak flags |
| 3190 | [Find Minimum Operations to Make All Elements Divisible by Three](easy/3190-find-minimum-operations-to-make-all-elements-divisible-by-three/solution.md) | Easy | Array, Math | Count non-multiples of 3 |
| 3191 | [Minimum Operations to Make Binary Array Elements Equal to One I](medium/3191-minimum-operations-to-make-binary-array-elements-equal-to-one-i/solution.md) | Medium | Array, Bit Manipulation, Queue, Sliding Window, Prefix Sum | Greedy left-to-right flipping |
| 3192 | [Minimum Operations to Make Binary Array Elements Equal to One II](medium/3192-minimum-operations-to-make-binary-array-elements-equal-to-one-ii/solution.md) | Medium | Array, Dynamic Programming, Greedy | Greedy with flip parity |
| 3193 | [Count the Number of Inversions](hard/3193-count-the-number-of-inversions/solution.md) · [▶ animation](hard/3193-count-the-number-of-inversions/animation.html) | Hard | Array, Dynamic Programming | Prefix-by-prefix inversion DP with prefix sums |
| 3194 | [Minimum Average of Smallest and Largest Elements](easy/3194-minimum-average-of-smallest-and-largest-elements/solution.md) | Easy | Array, Two Pointers, Sorting | Sort, then pair ends with two pointers |
| 3195 | [Find the Minimum Area to Cover All Ones I](medium/3195-find-the-minimum-area-to-cover-all-ones-i/solution.md) | Medium | Array, Matrix | Bounding box in one scan |
| 3196 | [Maximize Total Cost of Alternating Subarrays](medium/3196-maximize-total-cost-of-alternating-subarrays/solution.md) | Medium | Array, Dynamic Programming | Two-state DP on the sign of each element |
| 3197 | [Find the Minimum Area to Cover All Ones II](hard/3197-find-the-minimum-area-to-cover-all-ones-ii/solution.md) · [▶ animation](hard/3197-find-the-minimum-area-to-cover-all-ones-ii/animation.html) | Hard | Array, Matrix, Enumeration | Enumerate the six guillotine splits, bounding box per part |
| 3200 | [Maximum Height of a Triangle](easy/3200-maximum-height-of-a-triangle/solution.md) | Easy | Array, Enumeration | Simulate both starting colours |
| 3201 | [Find the Maximum Length of Valid Subsequence I](medium/3201-find-the-maximum-length-of-valid-subsequence-i/solution.md) | Medium | Array, Dynamic Programming | Parity case analysis with a greedy alternating pick |
| 3202 | [Find the Maximum Length of Valid Subsequence II](medium/3202-find-the-maximum-length-of-valid-subsequence-ii/solution.md) | Medium | Array, Dynamic Programming | DP over the last two remainders |
| 3203 | [Find Minimum Diameter After Merging Two Trees](hard/3203-find-minimum-diameter-after-merging-two-trees/solution.md) · [▶ animation](hard/3203-find-minimum-diameter-after-merging-two-trees/animation.html) | Hard | Tree, Depth-First Search, Breadth-First Search, Graph Theory | Tree diameter by double BFS, join the centres |
| 3206 | [Alternating Groups I](easy/3206-alternating-groups-i/solution.md) | Easy | Array, Sliding Window | Check each tile against its circular neighbours |
| 3207 | [Maximum Points After Enemy Battles](medium/3207-maximum-points-after-enemy-battles/solution.md) | Medium | Array, Greedy | Greedy: fight the weakest, absorb all others |
| 3208 | [Alternating Groups II](medium/3208-alternating-groups-ii/solution.md) | Medium | Array, Sliding Window | Alternating run length over the doubled circle |
| 3209 | [Number of Subarrays With AND Value of K](hard/3209-number-of-subarrays-with-and-value-of-k/solution.md) · [▶ animation](hard/3209-number-of-subarrays-with-and-value-of-k/animation.html) | Hard | Array, Binary Search, Bit Manipulation, Segment Tree | Distinct AND values of subarrays ending at each index |
| 3210 | [Find the Encrypted String](easy/3210-find-the-encrypted-string/solution.md) | Easy | String | Left rotation by k mod n |
| 3211 | [Generate Binary Strings Without Adjacent Zeros](medium/3211-generate-binary-strings-without-adjacent-zeros/solution.md) | Medium | String, Backtracking, Bit Manipulation | Backtracking that never places two zeros in a row |
| 3212 | [Count Submatrices With Equal Frequency of X and Y](medium/3212-count-submatrices-with-equal-frequency-of-x-and-y/solution.md) | Medium | Array, Matrix, Prefix Sum | 2D prefix sums of X minus Y and of X |
| 3213 | [Construct String with Minimum Cost](hard/3213-construct-string-with-minimum-cost/solution.md) · [▶ animation](hard/3213-construct-string-with-minimum-cost/animation.html) | Hard | Array, String, Dynamic Programming, Suffix Array | Aho-Corasick matches feeding a prefix DP |
| 3216 | [Lexicographically Smallest String After a Swap](easy/3216-lexicographically-smallest-string-after-a-swap/solution.md) | Easy | String, Greedy | Greedy: first same-parity descent, swap it |
| 3217 | [Delete Nodes From Linked List Present in Array](medium/3217-delete-nodes-from-linked-list-present-in-array/solution.md) | Medium | Array, Hash Table, Linked List | Hash set lookup with a dummy head |
| 3218 | [Minimum Cost for Cutting Cake I](medium/3218-minimum-cost-for-cutting-cake-i/solution.md) | Medium | Array, Two Pointers, Dynamic Programming, Greedy, Sorting | Greedy: cut the most expensive line first |
| 3219 | [Minimum Cost for Cutting Cake II](hard/3219-minimum-cost-for-cutting-cake-ii/solution.md) · [▶ animation](hard/3219-minimum-cost-for-cutting-cake-ii/animation.html) | Hard | Array, Greedy, Sorting | Greedy: cut the most expensive line first |
| 3222 | [Find the Winning Player in Coin Game](easy/3222-find-the-winning-player-in-coin-game/solution.md) | Easy | Math, Simulation, Game Theory | Count the number of moves |
| 3223 | [Minimum Length of String After Operations](medium/3223-minimum-length-of-string-after-operations/solution.md) | Medium | Hash Table, String, Counting | Count each letter's parity |
| 3224 | [Minimum Array Changes to Make Differences Equal](medium/3224-minimum-array-changes-to-make-differences-equal/solution.md) | Medium | Array, Hash Table, Prefix Sum | Difference array over the target difference |
| 3225 | [Maximum Score From Grid Operations](hard/3225-maximum-score-from-grid-operations/solution.md) · [▶ animation](hard/3225-maximum-score-from-grid-operations/animation.html) | Hard | Array, Dynamic Programming, Matrix, Prefix Sum | Column DP on neighbour heights with prefix/suffix maxima |
| 3226 | [Number of Bit Changes to Make Two Integers Equal](easy/3226-number-of-bit-changes-to-make-two-integers-equal/solution.md) | Easy | Bit Manipulation | Bit masks: subset test and popcount |
| 3227 | [Vowels Game in a String](medium/3227-vowels-game-in-a-string/solution.md) | Medium | Math, String, Brainteaser, Game Theory | Game theory: Alice wins iff a vowel exists |
| 3228 | [Maximum Number of Operations to Move Ones to the End](medium/3228-maximum-number-of-operations-to-move-ones-to-the-end/solution.md) | Medium | String, Greedy, Counting | Greedy counting of ones before each zero block |
| 3229 | [Minimum Operations to Make Array Equal to Target](hard/3229-minimum-operations-to-make-array-equal-to-target/solution.md) · [▶ animation](hard/3229-minimum-operations-to-make-array-equal-to-target/animation.html) | Hard | Array, Dynamic Programming, Stack, Greedy, Monotonic Stack | Greedy on the difference array (rising edges) |
| 3232 | [Find if Digit Game Can Be Won](easy/3232-find-if-digit-game-can-be-won/solution.md) | Easy | Array, Math | Compare two sums |
| 3233 | [Find the Count of Numbers Which Are Not Special](medium/3233-find-the-count-of-numbers-which-are-not-special/solution.md) | Medium | Array, Math, Number Theory | Sieve primes up to sqrt(r) |
| 3234 | [Count the Number of Substrings With Dominant Ones](medium/3234-count-the-number-of-substrings-with-dominant-ones/solution.md) | Medium | String, Enumeration | Enumerate the zero count up to sqrt(n) |
| 3235 | [Check if the Rectangle Corner Is Reachable](hard/3235-check-if-the-rectangle-corner-is-reachable/solution.md) · [▶ animation](hard/3235-check-if-the-rectangle-corner-is-reachable/animation.html) | Hard | Array, Math, Depth-First Search, Breadth-First Search, Union-Find, Geometry | Union circles that touch inside the rectangle; fail if a group links top/left to bottom/right |
| 3238 | [Find the Number of Winning Players](easy/3238-find-the-number-of-winning-players/solution.md) | Easy | Array, Hash Table, Counting | Count balls per player and color |
| 3239 | [Minimum Number of Flips to Make Binary Grid Palindromic I](medium/3239-minimum-number-of-flips-to-make-binary-grid-palindromic-i/solution.md) | Medium | Array, Two Pointers, Matrix | Count mismatched mirror pairs for rows and for columns, take the smaller |
| 3240 | [Minimum Number of Flips to Make Binary Grid Palindromic II](medium/3240-minimum-number-of-flips-to-make-binary-grid-palindromic-ii/solution.md) | Medium | Array, Two Pointers, Matrix | Mirror groups of four, then fix the middle row/column pairs for the count mod 4 |
| 3241 | [Time Taken to Mark All Nodes](hard/3241-time-taken-to-mark-all-nodes/solution.md) · [▶ animation](hard/3241-time-taken-to-mark-all-nodes/animation.html) | Hard | Dynamic Programming, Tree, Depth-First Search, Graph Theory, DP on Trees | Rerooting DP with the two best child paths |
| 3242 | [Design Neighbor Sum Service](easy/3242-design-neighbor-sum-service/solution.md) | Easy | Array, Hash Table, Design, Matrix, Simulation | Map each value to its cell, then sum the in-grid neighbours |
| 3243 | [Shortest Distance After Road Addition Queries I](medium/3243-shortest-distance-after-road-addition-queries-i/solution.md) | Medium | Array, Breadth-First Search, Graph Theory | BFS after every added road |
| 3244 | [Shortest Distance After Road Addition Queries II](hard/3244-shortest-distance-after-road-addition-queries-ii/solution.md) · [▶ animation](hard/3244-shortest-distance-after-road-addition-queries-ii/animation.html) | Hard | Array, Greedy, Graph Theory, Ordered Set | Next-pointer chain; each new road deletes the cities it skips |
| 3245 | [Alternating Groups III](hard/3245-alternating-groups-iii/solution.md) · [▶ animation](hard/3245-alternating-groups-iii/animation.html) | Hard | Array, Binary Indexed Tree, Ordered Set | Fenwick trees over break positions and over run lengths |
| 3248 | [Snake in Matrix](easy/3248-snake-in-matrix/solution.md) | Easy | Array, String, Simulation | Simulate row and column moves |
| 3249 | [Count the Number of Good Nodes](medium/3249-count-the-number-of-good-nodes/solution.md) | Medium | Tree, Depth-First Search | Post-order subtree sizes, compare children's sizes |
| 3250 | [Find the Count of Monotonic Pairs I](hard/3250-find-the-count-of-monotonic-pairs-i/solution.md) · [▶ animation](hard/3250-find-the-count-of-monotonic-pairs-i/animation.html) | Hard | Array, Math, Dynamic Programming, Combinatorics, Prefix Sum | Prefix-sum DP over the last value of arr1 |
| 3251 | [Find the Count of Monotonic Pairs II](hard/3251-find-the-count-of-monotonic-pairs-ii/solution.md) · [▶ animation](hard/3251-find-the-count-of-monotonic-pairs-ii/animation.html) | Hard | Array, Math, Dynamic Programming, Combinatorics, Prefix Sum | Subtract forced rises, then count with C(m + n, n) |
| 3254 | [Find the Power of K-Size Subarrays I](medium/3254-find-the-power-of-k-size-subarrays-i/solution.md) | Medium | Array, Sliding Window | Track the length of the current run of +1 steps |
| 3255 | [Find the Power of K-Size Subarrays II](medium/3255-find-the-power-of-k-size-subarrays-ii/solution.md) | Medium | Array, Sliding Window | Track the length of the current run of +1 steps |
| 3256 | [Maximum Value Sum by Placing Three Rooks I](hard/3256-maximum-value-sum-by-placing-three-rooks-i/solution.md) · [▶ animation](hard/3256-maximum-value-sum-by-placing-three-rooks-i/animation.html) | Hard | Array, Dynamic Programming, Matrix, Enumeration | Top-3 columns per row, prefix and suffix; enumerate the middle row |
| 3257 | [Maximum Value Sum by Placing Three Rooks II](hard/3257-maximum-value-sum-by-placing-three-rooks-ii/solution.md) · [▶ animation](hard/3257-maximum-value-sum-by-placing-three-rooks-ii/animation.html) | Hard | Array, Dynamic Programming, Matrix, Enumeration | Top-3 columns per row, prefix and suffix; enumerate the middle row |
| 3258 | [Count Substrings That Satisfy K-Constraint I](easy/3258-count-substrings-that-satisfy-k-constraint-i/solution.md) | Easy | String, Sliding Window | Sliding window counting valid starts per end |
| 3259 | [Maximum Energy Boost From Two Drinks](medium/3259-maximum-energy-boost-from-two-drinks/solution.md) | Medium | Array, Dynamic Programming | Two-state DP; a switch skips one hour |
| 3260 | [Find the Largest Palindrome Divisible by K](hard/3260-find-the-largest-palindrome-divisible-by-k/solution.md) · [▶ animation](hard/3260-find-the-largest-palindrome-divisible-by-k/animation.html) | Hard | Math, String, Dynamic Programming, Greedy, Number Theory | Reachable-remainder DP, then greedy digits from the outside in |
| 3261 | [Count Substrings That Satisfy K-Constraint II](hard/3261-count-substrings-that-satisfy-k-constraint-ii/solution.md) · [▶ animation](hard/3261-count-substrings-that-satisfy-k-constraint-ii/animation.html) | Hard | Array, String, Binary Search, Sliding Window, Prefix Sum | Sliding window bounds plus prefix sums per query |
| 3264 | [Final Array State After K Multiplication Operations I](easy/3264-final-array-state-after-k-multiplication-operations-i/solution.md) | Easy | Array, Math, Heap (Priority Queue), Simulation | Simulation: multiply the first minimum k times |
| 3265 | [Count Almost Equal Pairs I](medium/3265-count-almost-equal-pairs-i/solution.md) | Medium | Array, Hash Table, Sorting, Counting, Enumeration | Sort, then look up every one-swap variant in a counter |
| 3266 | [Final Array State After K Multiplication Operations II](hard/3266-final-array-state-after-k-multiplication-operations-ii/solution.md) · [▶ animation](hard/3266-final-array-state-after-k-multiplication-operations-ii/animation.html) | Hard | Array, Heap (Priority Queue), Simulation | Heap simulation until a round-robin cycle, then fast power |
| 3267 | [Count Almost Equal Pairs II](hard/3267-count-almost-equal-pairs-ii/solution.md) · [▶ animation](hard/3267-count-almost-equal-pairs-ii/animation.html) | Hard | Array, Hash Table, Sorting, Counting, Enumeration | Sort, then look up every two-swap variant in a counter |
| 3270 | [Find the Key of the Numbers](easy/3270-find-the-key-of-the-numbers/solution.md) | Easy | Math | Digit-by-digit minimum with % 10 and / 10 |
| 3271 | [Hash Divided String](medium/3271-hash-divided-string/solution.md) | Medium | String, Simulation | Chunked simulation |
| 3272 | [Find the Count of Good Integers](hard/3272-find-the-count-of-good-integers/solution.md) · [▶ animation](hard/3272-find-the-count-of-good-integers/animation.html) | Hard | Hash Table, Math, Combinatorics, Enumeration | Enumerate palindromes, count digit permutations |
| 3273 | [Minimum Amount of Damage Dealt to Bob](hard/3273-minimum-amount-of-damage-dealt-to-bob/solution.md) · [▶ animation](hard/3273-minimum-amount-of-damage-dealt-to-bob/animation.html) | Hard | Array, Greedy, Sorting | Exchange-argument greedy sort |
| 3274 | [Check if Two Chessboard Squares Have the Same Color](easy/3274-check-if-two-chessboard-squares-have-the-same-color/solution.md) | Easy | Math, String | Parity of coordinates |
| 3275 | [K-th Nearest Obstacle Queries](medium/3275-k-th-nearest-obstacle-queries/solution.md) | Medium | Array, Heap (Priority Queue) | Max-heap of the k smallest distances |
| 3276 | [Select Cells in Grid With Maximum Score](hard/3276-select-cells-in-grid-with-maximum-score/solution.md) · [▶ animation](hard/3276-select-cells-in-grid-with-maximum-score/animation.html) | Hard | Array, Dynamic Programming, Bit Manipulation, Matrix, Bitmask | DP over values with a row bitmask |
| 3277 | [Maximum XOR Score Subarray Queries](hard/3277-maximum-xor-score-subarray-queries/solution.md) · [▶ animation](hard/3277-maximum-xor-score-subarray-queries/animation.html) | Hard | Array, Dynamic Programming | Interval DP on the XOR triangle |
| 3280 | [Convert Date to Binary](easy/3280-convert-date-to-binary/solution.md) | Easy | Math, String | Split and convert to binary |
| 3281 | [Maximize Score of Numbers in Ranges](medium/3281-maximize-score-of-numbers-in-ranges/solution.md) | Medium | Array, Binary Search, Greedy, Sorting | Binary search on the answer with a greedy check |
| 3282 | [Reach End of Array With Max Score](medium/3282-reach-end-of-array-with-max-score/solution.md) | Medium | Array, Greedy | Greedy: prefix maximum per step |
| 3283 | [Maximum Number of Moves to Kill All Pawns](hard/3283-maximum-number-of-moves-to-kill-all-pawns/solution.md) · [▶ animation](hard/3283-maximum-number-of-moves-to-kill-all-pawns/animation.html) | Hard | Array, Math, Bit Manipulation, Breadth-First Search, Game Theory, Bitmask | BFS distances plus minimax bitmask DP |
| 3285 | [Find Indices of Stable Mountains](easy/3285-find-indices-of-stable-mountains/solution.md) | Easy | Array | Single pass |
| 3286 | [Find a Safe Walk Through a Grid](medium/3286-find-a-safe-walk-through-a-grid/solution.md) | Medium | Array, Breadth-First Search, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path | 0-1 BFS |
| 3287 | [Find the Maximum Sequence Value of Array](hard/3287-find-the-maximum-sequence-value-of-array/solution.md) · [▶ animation](hard/3287-find-the-maximum-sequence-value-of-array/animation.html) | Hard | Array, Dynamic Programming, Bit Manipulation | Prefix/suffix DP over reachable OR values |
| 3288 | [Length of the Longest Increasing Path](hard/3288-length-of-the-longest-increasing-path/solution.md) · [▶ animation](hard/3288-length-of-the-longest-increasing-path/animation.html) | Hard | Array, Binary Search, Sorting, Longest Increasing Subsequence | LIS on the points below and above the fixed point |
| 3289 | [The Two Sneaky Numbers of Digitville](easy/3289-the-two-sneaky-numbers-of-digitville/solution.md) | Easy | Array, Hash Table, Math | Seen array to spot repeats |
| 3290 | [Maximum Multiplication Score](medium/3290-maximum-multiplication-score/solution.md) | Medium | Array, Dynamic Programming | Four-state DP over the picked count |
| 3291 | [Minimum Number of Valid Strings to Form Target I](medium/3291-minimum-number-of-valid-strings-to-form-target-i/solution.md) | Medium | Array, String, Binary Search, Dynamic Programming, Greedy, Trie, Segment Tree, Rolling Hash, String Matching, Hash Function | Z-function per word plus greedy jumps |
| 3292 | [Minimum Number of Valid Strings to Form Target II](hard/3292-minimum-number-of-valid-strings-to-form-target-ii/solution.md) · [▶ animation](hard/3292-minimum-number-of-valid-strings-to-form-target-ii/animation.html) | Hard | Array, String, Binary Search, Dynamic Programming, Greedy, Segment Tree, Rolling Hash, String Matching, Hash Function | Z-function per word plus greedy jumps |
| 3295 | [Report Spam Message](medium/3295-report-spam-message/solution.md) | Medium | Array, Hash Table, String | Hash set lookup with a counter |
| 3296 | [Minimum Number of Seconds to Make Mountain Height Zero](medium/3296-minimum-number-of-seconds-to-make-mountain-height-zero/solution.md) | Medium | Array, Math, Binary Search, Greedy, Heap (Priority Queue) | Binary search on the answer |
| 3297 | [Count Substrings That Can Be Rearranged to Contain a String I](medium/3297-count-substrings-that-can-be-rearranged-to-contain-a-string-i/solution.md) | Medium | Hash Table, String, Sliding Window | Sliding window with a missing-letter counter |
| 3298 | [Count Substrings That Can Be Rearranged to Contain a String II](hard/3298-count-substrings-that-can-be-rearranged-to-contain-a-string-ii/solution.md) · [▶ animation](hard/3298-count-substrings-that-can-be-rearranged-to-contain-a-string-ii/animation.html) | Hard | Hash Table, String, Sliding Window | Sliding window with a missing-letter counter |
| 3300 | [Minimum Element After Replacement With Digit Sum](easy/3300-minimum-element-after-replacement-with-digit-sum/solution.md) | Easy | Array, Math | Digit sum by repeated division |
| 3301 | [Maximize the Total Height of Unique Towers](medium/3301-maximize-the-total-height-of-unique-towers/solution.md) | Medium | Array, Greedy, Sorting | Sort descending and cap each height |
| 3302 | [Find the Lexicographically Smallest Valid Sequence](medium/3302-find-the-lexicographically-smallest-valid-sequence/solution.md) | Medium | Two Pointers, String, Dynamic Programming, Greedy | Suffix match table plus greedy with one mismatch |
| 3303 | [Find the Occurrence of First Almost Equal Substring](hard/3303-find-the-occurrence-of-first-almost-equal-substring/solution.md) · [▶ animation](hard/3303-find-the-occurrence-of-first-almost-equal-substring/animation.html) | Hard | String, String Matching, Knuth–Morris–Pratt Algorithm | Z-function on the string and its reverse (prefix + suffix match) |
| 3304 | [Find the K-th Character in String Game I](easy/3304-find-the-k-th-character-in-string-game-i/solution.md) | Easy | Math, Bit Manipulation, Recursion, Simulation | Popcount of k - 1 |
| 3305 | [Count of Substrings Containing Every Vowel and K Consonants I](medium/3305-count-of-substrings-containing-every-vowel-and-k-consonants-i/solution.md) | Medium | Hash Table, String, Sliding Window | Sliding window: at least k minus at least k + 1 |
| 3306 | [Count of Substrings Containing Every Vowel and K Consonants II](medium/3306-count-of-substrings-containing-every-vowel-and-k-consonants-ii/solution.md) | Medium | Hash Table, String, Sliding Window | Sliding window: at least k minus at least k + 1 |
| 3307 | [Find the K-th Character in String Game II](hard/3307-find-the-k-th-character-in-string-game-ii/solution.md) · [▶ animation](hard/3307-find-the-k-th-character-in-string-game-ii/animation.html) | Hard | Math, Bit Manipulation, Recursion | Binary digits of k - 1 select the shifting operations |
| 3309 | [Maximum Possible Number by Binary Concatenation](medium/3309-maximum-possible-number-by-binary-concatenation/solution.md) | Medium | Array, Bit Manipulation, Enumeration | Try all orders of the three binary strings |
| 3310 | [Remove Methods From Project](medium/3310-remove-methods-from-project/solution.md) | Medium | Depth-First Search, Breadth-First Search, Graph Theory | DFS for the reachable set, then check incoming edges |
| 3311 | [Construct 2D Grid Matching Graph Layout](hard/3311-construct-2d-grid-matching-graph-layout/solution.md) · [▶ animation](hard/3311-construct-2d-grid-matching-graph-layout/animation.html) | Hard | Array, Hash Table, Graph Theory, Matrix | Corner by minimum degree, build the first row, then peel rows |
| 3312 | [Sorted GCD Pair Queries](hard/3312-sorted-gcd-pair-queries/solution.md) · [▶ animation](hard/3312-sorted-gcd-pair-queries/animation.html) | Hard | Array, Hash Table, Math, Binary Search, Combinatorics, Counting, Number Theory, Prefix Sum, Euclidean Algorithm, Greatest Common Divisor | Exact-gcd pair counts by inclusion-exclusion over multiples, prefix sums and binary search |
| 3314 | [Construct the Minimum Bitwise Array I](easy/3314-construct-the-minimum-bitwise-array-i/solution.md) | Easy | Array, Bit Manipulation | Clear the top bit of the trailing ones |
| 3315 | [Construct the Minimum Bitwise Array II](medium/3315-construct-the-minimum-bitwise-array-ii/solution.md) | Medium | Array, Bit Manipulation | Clear the top bit of the trailing ones |
| 3316 | [Find Maximum Removals From Source String](medium/3316-find-maximum-removals-from-source-string/solution.md) | Medium | Array, Hash Table, Two Pointers, String, Dynamic Programming | Subsequence DP over source with removal counts |
| 3317 | [Find the Number of Possible Ways for an Event](hard/3317-find-the-number-of-possible-ways-for-an-event/solution.md) · [▶ animation](hard/3317-find-the-number-of-possible-ways-for-an-event/animation.html) | Hard | Math, Dynamic Programming, Combinatorics | Surjection DP with binomials and powers of y |
| 3318 | [Find X-Sum of All K-Long Subarrays I](easy/3318-find-x-sum-of-all-k-long-subarrays-i/solution.md) | Easy | Array, Hash Table, Sliding Window, Heap (Priority Queue) | Brute-force frequency count per window |
| 3319 | [K-th Largest Perfect Subtree Size in Binary Tree](medium/3319-k-th-largest-perfect-subtree-size-in-binary-tree/solution.md) | Medium | Tree, Depth-First Search, Sorting, Binary Tree | Post-order DFS returning perfect height |
| 3320 | [Count The Number of Winning Sequences](hard/3320-count-the-number-of-winning-sequences/solution.md) · [▶ animation](hard/3320-count-the-number-of-winning-sequences/animation.html) | Hard | String, Dynamic Programming | DP over last move and score difference |
| 3321 | [Find X-Sum of All K-Long Subarrays II](hard/3321-find-x-sum-of-all-k-long-subarrays-ii/solution.md) · [▶ animation](hard/3321-find-x-sum-of-all-k-long-subarrays-ii/animation.html) | Hard | Array, Hash Table, Sliding Window, Heap (Priority Queue) | Sliding window with an offline-compressed Fenwick tree |
| 3324 | [Find the Sequence of Strings Appeared on the Screen](medium/3324-find-the-sequence-of-strings-appeared-on-the-screen/solution.md) | Medium | String, Simulation | Direct simulation |
| 3325 | [Count Substrings With K-Frequency Characters I](medium/3325-count-substrings-with-k-frequency-characters-i/solution.md) | Medium | Hash Table, String, Sliding Window | Sliding window |
| 3326 | [Minimum Division Operations to Make Array Non Decreasing](medium/3326-minimum-division-operations-to-make-array-non-decreasing/solution.md) | Medium | Array, Math, Greedy, Number Theory | Greedy right to left with a smallest-prime-factor sieve |
| 3327 | [Check if DFS Strings Are Palindromes](hard/3327-check-if-dfs-strings-are-palindromes/solution.md) · [▶ animation](hard/3327-check-if-dfs-strings-are-palindromes/animation.html) | Hard | Array, Hash Table, String, Tree, Depth-First Search, Hash Function | Post-order string plus Manacher |
| 3330 | [Find the Original Typed String I](easy/3330-find-the-original-typed-string-i/solution.md) | Easy | String | Count adjacent equal letters |
| 3331 | [Find Subtree Sizes After Changes](medium/3331-find-subtree-sizes-after-changes/solution.md) | Medium | Array, Hash Table, String, Tree, Depth-First Search | DFS with a per-letter ancestor stack |
| 3332 | [Maximum Points Tourist Can Earn](medium/3332-maximum-points-tourist-can-earn/solution.md) | Medium | Array, Dynamic Programming, Matrix | DP over days and current city |
| 3333 | [Find the Original Typed String II](hard/3333-find-the-original-typed-string-ii/solution.md) · [▶ animation](hard/3333-find-the-original-typed-string-ii/animation.html) | Hard | String, Dynamic Programming, Prefix Sum | Complement counting with prefix-sum DP |
| 3334 | [Find the Maximum Factor Score of Array](medium/3334-find-the-maximum-factor-score-of-array/solution.md) | Medium | Array, Math, Number Theory, Least Common Multiple | Prefix and suffix GCD/LCM |
| 3335 | [Total Characters in String After Transformations I](medium/3335-total-characters-in-string-after-transformations-i/solution.md) | Medium | Hash Table, Math, String, Dynamic Programming, Counting | Count DP over 26 letters |
| 3336 | [Find the Number of Subsequences With Equal GCD](hard/3336-find-the-number-of-subsequences-with-equal-gcd/solution.md) · [▶ animation](hard/3336-find-the-number-of-subsequences-with-equal-gcd/animation.html) | Hard | Array, Math, Dynamic Programming, Number Theory, Euclidean Algorithm, Greatest Common Divisor | DP over pairs of running GCDs |
| 3337 | [Total Characters in String After Transformations II](hard/3337-total-characters-in-string-after-transformations-ii/solution.md) · [▶ animation](hard/3337-total-characters-in-string-after-transformations-ii/animation.html) | Hard | Hash Table, Math, String, Dynamic Programming, Counting | Matrix exponentiation on letter counts |
| 3340 | [Check Balanced String](easy/3340-check-balanced-string/solution.md) | Easy | String | Alternating digit sum |
| 3341 | [Find Minimum Time to Reach Last Room I](medium/3341-find-minimum-time-to-reach-last-room-i/solution.md) | Medium | Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path | Dijkstra on a grid with waiting |
| 3342 | [Find Minimum Time to Reach Last Room II](medium/3342-find-minimum-time-to-reach-last-room-ii/solution.md) | Medium | Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path | Dijkstra with parity-based step cost |
| 3343 | [Count Number of Balanced Permutations](hard/3343-count-number-of-balanced-permutations/solution.md) · [▶ animation](hard/3343-count-number-of-balanced-permutations/animation.html) | Hard | Math, String, Dynamic Programming, Combinatorics | Knapsack DP with multinomial counting |
| 3345 | [Smallest Divisible Digit Product I](easy/3345-smallest-divisible-digit-product-i/solution.md) | Easy | Math, Enumeration | Brute-force search upward |
| 3346 | [Maximum Frequency of an Element After Performing Operations I](medium/3346-maximum-frequency-of-an-element-after-performing-operations-i/solution.md) | Medium | Array, Binary Search, Sliding Window, Sorting, Prefix Sum | Sorting, binary search and sliding window |
| 3347 | [Maximum Frequency of an Element After Performing Operations II](hard/3347-maximum-frequency-of-an-element-after-performing-operations-ii/solution.md) · [▶ animation](hard/3347-maximum-frequency-of-an-element-after-performing-operations-ii/animation.html) | Hard | Array, Binary Search, Sliding Window, Sorting, Prefix Sum | Sorting, binary search and sliding window |
| 3348 | [Smallest Divisible Digit Product II](hard/3348-smallest-divisible-digit-product-ii/solution.md) · [▶ animation](hard/3348-smallest-divisible-digit-product-ii/animation.html) | Hard | Math, String, Backtracking, Greedy, Number Theory | Greedy suffix with prime-factor need |
| 3349 | [Adjacent Increasing Subarrays Detection I](easy/3349-adjacent-increasing-subarrays-detection-i/solution.md) | Easy | Array | Increasing run lengths |
| 3350 | [Adjacent Increasing Subarrays Detection II](medium/3350-adjacent-increasing-subarrays-detection-ii/solution.md) | Medium | Array, Binary Search | Increasing run lengths |
| 3351 | [Sum of Good Subsequences](hard/3351-sum-of-good-subsequences/solution.md) · [▶ animation](hard/3351-sum-of-good-subsequences/animation.html) | Hard | Array, Hash Table, Dynamic Programming | Hash-map DP of count and sum of subsequences ending at each value |
| 3352 | [Count K-Reducible Numbers Less Than N](hard/3352-count-k-reducible-numbers-less-than-n/solution.md) · [▶ animation](hard/3352-count-k-reducible-numbers-less-than-n/animation.html) | Hard | Math, String, Dynamic Programming, Combinatorics | Popcount step table plus binary digit counting with binomials |
| 3354 | [Make Array Elements Equal to Zero](easy/3354-make-array-elements-equal-to-zero/solution.md) | Easy | Array, Simulation, Prefix Sum | Prefix sums: compare the totals on both sides of each zero |
| 3355 | [Zero Array Transformation I](medium/3355-zero-array-transformation-i/solution.md) | Medium | Array, Prefix Sum | Difference array of query coverage |
| 3356 | [Zero Array Transformation II](medium/3356-zero-array-transformation-ii/solution.md) | Medium | Array, Two Pointers, Binary Search, Prefix Sum | Sweep with a difference array, adding queries only when needed |
| 3357 | [Minimize the Maximum Adjacent Element Difference](hard/3357-minimize-the-maximum-adjacent-element-difference/solution.md) · [▶ animation](hard/3357-minimize-the-maximum-adjacent-element-difference/animation.html) | Hard | Array, Binary Search, Greedy | Binary search on the answer with two fill values fixed by the bound |
| 3360 | [Stone Removal Game](easy/3360-stone-removal-game/solution.md) | Easy | Math, Simulation | Direct simulation |
| 3361 | [Shift Distance Between Two Strings](medium/3361-shift-distance-between-two-strings/solution.md) | Medium | Array, String, Prefix Sum | Circular prefix sums of shift costs |
| 3362 | [Zero Array Transformation III](medium/3362-zero-array-transformation-iii/solution.md) | Medium | Array, Two Pointers, Greedy, Sorting, Heap (Priority Queue), Prefix Sum | Sweep with a max-heap of right ends, greedily keeping the farthest-reaching queries |
| 3363 | [Find the Maximum Number of Fruits Collected](hard/3363-find-the-maximum-number-of-fruits-collected/solution.md) · [▶ animation](hard/3363-find-the-maximum-number-of-fruits-collected/animation.html) | Hard | Array, Dynamic Programming, Matrix | Diagonal path plus a row-by-row DP for each of the other two children |
| 3364 | [Minimum Positive Sum Subarray](easy/3364-minimum-positive-sum-subarray/solution.md) | Easy | Array, Sliding Window, Prefix Sum | Enumerate all subarrays with running sums |
| 3365 | [Rearrange K Substrings to Form Target String](medium/3365-rearrange-k-substrings-to-form-target-string/solution.md) | Medium | Hash Table, String, Sorting | Compare the multisets of fixed-length chunks |
| 3366 | [Minimum Array Sum](medium/3366-minimum-array-sum/solution.md) | Medium | Array, Dynamic Programming | DP over items with counts of each operation used |
| 3367 | [Maximize Sum of Weights after Edge Removals](hard/3367-maximize-sum-of-weights-after-edge-removals/solution.md) · [▶ animation](hard/3367-maximize-sum-of-weights-after-edge-removals/animation.html) | Hard | Dynamic Programming, Tree, Depth-First Search, Sorting | Tree DP keeping the best k or k-1 child-edge gains |
| 3370 | [Smallest Number With All Set Bits](easy/3370-smallest-number-with-all-set-bits/solution.md) | Easy | Math, Bit Manipulation | Next all-ones bit pattern |
| 3371 | [Identify the Largest Outlier in an Array](medium/3371-identify-the-largest-outlier-in-an-array/solution.md) | Medium | Array, Hash Table, Counting, Enumeration | Total sum with a value-count map |
| 3372 | [Maximize the Number of Target Nodes After Connecting Trees I](medium/3372-maximize-the-number-of-target-nodes-after-connecting-trees-i/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search | BFS from every node, best helper node in the second tree |
| 3373 | [Maximize the Number of Target Nodes After Connecting Trees II](hard/3373-maximize-the-number-of-target-nodes-after-connecting-trees-ii/solution.md) · [▶ animation](hard/3373-maximize-the-number-of-target-nodes-after-connecting-trees-ii/animation.html) | Hard | Tree, Depth-First Search, Breadth-First Search | Two-coloring of both trees by depth parity |
| 3375 | [Minimum Operations to Make Array Values Equal to K](easy/3375-minimum-operations-to-make-array-values-equal-to-k/solution.md) | Easy | Array, Hash Table | Count distinct values above k |
| 3376 | [Minimum Time to Break Locks I](medium/3376-minimum-time-to-break-locks-i/solution.md) | Medium | Array, Dynamic Programming, Backtracking, Bit Manipulation, Breadth-First Search, Bitmask | Bitmask DP over broken locks |
| 3377 | [Digit Operations to Make Two Integers Equal](medium/3377-digit-operations-to-make-two-integers-equal/solution.md) | Medium | Math, Graph Theory, Heap (Priority Queue), Number Theory, Shortest Path | Dijkstra over non-prime numbers with node-weighted costs |
| 3378 | [Count Connected Components in LCM Graph](hard/3378-count-connected-components-in-lcm-graph/solution.md) · [▶ animation](hard/3378-count-connected-components-in-lcm-graph/animation.html) | Hard | Array, Hash Table, Math, Union-Find, Number Theory, Least Common Multiple, Euclidean Algorithm, Greatest Common Divisor | Union-find over multiples up to the threshold |
| 3379 | [Transformed Array](easy/3379-transformed-array/solution.md) | Easy | Array, Simulation | Circular index arithmetic |
| 3380 | [Maximum Area Rectangle With Point Constraints I](medium/3380-maximum-area-rectangle-with-point-constraints-i/solution.md) | Medium | Array, Math, Binary Indexed Tree, Segment Tree, Geometry, Sorting, Enumeration | Enumerate diagonal pairs and check the box |
| 3381 | [Maximum Subarray Sum With Length Divisible by K](medium/3381-maximum-subarray-sum-with-length-divisible-by-k/solution.md) | Medium | Array, Hash Table, Prefix Sum | Prefix sums with minimum per index remainder |
| 3382 | [Maximum Area Rectangle With Point Constraints II](hard/3382-maximum-area-rectangle-with-point-constraints-ii/solution.md) · [▶ animation](hard/3382-maximum-area-rectangle-with-point-constraints-ii/animation.html) | Hard | Array, Math, Binary Indexed Tree, Segment Tree, Geometry, Sorting | Sweep by x with adjacent y-pairs and a Fenwick tree |
| 3386 | [Button with Longest Push Time](easy/3386-button-with-longest-push-time/solution.md) | Easy | Array | Single pass over consecutive time differences |
| 3387 | [Maximize Amount After Two Days of Conversions](medium/3387-maximize-amount-after-two-days-of-conversions/solution.md) | Medium | Array, String, Depth-First Search, Breadth-First Search, Graph Theory | DFS conversion rates per day, combine through a shared currency |
| 3388 | [Count Beautiful Splits in an Array](medium/3388-count-beautiful-splits-in-an-array/solution.md) | Medium | Array, Dynamic Programming | Z-function plus rolling LCP rows |
| 3389 | [Minimum Operations to Make Character Frequencies Equal](hard/3389-minimum-operations-to-make-character-frequencies-equal/solution.md) · [▶ animation](hard/3389-minimum-operations-to-make-character-frequencies-equal/animation.html) | Hard | Hash Table, String, Dynamic Programming, Counting, Enumeration | Enumerate target frequency, DP over letters with shift-to-next carry |
| 3392 | [Count Subarrays of Length Three With a Condition](easy/3392-count-subarrays-of-length-three-with-a-condition/solution.md) | Easy | Array | Sliding window of size three |
| 3393 | [Count Paths With the Given XOR Value](medium/3393-count-paths-with-the-given-xor-value/solution.md) | Medium | Array, Dynamic Programming, Bit Manipulation, Matrix | Grid DP over (cell, XOR value) |
| 3394 | [Check if Grid can be Cut into Sections](medium/3394-check-if-grid-can-be-cut-into-sections/solution.md) | Medium | Array, Sorting | Sort intervals per axis and count gaps |
| 3395 | [Subsequences with a Unique Middle Mode I](hard/3395-subsequences-with-a-unique-middle-mode-i/solution.md) · [▶ animation](hard/3395-subsequences-with-a-unique-middle-mode-i/animation.html) | Hard | Array, Hash Table, Math, Combinatorics | Fix the middle, count by occurrences of its value with inclusion-exclusion |
| 3396 | [Minimum Number of Operations to Make Elements in Array Distinct](easy/3396-minimum-number-of-operations-to-make-elements-in-array-distinct/solution.md) | Easy | Array, Hash Table | Scan from the right for the last duplicate |
| 3397 | [Maximum Number of Distinct Elements After Operations](medium/3397-maximum-number-of-distinct-elements-after-operations/solution.md) | Medium | Array, Greedy, Sorting | Sort and greedily take the smallest free value |
| 3398 | [Smallest Substring With Identical Characters I](hard/3398-smallest-substring-with-identical-characters-i/solution.md) · [▶ animation](hard/3398-smallest-substring-with-identical-characters-i/animation.html) | Hard | Array, Binary Search, Enumeration | Binary search on the answer, run splitting |
| 3399 | [Smallest Substring With Identical Characters II](hard/3399-smallest-substring-with-identical-characters-ii/solution.md) · [▶ animation](hard/3399-smallest-substring-with-identical-characters-ii/animation.html) | Hard | String, Binary Search | Binary search on the answer, run splitting |
| 3402 | [Minimum Operations to Make Columns Strictly Increasing](easy/3402-minimum-operations-to-make-columns-strictly-increasing/solution.md) | Easy | Array, Greedy, Matrix | Greedy: raise each cell to just above the one above it |
| 3403 | [Find the Lexicographically Largest String From the Box I](medium/3403-find-the-lexicographically-largest-string-from-the-box-i/solution.md) | Medium | Two Pointers, String, Enumeration | Longest allowed piece from every start, keep the maximum |
| 3404 | [Count Special Subsequences](medium/3404-count-special-subsequences/solution.md) | Medium | Array, Hash Table, Math, Enumeration | Count reduced ratios of the left pair, look them up from the right pair |
| 3405 | [Count the Number of Arrays with K Matching Adjacent Elements](hard/3405-count-the-number-of-arrays-with-k-matching-adjacent-elements/solution.md) · [▶ animation](hard/3405-count-the-number-of-arrays-with-k-matching-adjacent-elements/animation.html) | Hard | Math, Combinatorics, Fermat's Little Theorem | Closed formula C(n-1, k) · m · (m-1)^(n-1-k) with modular inverses |
| 3407 | [Substring Matching Pattern](easy/3407-substring-matching-pattern/solution.md) | Easy | String, String Matching | Greedy: earliest match of the left part, then search the right part after it |
| 3408 | [Design Task Manager](medium/3408-design-task-manager/solution.md) | Medium | Hash Table, Design, Heap (Priority Queue), Ordered Set | Max-heap with lazy deletion checked against a hash map |
| 3409 | [Longest Subsequence With Decreasing Adjacent Difference](medium/3409-longest-subsequence-with-decreasing-adjacent-difference/solution.md) | Medium | Array, Dynamic Programming | DP over (last value, last difference) with suffix maxima |
| 3410 | [Maximize Subarray Sum After Removing All Occurrences of One Element](hard/3410-maximize-subarray-sum-after-removing-all-occurrences-of-one-element/solution.md) · [▶ animation](hard/3410-maximize-subarray-sum-after-removing-all-occurrences-of-one-element/animation.html) | Hard | Array, Hash Table, Divide and Conquer, Dynamic Programming, Segment Tree, Prefix Sum | Segment tree of max-subarray nodes; zero out each negative value in turn |
| 3411 | [Maximum Subarray With Equal Products](easy/3411-maximum-subarray-with-equal-products/solution.md) | Easy | Array, Math, Sliding Window, Enumeration, Number Theory | Enumerate subarrays with running gcd, lcm and product, stop when the product is too big |
| 3412 | [Find Mirror Score of a String](medium/3412-find-mirror-score-of-a-string/solution.md) | Medium | Hash Table, String, Stack, Simulation | One stack of unmarked indexes per letter |
| 3413 | [Maximum Coins From K Consecutive Bags](medium/3413-maximum-coins-from-k-consecutive-bags/solution.md) | Medium | Array, Binary Search, Greedy, Sliding Window, Sorting, Prefix Sum | Sliding window anchored at segment ends, run on the line and its mirror |
| 3414 | [Maximum Score of Non-overlapping Intervals](hard/3414-maximum-score-of-non-overlapping-intervals/solution.md) · [▶ animation](hard/3414-maximum-score-of-non-overlapping-intervals/animation.html) | Hard | Array, Binary Search, Dynamic Programming, Sorting | DP over (position in start order, intervals left) carrying weight and index list |
| 3417 | [Zigzag Grid Traversal With Skip](easy/3417-zigzag-grid-traversal-with-skip/solution.md) | Easy | Array, Matrix, Simulation | Simulate the snake order with one global take/skip flag |
| 3418 | [Maximum Amount of Money Robot Can Earn](medium/3418-maximum-amount-of-money-robot-can-earn/solution.md) | Medium | Array, Dynamic Programming, Matrix | Grid DP with an extra dimension for neutralisations used |
| 3419 | [Minimize the Maximum Edge Weight of Graph](medium/3419-minimize-the-maximum-edge-weight-of-graph/solution.md) | Medium | Binary Search, Depth-First Search, Breadth-First Search, Graph Theory, Shortest Path | Binary search on the answer + BFS on reversed edges |
| 3420 | [Count Non-Decreasing Subarrays After K Operations](hard/3420-count-non-decreasing-subarrays-after-k-operations/solution.md) · [▶ animation](hard/3420-count-non-decreasing-subarrays-after-k-operations/animation.html) | Hard | Array, Stack, Segment Tree, Queue, Sliding Window, Monotonic Stack, Monotonic Queue | Two pointers with a deque of prefix-maximum blocks |
| 3423 | [Maximum Difference Between Adjacent Elements in a Circular Array](easy/3423-maximum-difference-between-adjacent-elements-in-a-circular-array/solution.md) | Easy | Array | Single pass with wrap-around index |
| 3424 | [Minimum Cost to Make Arrays Identical](medium/3424-minimum-cost-to-make-arrays-identical/solution.md) | Medium | Array, Greedy, Sorting | Compare direct cost with sorted matching plus k |
| 3425 | [Longest Special Path](hard/3425-longest-special-path/solution.md) · [▶ animation](hard/3425-longest-special-path/animation.html) | Hard | Array, Hash Table, Tree, Depth-First Search, Prefix Sum | DFS with a sliding window over the root path |
| 3426 | [Manhattan Distances of All Arrangements of Pieces](hard/3426-manhattan-distances-of-all-arrangements-of-pieces/solution.md) · [▶ animation](hard/3426-manhattan-distances-of-all-arrangements-of-pieces/animation.html) | Hard | Math, Combinatorics | Contribution of each cell pair times a binomial coefficient |
| 3427 | [Sum of Variable Length Subarrays](easy/3427-sum-of-variable-length-subarrays/solution.md) | Easy | Array, Prefix Sum | Prefix sums |
| 3428 | [Maximum and Minimum Sums of at Most Size K Subsequences](medium/3428-maximum-and-minimum-sums-of-at-most-size-k-subsequences/solution.md) | Medium | Array, Math, Dynamic Programming, Sorting, Combinatorics | Sort and count each element's contribution with binomials |
| 3429 | [Paint House IV](medium/3429-paint-house-iv/solution.md) | Medium | Array, Dynamic Programming | DP over mirrored pairs from the ends inward |
| 3430 | [Maximum and Minimum Sums of at Most Size K Subarrays](hard/3430-maximum-and-minimum-sums-of-at-most-size-k-subarrays/solution.md) · [▶ animation](hard/3430-maximum-and-minimum-sums-of-at-most-size-k-subarrays/animation.html) | Hard | Array, Math, Stack, Monotonic Stack | Monotonic stack contribution with a length cap |
| 3432 | [Count Partitions with Even Sum Difference](easy/3432-count-partitions-with-even-sum-difference/solution.md) | Easy | Array, Math, Prefix Sum | Parity of the total sum |
| 3433 | [Count Mentions Per User](medium/3433-count-mentions-per-user/solution.md) | Medium | Array, Math, Sorting, Simulation | Sort events, then simulate with online-again times |
| 3434 | [Maximum Frequency After Subarray Operation](medium/3434-maximum-frequency-after-subarray-operation/solution.md) | Medium | Array, Hash Table, Dynamic Programming, Greedy, Enumeration, Prefix Sum | Kadane's algorithm per candidate value |
| 3435 | [Frequencies of Shortest Supersequences](hard/3435-frequencies-of-shortest-supersequences/solution.md) · [▶ animation](hard/3435-frequencies-of-shortest-supersequences/animation.html) | Hard | Array, String, Bit Manipulation, Graph Theory, Topological Sort, Enumeration | Bitmask DP for largest acyclic letter sets |
| 3438 | [Find Valid Pair of Adjacent Digits in String](easy/3438-find-valid-pair-of-adjacent-digits-in-string/solution.md) | Easy | Hash Table, String, Counting | Frequency count, then scan adjacent pairs |
| 3439 | [Reschedule Meetings for Maximum Free Time I](medium/3439-reschedule-meetings-for-maximum-free-time-i/solution.md) | Medium | Array, Greedy, Sliding Window | Sliding window over gaps |
| 3440 | [Reschedule Meetings for Maximum Free Time II](medium/3440-reschedule-meetings-for-maximum-free-time-ii/solution.md) | Medium | Array, Greedy, Enumeration | Prefix and suffix maximum of gaps |
| 3441 | [Minimum Cost Good Caption](hard/3441-minimum-cost-good-caption/solution.md) · [▶ animation](hard/3441-minimum-cost-good-caption/animation.html) | Hard | String, Dynamic Programming | Suffix DP over runs with greedy rebuild |
| 3442 | [Maximum Difference Between Even and Odd Frequency I](easy/3442-maximum-difference-between-even-and-odd-frequency-i/solution.md) | Easy | Hash Table, String, Counting | Frequency count |
| 3443 | [Maximum Manhattan Distance After K Changes](medium/3443-maximum-manhattan-distance-after-k-changes/solution.md) | Medium | Hash Table, Math, String, Counting | Prefix counts with a greedy bound |
| 3444 | [Minimum Increments for Target Multiples in an Array](hard/3444-minimum-increments-for-target-multiples-in-an-array/solution.md) · [▶ animation](hard/3444-minimum-increments-for-target-multiples-in-an-array/animation.html) | Hard | Array, Math, Dynamic Programming, Bit Manipulation, Number Theory, Bitmask | Bitmask DP over target subsets with LCM |
| 3445 | [Maximum Difference Between Even and Odd Frequency II](hard/3445-maximum-difference-between-even-and-odd-frequency-ii/solution.md) · [▶ animation](hard/3445-maximum-difference-between-even-and-odd-frequency-ii/animation.html) | Hard | String, Sliding Window, Enumeration, Prefix Sum | Prefix sums with parity states and two pointers |
| 3446 | [Sort Matrix by Diagonals](medium/3446-sort-matrix-by-diagonals/solution.md) | Medium | Array, Sorting, Matrix | Sort each diagonal |
| 3447 | [Assign Elements to Groups with Constraints](medium/3447-assign-elements-to-groups-with-constraints/solution.md) | Medium | Array, Hash Table | Sieve over multiples |
| 3448 | [Count Substrings Divisible By Last Digit](hard/3448-count-substrings-divisible-by-last-digit/solution.md) · [▶ animation](hard/3448-count-substrings-divisible-by-last-digit/animation.html) | Hard | String, Dynamic Programming | DP on remainders for each divisor |
| 3449 | [Maximize the Minimum Game Score](hard/3449-maximize-the-minimum-game-score/solution.md) · [▶ animation](hard/3449-maximize-the-minimum-game-score/animation.html) | Hard | Array, Binary Search, Greedy | Binary search on the answer with greedy check |
| 3452 | [Sum of Good Numbers](easy/3452-sum-of-good-numbers/solution.md) | Easy | Array | Direct scan |
| 3453 | [Separate Squares I](medium/3453-separate-squares-i/solution.md) | Medium | Array, Binary Search | Sweep line over y with exact area |
| 3454 | [Separate Squares II](hard/3454-separate-squares-ii/solution.md) · [▶ animation](hard/3454-separate-squares-ii/animation.html) | Hard | Array, Binary Search, Segment Tree, Sweep Line | Sweep line with a segment tree over x, then interpolate inside one strip |
| 3455 | [Shortest Matching Substring](hard/3455-shortest-matching-substring/solution.md) · [▶ animation](hard/3455-shortest-matching-substring/animation.html) | Hard | Two Pointers, String, Binary Search, String Matching | KMP occurrence lists and two pointers around the middle part |
| 3456 | [Find Special Substring of Length K](easy/3456-find-special-substring-of-length-k/solution.md) | Easy | String | Scan maximal runs |
| 3457 | [Eat Pizzas!](medium/3457-eat-pizzas/solution.md) | Medium | Array, Greedy, Sorting | Sort, then greedily take the heaviest for odd days |
| 3458 | [Select K Disjoint Special Substrings](medium/3458-select-k-disjoint-special-substrings/solution.md) | Medium | Hash Table, String, Dynamic Programming, Greedy, Sorting | Closed intervals per character, then greedy interval scheduling |
| 3459 | [Length of Longest V-Shaped Diagonal Segment](hard/3459-length-of-longest-v-shaped-diagonal-segment/solution.md) · [▶ animation](hard/3459-length-of-longest-v-shaped-diagonal-segment/animation.html) | Hard | Array, Dynamic Programming, Memoization, Matrix | DP per diagonal direction with and without the turn |
| 3461 | [Check If Digits Are Equal in String After Operations I](easy/3461-check-if-digits-are-equal-in-string-after-operations-i/solution.md) | Easy | Math, String, Simulation, Combinatorics, Number Theory | Simulation |
| 3462 | [Maximum Sum With at Most K Elements](medium/3462-maximum-sum-with-at-most-k-elements/solution.md) | Medium | Array, Greedy, Sorting, Heap (Priority Queue), Matrix | Take each row's best, then the global top k |
| 3463 | [Check If Digits Are Equal in String After Operations II](hard/3463-check-if-digits-are-equal-in-string-after-operations-ii/solution.md) · [▶ animation](hard/3463-check-if-digits-are-equal-in-string-after-operations-ii/animation.html) | Hard | Math, String, Combinatorics, Number Theory | Binomial coefficients mod 10 with Lucas and CRT |
| 3464 | [Maximize the Distance Between Points on a Square](hard/3464-maximize-the-distance-between-points-on-a-square/solution.md) · [▶ animation](hard/3464-maximize-the-distance-between-points-on-a-square/animation.html) | Hard | Array, Math, Binary Search, Geometry, Sorting | Binary search on the answer with a greedy walk around the perimeter |
| 3467 | [Transform Array by Parity](easy/3467-transform-array-by-parity/solution.md) | Easy | Array, Sorting, Counting | Count the evens |
| 3468 | [Find the Number of Copy Arrays](medium/3468-find-the-number-of-copy-arrays/solution.md) | Medium | Array, Math | Intersect the ranges allowed for the first element |
| 3469 | [Find Minimum Cost to Remove Array Elements](medium/3469-find-minimum-cost-to-remove-array-elements/solution.md) | Medium | Array, Dynamic Programming | DP over (carried element, position) |
| 3470 | [Permutations IV](hard/3470-permutations-iv/solution.md) · [▶ animation](hard/3470-permutations-iv/animation.html) | Hard | Array, Math, Combinatorics, Enumeration | Count completions with factorials and build greedily |
| 3471 | [Find the Largest Almost Missing Integer](easy/3471-find-the-largest-almost-missing-integer/solution.md) | Easy | Array, Hash Table | Case analysis on k with counting |
| 3472 | [Longest Palindromic Subsequence After at Most K Operations](medium/3472-longest-palindromic-subsequence-after-at-most-k-operations/solution.md) | Medium | String, Dynamic Programming | Interval DP with an operation budget |
| 3473 | [Sum of K Subarrays With Length at Least M](medium/3473-sum-of-k-subarrays-with-length-at-least-m/solution.md) | Medium | Array, Dynamic Programming, Prefix Sum | Layered DP with running prefix-sum maximum |
| 3474 | [Lexicographically Smallest Generated String](hard/3474-lexicographically-smallest-generated-string/solution.md) · [▶ animation](hard/3474-lexicographically-smallest-generated-string/animation.html) | Hard | String, Greedy, String Matching | Greedy fill then break windows from the right |
| 3477 | [Fruits Into Baskets II](easy/3477-fruits-into-baskets-ii/solution.md) | Easy | Array, Binary Search, Segment Tree, Simulation, Ordered Set | Simulation with a used-basket scan |
| 3478 | [Choose K Elements With Maximum Sum](medium/3478-choose-k-elements-with-maximum-sum/solution.md) | Medium | Array, Sorting, Heap (Priority Queue) | Sort by key and keep top k in a min-heap |
| 3479 | [Fruits Into Baskets III](medium/3479-fruits-into-baskets-iii/solution.md) | Medium | Array, Binary Search, Segment Tree, Ordered Set | Max segment tree descent for leftmost fit |
| 3480 | [Maximize Subarrays After Removing One Conflicting Pair](hard/3480-maximize-subarrays-after-removing-one-conflicting-pair/solution.md) · [▶ animation](hard/3480-maximize-subarrays-after-removing-one-conflicting-pair/animation.html) | Hard | Array, Segment Tree, Enumeration, Prefix Sum | Sweep right ends tracking two largest left bounds |
| 3483 | [Unique 3-Digit Even Numbers](easy/3483-unique-3-digit-even-numbers/solution.md) | Easy | Array, Hash Table, Recursion, Enumeration | Enumerate candidates against digit counts |
| 3484 | [Design Spreadsheet](medium/3484-design-spreadsheet/solution.md) | Medium | Array, Hash Table, String, Design, Matrix | Hash map of set cells and formula parsing |
| 3485 | [Longest Common Prefix of K Strings After Removal](hard/3485-longest-common-prefix-of-k-strings-after-removal/solution.md) · [▶ animation](hard/3485-longest-common-prefix-of-k-strings-after-removal/animation.html) | Hard | Array, String, Trie | Trie with prefix counts per depth |
| 3486 | [Longest Special Path II](hard/3486-longest-special-path-ii/solution.md) · [▶ animation](hard/3486-longest-special-path-ii/animation.html) | Hard | Array, Hash Table, Tree, Depth-First Search, Prefix Sum | DFS with a two-largest-repeat sliding window |
| 3487 | [Maximum Unique Subarray Sum After Deletion](easy/3487-maximum-unique-subarray-sum-after-deletion/solution.md) | Easy | Array, Hash Table, Greedy | Greedy sum of distinct positives |
| 3488 | [Closest Equal Element Queries](medium/3488-closest-equal-element-queries/solution.md) | Medium | Array, Hash Table, Binary Search | Group indices by value, circular neighbours |
| 3489 | [Zero Array Transformation IV](medium/3489-zero-array-transformation-iv/solution.md) | Medium | Array, Dynamic Programming | Per-index subset-sum DP over the queries |
| 3490 | [Count Beautiful Numbers](hard/3490-count-beautiful-numbers/solution.md) · [▶ animation](hard/3490-count-beautiful-numbers/animation.html) | Hard | Dynamic Programming | Digit DP over (digit sum, digit product) |
| 3492 | [Maximum Containers on a Ship](easy/3492-maximum-containers-on-a-ship/solution.md) | Easy | Math | Minimum of two limits |
| 3493 | [Properties Graph](medium/3493-properties-graph/solution.md) | Medium | Array, Hash Table, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Distinct-value sets + union-find |
| 3494 | [Find the Minimum Amount of Time to Brew Potions](medium/3494-find-the-minimum-amount-of-time-to-brew-potions/solution.md) | Medium | Array, Simulation, Prefix Sum | Greedy earliest start with prefix sums |
| 3495 | [Minimum Operations to Make Array Elements Zero](hard/3495-minimum-operations-to-make-array-elements-zero/solution.md) · [▶ animation](hard/3495-minimum-operations-to-make-array-elements-zero/animation.html) | Hard | Array, Math, Bit Manipulation | Count steps per power-of-4 band, pair them up |
| 3498 | [Reverse Degree of a String](easy/3498-reverse-degree-of-a-string/solution.md) | Easy | String, Simulation | Single pass with weighted sum |
| 3499 | [Maximize Active Section with Trade I](medium/3499-maximize-active-section-with-trade-i/solution.md) | Medium | String, Enumeration | Run-length encoding, best adjacent pair of zero runs |
| 3500 | [Minimum Cost to Divide Array Into Subarrays](hard/3500-minimum-cost-to-divide-array-into-subarrays/solution.md) · [▶ animation](hard/3500-minimum-cost-to-divide-array-into-subarrays/animation.html) | Hard | Array, Dynamic Programming, Prefix Sum, Li Chao Tree | Partition DP with suffix-sum rewrite of the index term |
| 3501 | [Maximize Active Section with Trade II](hard/3501-maximize-active-section-with-trade-ii/solution.md) · [▶ animation](hard/3501-maximize-active-section-with-trade-ii/animation.html) | Hard | Array, String, Binary Search, Segment Tree | Zero runs + binary search + sparse table on adjacent pair sums |
| 3502 | [Minimum Cost to Reach Every Position](easy/3502-minimum-cost-to-reach-every-position/solution.md) | Easy | Array | Running prefix minimum |
| 3503 | [Longest Palindrome After Substring Concatenation I](medium/3503-longest-palindrome-after-substring-concatenation-i/solution.md) | Medium | Two Pointers, String, Dynamic Programming, Enumeration | Mirror-match DP + longest palindrome at each boundary |
| 3504 | [Longest Palindrome After Substring Concatenation II](hard/3504-longest-palindrome-after-substring-concatenation-ii/solution.md) · [▶ animation](hard/3504-longest-palindrome-after-substring-concatenation-ii/animation.html) | Hard | Two Pointers, String, Dynamic Programming | Mirror-match DP plus longest palindrome at each end |
| 3505 | [Minimum Operations to Make Elements Within K Subarrays Equal](hard/3505-minimum-operations-to-make-elements-within-k-subarrays-equal/solution.md) · [▶ animation](hard/3505-minimum-operations-to-make-elements-within-k-subarrays-equal/animation.html) | Hard | Array, Hash Table, Math, Dynamic Programming, Sliding Window, Heap (Priority Queue) | Sliding-window median with Fenwick trees, then DP over windows |
| 3507 | [Minimum Pair Removal to Sort Array I](easy/3507-minimum-pair-removal-to-sort-array-i/solution.md) | Easy | Array, Hash Table, Linked List, Heap (Priority Queue), Simulation, Doubly-Linked List, Ordered Set | Direct simulation |
| 3508 | [Implement Router](medium/3508-implement-router/solution.md) | Medium | Array, Hash Table, Binary Search, Design, Queue, Ordered Set | Queue + per-destination timestamp lists with binary search |
| 3509 | [Maximum Product of Subsequences With an Alternating Sum Equal to K](hard/3509-maximum-product-of-subsequences-with-an-alternating-sum-equal-to-k/solution.md) · [▶ animation](hard/3509-maximum-product-of-subsequences-with-an-alternating-sum-equal-to-k/animation.html) | Hard | Array, Hash Table, Dynamic Programming | DP over (alternating sum, parity, capped product) states |
| 3510 | [Minimum Pair Removal to Sort Array II](hard/3510-minimum-pair-removal-to-sort-array-ii/solution.md) · [▶ animation](hard/3510-minimum-pair-removal-to-sort-array-ii/animation.html) | Hard | Array, Hash Table, Linked List, Heap (Priority Queue), Simulation, Doubly-Linked List, Ordered Set | Doubly linked list + lazy min-heap, counting inverted neighbours |
| 3512 | [Minimum Operations to Make Array Sum Divisible by K](easy/3512-minimum-operations-to-make-array-sum-divisible-by-k/solution.md) | Easy | Array, Math | Remainder of the sum |
| 3513 | [Number of Unique XOR Triplets I](medium/3513-number-of-unique-xor-triplets-i/solution.md) | Medium | Array, Math, Bit Manipulation | Power-of-two closure |
| 3514 | [Number of Unique XOR Triplets II](medium/3514-number-of-unique-xor-triplets-ii/solution.md) | Medium | Array, Math, Bit Manipulation, Enumeration | Pair XOR set, then XOR with each value |
| 3515 | [Shortest Path in a Weighted Tree](hard/3515-shortest-path-in-a-weighted-tree/solution.md) · [▶ animation](hard/3515-shortest-path-in-a-weighted-tree/animation.html) | Hard | Array, Tree, Depth-First Search, Binary Indexed Tree, Segment Tree | Euler tour + Fenwick tree (range add, point query) |
| 3516 | [Find Closest Person](easy/3516-find-closest-person/solution.md) | Easy | Math | Compare absolute distances |
| 3517 | [Smallest Palindromic Rearrangement I](medium/3517-smallest-palindromic-rearrangement-i/solution.md) | Medium | String, Sorting, Counting Sort | Counting sort of the first half |
| 3518 | [Smallest Palindromic Rearrangement II](hard/3518-smallest-palindromic-rearrangement-ii/solution.md) · [▶ animation](hard/3518-smallest-palindromic-rearrangement-ii/animation.html) | Hard | Hash Table, Math, String, Combinatorics, Counting | Rank unranking with capped multinomial counts |
| 3519 | [Count Numbers with Non-Decreasing Digits](hard/3519-count-numbers-with-non-decreasing-digits/solution.md) · [▶ animation](hard/3519-count-numbers-with-non-decreasing-digits/animation.html) | Hard | Math, String, Dynamic Programming | Base conversion, digit DP with stars-and-bars counting |
| 3522 | [Calculate Score After Performing Instructions](medium/3522-calculate-score-after-performing-instructions/solution.md) | Medium | Array, Hash Table, String, Simulation | Simulation with a visited array |
| 3523 | [Make Array Non-decreasing](medium/3523-make-array-non-decreasing/solution.md) | Medium | Array, Stack, Greedy, Monotonic Stack | Greedy: count prefix-maximum elements |
| 3524 | [Find X Value of Array I](medium/3524-find-x-value-of-array-i/solution.md) | Medium | Array, Math, Dynamic Programming | DP over subarrays ending at each index, by remainder |
| 3525 | [Find X Value of Array II](hard/3525-find-x-value-of-array-ii/solution.md) · [▶ animation](hard/3525-find-x-value-of-array-ii/animation.html) | Hard | Array, Math, Segment Tree | Segment tree storing prefix-product remainder counts |
| 3527 | [Find the Most Common Response](medium/3527-find-the-most-common-response/solution.md) | Medium | Array, Hash Table, String, Counting | Per-day deduplication with a set, then counting |
| 3528 | [Unit Conversion I](medium/3528-unit-conversion-i/solution.md) | Medium | Depth-First Search, Breadth-First Search, Graph Theory | BFS from unit 0 multiplying factors along tree edges |
| 3529 | [Count Cells in Overlapping Horizontal and Vertical Substrings](medium/3529-count-cells-in-overlapping-horizontal-and-vertical-substrings/solution.md) | Medium | Array, String, Rolling Hash, String Matching, Matrix, Hash Function | KMP on row-major and column-major strings, difference array coverage |
| 3530 | [Maximum Profit from Valid Topological Order in DAG](hard/3530-maximum-profit-from-valid-topological-order-in-dag/solution.md) · [▶ animation](hard/3530-maximum-profit-from-valid-topological-order-in-dag/animation.html) | Hard | Array, Dynamic Programming, Bit Manipulation, Graph Theory, Topological Sort, Bitmask | Bitmask DP over sets of already placed nodes |
| 3531 | [Count Covered Buildings](medium/3531-count-covered-buildings/solution.md) | Medium | Array, Hash Table, Sorting | Min and max per row and per column |
| 3532 | [Path Existence Queries in a Graph I](medium/3532-path-existence-queries-in-a-graph-i/solution.md) | Medium | Array, Hash Table, Binary Search, Union-Find, Graph Theory | Component labels from gaps in a sorted array |
| 3533 | [Concatenated Divisibility](hard/3533-concatenated-divisibility/solution.md) · [▶ animation](hard/3533-concatenated-divisibility/animation.html) | Hard | Array, Dynamic Programming, Bit Manipulation, Bitmask | Bitmask DP on (used set, remainder), then greedy reconstruction |
| 3534 | [Path Existence Queries in a Graph II](hard/3534-path-existence-queries-in-a-graph-ii/solution.md) · [▶ animation](hard/3534-path-existence-queries-in-a-graph-ii/animation.html) | Hard | Array, Two Pointers, Binary Search, Dynamic Programming, Greedy, Bit Manipulation, Graph Theory, Sorting | Sort, two-pointer reach, binary lifting over greedy jumps |
| 3536 | [Maximum Product of Two Digits](easy/3536-maximum-product-of-two-digits/solution.md) | Easy | Math, Sorting | Track the two largest digits |
| 3537 | [Fill a Special Grid](medium/3537-fill-a-special-grid/solution.md) | Medium | Array, Divide and Conquer, Matrix | Recursive quadrant filling (divide and conquer) |
| 3538 | [Merge Operations for Minimum Travel Time](hard/3538-merge-operations-for-minimum-travel-time/solution.md) · [▶ animation](hard/3538-merge-operations-for-minimum-travel-time/animation.html) | Hard | Array, Dynamic Programming, Prefix Sum | DP over kept signs (last two kept, merges used) |
| 3539 | [Find Sum of Array Product of Magical Sequences](hard/3539-find-sum-of-array-product-of-magical-sequences/solution.md) · [▶ animation](hard/3539-find-sum-of-array-product-of-magical-sequences/animation.html) | Hard | Array, Math, Dynamic Programming, Bit Manipulation, Combinatorics, Bitmask | Digit DP over binary carries with multinomial counting |
| 3541 | [Find Most Frequent Vowel and Consonant](easy/3541-find-most-frequent-vowel-and-consonant/solution.md) | Easy | Hash Table, String, Counting | Letter counting |
| 3542 | [Minimum Operations to Convert All Elements to Zero](medium/3542-minimum-operations-to-convert-all-elements-to-zero/solution.md) | Medium | Array, Hash Table, Stack, Greedy, Monotonic Stack | Monotonic stack |
| 3543 | [Maximum Weighted K-Edge Path](medium/3543-maximum-weighted-k-edge-path/solution.md) | Medium | Hash Table, Dynamic Programming, Graph Theory | Layered DP with reachable-sum bitsets |
| 3544 | [Subtree Inversion Sum](hard/3544-subtree-inversion-sum/solution.md) · [▶ animation](hard/3544-subtree-inversion-sum/animation.html) | Hard | Array, Dynamic Programming, Tree, Depth-First Search | Tree DP on sign and distance to last inversion |
| 3545 | [Minimum Deletions for At Most K Distinct Characters](easy/3545-minimum-deletions-for-at-most-k-distinct-characters/solution.md) | Easy | Hash Table, String, Greedy, Sorting, Counting | Greedy: delete the rarest letters |
| 3546 | [Equal Sum Grid Partition I](medium/3546-equal-sum-grid-partition-i/solution.md) | Medium | Array, Matrix, Enumeration, Prefix Sum | Prefix sums over rows and columns |
| 3547 | [Maximum Sum of Edge Values in a Graph](hard/3547-maximum-sum-of-edge-values-in-a-graph/solution.md) · [▶ animation](hard/3547-maximum-sum-of-edge-values-in-a-graph/animation.html) | Hard | Math, Greedy, Graph Theory | Greedy zigzag placement around the largest value |
| 3548 | [Equal Sum Grid Partition II](hard/3548-equal-sum-grid-partition-ii/solution.md) · [▶ animation](hard/3548-equal-sum-grid-partition-ii/animation.html) | Hard | Array, Hash Table, Matrix, Enumeration, Prefix Sum | Prefix sums with value counts and connectivity cases |
| 3550 | [Smallest Index With Digit Sum Equal to Index](easy/3550-smallest-index-with-digit-sum-equal-to-index/solution.md) | Easy | Array, Math | Digit sum scan |
| 3551 | [Minimum Swaps to Sort by Digit Sum](medium/3551-minimum-swaps-to-sort-by-digit-sum/solution.md) | Medium | Array, Hash Table, Sorting | Cycle decomposition of the sorting permutation |
| 3552 | [Grid Teleportation Traversal](medium/3552-grid-teleportation-traversal/solution.md) | Medium | Array, Hash Table, Breadth-First Search, Matrix | 0-1 BFS with one-time portals |
| 3553 | [Minimum Weighted Subgraph With the Required Paths II](hard/3553-minimum-weighted-subgraph-with-the-required-paths-ii/solution.md) · [▶ animation](hard/3553-minimum-weighted-subgraph-with-the-required-paths-ii/animation.html) | Hard | Array, Dynamic Programming, Bit Manipulation, Tree, Depth-First Search | LCA distances, half the sum of the three pairwise paths |
| 3556 | [Sum of Largest Prime Substrings](medium/3556-sum-of-largest-prime-substrings/solution.md) | Medium | Hash Table, Math, String, Sorting, Number Theory | Enumerate substrings, trial-division primality |
| 3557 | [Find Maximum Number of Non Intersecting Substrings](medium/3557-find-maximum-number-of-non-intersecting-substrings/solution.md) | Medium | Hash Table, String, Dynamic Programming, Greedy | Greedy earliest end with first-occurrence map |
| 3558 | [Number of Ways to Assign Edge Weights I](medium/3558-number-of-ways-to-assign-edge-weights-i/solution.md) | Medium | Math, Tree, Depth-First Search | BFS depth, answer 2^(depth-1) |
| 3559 | [Number of Ways to Assign Edge Weights II](hard/3559-number-of-ways-to-assign-edge-weights-ii/solution.md) · [▶ animation](hard/3559-number-of-ways-to-assign-edge-weights-ii/animation.html) | Hard | Array, Math, Dynamic Programming, Bit Manipulation, Tree, Depth-First Search | Binary lifting LCA, answer 2^(len-1) |
| 3560 | [Find Minimum Log Transportation Cost](easy/3560-find-minimum-log-transportation-cost/solution.md) | Easy | Math | Case analysis: cut the long log into k and the rest |
| 3561 | [Resulting String After Adjacent Removals](medium/3561-resulting-string-after-adjacent-removals/solution.md) | Medium | String, Stack, Simulation | Stack cancellation |
| 3562 | [Maximum Profit from Trading Stocks with Discounts](hard/3562-maximum-profit-from-trading-stocks-with-discounts/solution.md) · [▶ animation](hard/3562-maximum-profit-from-trading-stocks-with-discounts/animation.html) | Hard | Array, Dynamic Programming, Tree, Depth-First Search | Tree knapsack DP with parent-bought state |
| 3563 | [Lexicographically Smallest String After Adjacent Removals](hard/3563-lexicographically-smallest-string-after-adjacent-removals/solution.md) · [▶ animation](hard/3563-lexicographically-smallest-string-after-adjacent-removals/animation.html) | Hard | String, Dynamic Programming | Interval DP for removable blocks plus suffix DP |
| 3566 | [Partition Array into Two Equal Product Subsets](medium/3566-partition-array-into-two-equal-product-subsets/solution.md) | Medium | Array, Bit Manipulation, Recursion, Enumeration | Bitmask enumeration with early product cut-off |
| 3567 | [Minimum Absolute Difference in Sliding Submatrix](medium/3567-minimum-absolute-difference-in-sliding-submatrix/solution.md) | Medium | Array, Sorting, Matrix | Brute force each window, sort and compare neighbours |
| 3568 | [Minimum Moves to Clean the Classroom](medium/3568-minimum-moves-to-clean-the-classroom/solution.md) | Medium | Array, Hash Table, Bit Manipulation, Breadth-First Search, Matrix | BFS over (cell, litter mask) keeping the best energy |
| 3569 | [Maximize Count of Distinct Primes After Split](hard/3569-maximize-count-of-distinct-primes-after-split/solution.md) · [▶ animation](hard/3569-maximize-count-of-distinct-primes-after-split/animation.html) | Hard | Array, Hash Table, Math, Segment Tree, Number Theory, Ordered Set | Segment tree with range add over split points, lazy heaps per prime |
| 3572 | [Maximize Y‑Sum by Picking a Triplet of Distinct X‑Values](medium/3572-maximize-ysum-by-picking-a-triplet-of-distinct-xvalues/solution.md) | Medium | Array, Hash Table, Greedy, Sorting, Heap (Priority Queue) | Best y per x value, take the top three |
| 3573 | [Best Time to Buy and Sell Stock V](medium/3573-best-time-to-buy-and-sell-stock-v/solution.md) | Medium | Array, Dynamic Programming | State DP: free / long / short per transaction count |
| 3574 | [Maximize Subarray GCD Score](hard/3574-maximize-subarray-gcd-score/solution.md) · [▶ animation](hard/3574-maximize-subarray-gcd-score/animation.html) | Hard | Array, Math, Enumeration, Number Theory | Enumerate subarrays, track gcd and lowest power of two |
| 3575 | [Maximum Good Subtree Score](hard/3575-maximum-good-subtree-score/solution.md) · [▶ animation](hard/3575-maximum-good-subtree-score/animation.html) | Hard | Array, Dynamic Programming, Bit Manipulation, Tree, Depth-First Search, Bitmask | Tree DP over digit bitmasks with submask merging |
| 3576 | [Transform Array to All Equal Elements](medium/3576-transform-array-to-all-equal-elements/solution.md) | Medium | Array, Greedy | Greedy left-to-right pair flips for each target |
| 3577 | [Count the Number of Computer Unlocking Permutations](medium/3577-count-the-number-of-computer-unlocking-permutations/solution.md) | Medium | Array, Math, Brainteaser, Combinatorics | Brainteaser: every computer must beat computer 0, answer (n-1)! |
| 3578 | [Count Partitions With Max-Min Difference at Most K](medium/3578-count-partitions-with-max-min-difference-at-most-k/solution.md) | Medium | Array, Dynamic Programming, Queue, Sliding Window, Prefix Sum, Monotonic Queue | Prefix-sum DP with monotonic deques |
| 3579 | [Minimum Steps to Convert String with Operations](hard/3579-minimum-steps-to-convert-string-with-operations/solution.md) · [▶ animation](hard/3579-minimum-steps-to-convert-string-with-operations/animation.html) | Hard | String, Dynamic Programming | Partition DP with swap-pair counting per segment |
| 3582 | [Generate Tag for Video Caption](easy/3582-generate-tag-for-video-caption/solution.md) | Easy | String, Simulation | String building and filtering |
| 3583 | [Count Special Triplets](medium/3583-count-special-triplets/solution.md) | Medium | Array, Hash Table, Counting | Left and right frequency counters around the middle |
| 3584 | [Maximum Product of First and Last Elements of a Subsequence](medium/3584-maximum-product-of-first-and-last-elements-of-a-subsequence/solution.md) | Medium | Array, Two Pointers | Prefix min and max at distance m - 1 |
| 3585 | [Find Weighted Median Node in Tree](hard/3585-find-weighted-median-node-in-tree/solution.md) · [▶ animation](hard/3585-find-weighted-median-node-in-tree/animation.html) | Hard | Array, Binary Search, Dynamic Programming, Bit Manipulation, Tree, Depth-First Search | Binary lifting with LCA and weighted depths |
| 3587 | [Minimum Adjacent Swaps to Alternate Parity](medium/3587-minimum-adjacent-swaps-to-alternate-parity/solution.md) | Medium | Array, Greedy | Greedy matching of evens to target slots |
| 3588 | [Find Maximum Area of a Triangle](medium/3588-find-maximum-area-of-a-triangle/solution.md) | Medium | Array, Hash Table, Math, Greedy, Geometry, Enumeration | Extremes per row and column, farthest opposite point |
| 3589 | [Count Prime-Gap Balanced Subarrays](medium/3589-count-prime-gap-balanced-subarrays/solution.md) | Medium | Array, Math, Queue, Sliding Window, Number Theory, Monotonic Queue | Sieve plus sliding window with monotonic deques |
| 3590 | [Kth Smallest Path XOR Sum](hard/3590-kth-smallest-path-xor-sum/solution.md) · [▶ animation](hard/3590-kth-smallest-path-xor-sum/animation.html) | Hard | Array, Tree, Depth-First Search, Ordered Set | Small-to-large (sack) with a Fenwick tree for k-th order |
| 3591 | [Check if Any Element Has Prime Frequency](easy/3591-check-if-any-element-has-prime-frequency/solution.md) | Easy | Array, Hash Table, Math, Counting, Number Theory | Frequency count plus trial-division primality |
| 3592 | [Inverse Coin Change](medium/3592-inverse-coin-change/solution.md) | Medium | Array, Dynamic Programming | Greedy reconstruction with unbounded-knapsack counting |
| 3593 | [Minimum Increments to Equalize Leaf Paths](medium/3593-minimum-increments-to-equalize-leaf-paths/solution.md) | Medium | Array, Dynamic Programming, Tree, Depth-First Search | Post-order tree DP on the heaviest root-to-leaf sum |
| 3594 | [Minimum Time to Transport All Individuals](hard/3594-minimum-time-to-transport-all-individuals/solution.md) · [▶ animation](hard/3594-minimum-time-to-transport-all-individuals/animation.html) | Hard | Array, Bit Manipulation, Graph Theory, Heap (Priority Queue), Shortest Path, Bitmask | Dijkstra over (bitmask, stage, boat side) states |
| 3597 | [Partition String](medium/3597-partition-string/solution.md) | Medium | Hash Table, String, Trie, Simulation | Trie walk, cut when a new node is created |
| 3598 | [Longest Common Prefix Between Adjacent Strings After Removals](medium/3598-longest-common-prefix-between-adjacent-strings-after-removals/solution.md) | Medium | Array, String | Prefix and suffix maxima of adjacent LCPs |
| 3599 | [Partition Array to Minimize XOR](medium/3599-partition-array-to-minimize-xor/solution.md) | Medium | Array, Dynamic Programming, Bit Manipulation, Prefix Sum | Partition DP with prefix XOR |
| 3600 | [Maximize Spanning Tree Stability with Upgrades](hard/3600-maximize-spanning-tree-stability-with-upgrades/solution.md) · [▶ animation](hard/3600-maximize-spanning-tree-stability-with-upgrades/animation.html) | Hard | Binary Search, Greedy, Union-Find, Graph Theory, Minimum Spanning Tree | Binary search on the answer with a greedy union-find check |
| 3602 | [Hexadecimal and Hexatrigesimal Conversion](easy/3602-hexadecimal-and-hexatrigesimal-conversion/solution.md) | Easy | Math, String | Base conversion by repeated division |
| 3603 | [Minimum Cost Path with Alternating Directions II](medium/3603-minimum-cost-path-with-alternating-directions-ii/solution.md) | Medium | Array, Dynamic Programming, Matrix | Grid DP (right/down) with per-cell wait cost |
| 3604 | [Minimum Time to Reach Destination in Directed Graph](medium/3604-minimum-time-to-reach-destination-in-directed-graph/solution.md) | Medium | Graph Theory, Heap (Priority Queue), Shortest Path | Dijkstra on earliest arrival time with edge time windows |
| 3605 | [Minimum Stability Factor of Array](hard/3605-minimum-stability-factor-of-array/solution.md) · [▶ animation](hard/3605-minimum-stability-factor-of-array/animation.html) | Hard | Array, Math, Binary Search, Greedy, Segment Tree, Number Theory | Binary search on answer + greedy interval stabbing with GCD sparse table |
| 3606 | [Coupon Code Validator](easy/3606-coupon-code-validator/solution.md) | Easy | Array, Hash Table, String, Sorting | Filter then sort by (category rank, code) |
| 3607 | [Power Grid Maintenance](medium/3607-power-grid-maintenance/solution.md) | Medium | Array, Hash Table, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Heap (Priority Queue), Ordered Set | Union-Find + per-component sorted list with a lazy forward pointer |
| 3608 | [Minimum Time for K Connected Components](medium/3608-minimum-time-for-k-connected-components/solution.md) | Medium | Binary Search, Union-Find, Graph Theory, Sorting | Reverse time: add edges by decreasing time with Union-Find |
| 3609 | [Minimum Moves to Reach Target in Grid](hard/3609-minimum-moves-to-reach-target-in-grid/solution.md) · [▶ animation](hard/3609-minimum-moves-to-reach-target-in-grid/animation.html) | Hard | Math | Work backwards from the target (forced reverse moves) |
| 3612 | [Process String with Special Operations I](medium/3612-process-string-with-special-operations-i/solution.md) | Medium | String, Simulation | Direct simulation |
| 3613 | [Minimize Maximum Component Cost](medium/3613-minimize-maximum-component-cost/solution.md) | Medium | Binary Search, Union-Find, Graph Theory, Sorting | Kruskal stopped at k components |
| 3614 | [Process String with Special Operations II](hard/3614-process-string-with-special-operations-ii/solution.md) · [▶ animation](hard/3614-process-string-with-special-operations-ii/animation.html) | Hard | String, Simulation | Track lengths forward, map the index backward |
| 3615 | [Longest Palindromic Path in Graph](hard/3615-longest-palindromic-path-in-graph/solution.md) · [▶ animation](hard/3615-longest-palindromic-path-in-graph/animation.html) | Hard | String, Dynamic Programming, Bit Manipulation, Graph Theory, Bitmask | Bitmask state search growing the palindrome from its centre |
| 3618 | [Split Array by Prime Indices](medium/3618-split-array-by-prime-indices/solution.md) | Medium | Array, Math, Number Theory | Sieve of Eratosthenes on indexes + signed sum |
| 3619 | [Count Islands With Total Value Divisible by K](medium/3619-count-islands-with-total-value-divisible-by-k/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix | Flood fill (DFS) with sum modulo k |
| 3620 | [Network Recovery Pathways](hard/3620-network-recovery-pathways/solution.md) · [▶ animation](hard/3620-network-recovery-pathways/animation.html) | Hard | Array, Binary Search, Dynamic Programming, Graph Theory, Topological Sort, Heap (Priority Queue), Shortest Path | Binary search on the answer + DAG shortest path in topological order |
| 3621 | [Number of Integers With Popcount-Depth Equal to K I](hard/3621-number-of-integers-with-popcount-depth-equal-to-k-i/solution.md) · [▶ animation](hard/3621-number-of-integers-with-popcount-depth-equal-to-k-i/animation.html) | Hard | Math, Dynamic Programming, Bit Manipulation, Combinatorics | Popcount of the popcount + combinatorial bit counting |
| 3622 | [Check Divisibility by Digit Sum and Product](easy/3622-check-divisibility-by-digit-sum-and-product/solution.md) | Easy | Math | Digit extraction |
| 3623 | [Count Number of Trapezoids I](medium/3623-count-number-of-trapezoids-i/solution.md) | Medium | Array, Hash Table, Math, Geometry | Group by row + running prefix of pair counts |
| 3624 | [Number of Integers With Popcount-Depth Equal to K II](hard/3624-number-of-integers-with-popcount-depth-equal-to-k-ii/solution.md) · [▶ animation](hard/3624-number-of-integers-with-popcount-depth-equal-to-k-ii/animation.html) | Hard | Array, Divide and Conquer, Binary Indexed Tree, Segment Tree | Precomputed depths + one Fenwick tree per depth |
| 3625 | [Count Number of Trapezoids II](hard/3625-count-number-of-trapezoids-ii/solution.md) · [▶ animation](hard/3625-count-number-of-trapezoids-ii/animation.html) | Hard | Array, Hash Table, Math, Geometry | Count parallel segment pairs by slope, subtract parallelograms by midpoint |
| 3627 | [Maximum Median Sum of Subsequences of Size 3](medium/3627-maximum-median-sum-of-subsequences-of-size-3/solution.md) | Medium | Array, Math, Greedy, Sorting, Game Theory | Sort + greedy pick of every second largest |
| 3628 | [Maximum Number of Subsequences After One Inserting](medium/3628-maximum-number-of-subsequences-after-one-inserting/solution.md) | Medium | String, Dynamic Programming, Greedy, Prefix Sum | Prefix/suffix counts for each insertion choice |
| 3629 | [Minimum Jumps to Reach End via Prime Teleportation](medium/3629-minimum-jumps-to-reach-end-via-prime-teleportation/solution.md) | Medium | Array, Hash Table, Math, Breadth-First Search, Number Theory | BFS with prime-to-indices teleport lists used once |
| 3630 | [Partition Array for Maximum XOR and AND](hard/3630-partition-array-for-maximum-xor-and-and/solution.md) · [▶ animation](hard/3630-partition-array-for-maximum-xor-and-and/animation.html) | Hard | Array, Math, Greedy, Bit Manipulation, Enumeration | Enumerate the AND group + XOR linear basis on the free bits |
| 3633 | [Earliest Finish Time for Land and Water Rides I](easy/3633-earliest-finish-time-for-land-and-water-rides-i/solution.md) | Easy | Array, Two Pointers, Binary Search, Greedy, Sorting | Greedy: earliest finish of the first kind, then scan the second |
| 3634 | [Minimum Removals to Balance Array](medium/3634-minimum-removals-to-balance-array/solution.md) | Medium | Array, Binary Search, Sliding Window, Sorting | Sort + sliding window |
| 3635 | [Earliest Finish Time for Land and Water Rides II](medium/3635-earliest-finish-time-for-land-and-water-rides-ii/solution.md) | Medium | Array, Two Pointers, Binary Search, Greedy, Sorting | Greedy: earliest finish of the first kind, then scan the second |
| 3636 | [Threshold Majority Queries](hard/3636-threshold-majority-queries/solution.md) · [▶ animation](hard/3636-threshold-majority-queries/animation.html) | Hard | Array, Hash Table, Binary Search, Divide and Conquer, Counting, Prefix Sum | Rollback Mo's algorithm |
| 3637 | [Trionic Array I](easy/3637-trionic-array-i/solution.md) | Easy | Array | Walk the three runs |
| 3638 | [Maximum Balanced Shipments](medium/3638-maximum-balanced-shipments/solution.md) | Medium | Array, Dynamic Programming, Stack, Greedy, Monotonic Stack | Greedy: close at first drop |
| 3639 | [Minimum Time to Activate String](medium/3639-minimum-time-to-activate-string/solution.md) | Medium | Array, Binary Search | Binary search on time |
| 3640 | [Trionic Array II](hard/3640-trionic-array-ii/solution.md) · [▶ animation](hard/3640-trionic-array-ii/animation.html) | Hard | Array, Dynamic Programming | Three-phase state DP |
| 3643 | [Flip Square Submatrix Vertically](easy/3643-flip-square-submatrix-vertically/solution.md) | Easy | Array, Two Pointers, Matrix | Two pointers on rows |
| 3644 | [Maximum K to Sort a Permutation](medium/3644-maximum-k-to-sort-a-permutation/solution.md) | Medium | Array, Bit Manipulation | AND of misplaced values |
| 3645 | [Maximum Total from Optimal Activation Order](medium/3645-maximum-total-from-optimal-activation-order/solution.md) | Medium | Array, Two Pointers, Greedy, Sorting, Heap (Priority Queue) | Group by limit, take top values |
| 3646 | [Next Special Palindrome Number](hard/3646-next-special-palindrome-number/solution.md) · [▶ animation](hard/3646-next-special-palindrome-number/animation.html) | Hard | Backtracking, Bit Manipulation | Precompute all candidates + binary search |
| 3648 | [Minimum Sensors to Cover Grid](medium/3648-minimum-sensors-to-cover-grid/solution.md) | Medium | Math | Ceiling division |
| 3649 | [Number of Perfect Pairs](medium/3649-number-of-perfect-pairs/solution.md) | Medium | Array, Math, Two Pointers, Sorting | Sort absolute values + two pointers |
| 3650 | [Minimum Cost Path with Edge Reversals](medium/3650-minimum-cost-path-with-edge-reversals/solution.md) | Medium | Graph Theory, Heap (Priority Queue), Shortest Path | Dijkstra with doubled reverse edges |
| 3651 | [Minimum Cost Path with Teleportations](hard/3651-minimum-cost-path-with-teleportations/solution.md) · [▶ animation](hard/3651-minimum-cost-path-with-teleportations/animation.html) | Hard | Array, Dynamic Programming, Matrix | Layered DP with value-sorted prefix minimum |
| 3652 | [Best Time to Buy and Sell Stock using Strategy](medium/3652-best-time-to-buy-and-sell-stock-using-strategy/solution.md) | Medium | Array, Sliding Window, Prefix Sum | Prefix sums over every fixed-size window |
| 3653 | [XOR After Range Multiplication Queries I](medium/3653-xor-after-range-multiplication-queries-i/solution.md) | Medium | Array, Divide and Conquer, Simulation, Prefix Sum | Direct simulation |
| 3654 | [Minimum Sum After Divisible Sum Deletions](medium/3654-minimum-sum-after-divisible-sum-deletions/solution.md) | Medium | Array, Hash Table, Dynamic Programming, Prefix Sum | Prefix-sum remainders with DP |
| 3655 | [XOR After Range Multiplication Queries II](hard/3655-xor-after-range-multiplication-queries-ii/solution.md) · [▶ animation](hard/3655-xor-after-range-multiplication-queries-ii/animation.html) | Hard | Array, Divide and Conquer, Prefix Sum | Square-root decomposition with multiplicative difference arrays |
| 3658 | [GCD of Odd and Even Sums](easy/3658-gcd-of-odd-and-even-sums/solution.md) | Easy | Math, Number Theory | Closed-form sums |
| 3659 | [Partition Array Into K-Distinct Groups](medium/3659-partition-array-into-k-distinct-groups/solution.md) | Medium | Array, Hash Table, Counting | Counting frequencies |
| 3660 | [Jump Game IX](medium/3660-jump-game-ix/solution.md) | Medium | Array, Dynamic Programming | Prefix max and suffix min |
| 3661 | [Maximum Walls Destroyed by Robots](hard/3661-maximum-walls-destroyed-by-robots/solution.md) · [▶ animation](hard/3661-maximum-walls-destroyed-by-robots/animation.html) | Hard | Array, Binary Search, Dynamic Programming, Sorting | DP over sorted robots with binary search |
| 3663 | [Find The Least Frequent Digit](easy/3663-find-the-least-frequent-digit/solution.md) | Easy | Array, Hash Table, Math, Counting | Digit counting |
| 3664 | [Two-Letter Card Game](medium/3664-two-letter-card-game/solution.md) | Medium | Array, Hash Table, String, Counting, Enumeration | Matching in a complete multipartite graph, enumerating the wildcard split |
| 3665 | [Twisted Mirror Path Count](medium/3665-twisted-mirror-path-count/solution.md) | Medium | Array, Dynamic Programming, Matrix | Grid DP with direction states |
| 3666 | [Minimum Operations to Equalize Binary String](hard/3666-minimum-operations-to-equalize-binary-string/solution.md) · [▶ animation](hard/3666-minimum-operations-to-equalize-binary-string/animation.html) | Hard | Math, String, Breadth-First Search, Union-Find, Ordered Set | Counting argument on flip totals |
| 3668 | [Restore Finishing Order](easy/3668-restore-finishing-order/solution.md) | Easy | Array, Hash Table | Hash set filter |
| 3669 | [Balanced K-Factor Decomposition](medium/3669-balanced-k-factor-decomposition/solution.md) | Medium | Math, Backtracking, Number Theory | Backtracking over divisors |
| 3670 | [Maximum Product of Two Integers With No Common Bits](medium/3670-maximum-product-of-two-integers-with-no-common-bits/solution.md) | Medium | Array, Dynamic Programming, Bit Manipulation | Sum over subsets DP (best submask value) |
| 3671 | [Sum of Beautiful Subsequences](hard/3671-sum-of-beautiful-subsequences/solution.md) · [▶ animation](hard/3671-sum-of-beautiful-subsequences/animation.html) | Hard | Array, Math, Binary Indexed Tree, Number Theory | Count per divisor with a Fenwick tree, then inclusion-exclusion over multiples |
| 3674 | [Minimum Operations to Equalize Array](easy/3674-minimum-operations-to-equalize-array/solution.md) | Easy | Array, Bit Manipulation, Brainteaser | Observation: one whole-array AND suffices |
| 3675 | [Minimum Operations to Transform String](medium/3675-minimum-operations-to-transform-string/solution.md) | Medium | String, Greedy | Greedy: distance of the smallest non-'a' letter |
| 3676 | [Count Bowl Subarrays](medium/3676-count-bowl-subarrays/solution.md) | Medium | Array, Stack, Monotonic Stack | Monotonic decreasing stack (pairs that see each other) |
| 3677 | [Count Binary Palindromic Numbers](hard/3677-count-binary-palindromic-numbers/solution.md) · [▶ animation](hard/3677-count-binary-palindromic-numbers/animation.html) | Hard | Math, Bit Manipulation | Count by length, then mirror the first half of n |
| 3678 | [Smallest Absent Positive Greater Than Average](easy/3678-smallest-absent-positive-greater-than-average/solution.md) | Easy | Array, Hash Table | Hash set and a scan upward from floor(average) + 1 |
| 3679 | [Minimum Discards to Balance Inventory](medium/3679-minimum-discards-to-balance-inventory/solution.md) | Medium | Array, Hash Table, Sliding Window, Simulation, Counting | Greedy sliding window over kept items |
| 3680 | [Generate Schedule](medium/3680-generate-schedule/solution.md) | Medium | Array, Math, Greedy | Construction by circular gap, with the gap-1 pairs reordered |
| 3681 | [Maximum XOR of Subsequences](hard/3681-maximum-xor-of-subsequences/solution.md) · [▶ animation](hard/3681-maximum-xor-of-subsequences/animation.html) | Hard | Array, Math, Greedy, Bit Manipulation | XOR linear basis (Gaussian elimination over GF(2)) |
| 3683 | [Earliest Time to Finish One Task](easy/3683-earliest-time-to-finish-one-task/solution.md) | Easy | Array | Minimum of start plus duration |
| 3684 | [Maximize Sum of At Most K Distinct Elements](easy/3684-maximize-sum-of-at-most-k-distinct-elements/solution.md) | Easy | Array, Hash Table, Greedy, Sorting | Deduplicate, sort descending, take k |
| 3685 | [Subsequence Sum After Capping Elements](medium/3685-subsequence-sum-after-capping-elements/solution.md) | Medium | Array, Two Pointers, Dynamic Programming, Sorting | Sort, grow a subset-sum DP as x rises, try j capped copies |
| 3686 | [Number of Stable Subsequences](hard/3686-number-of-stable-subsequences/solution.md) · [▶ animation](hard/3686-number-of-stable-subsequences/animation.html) | Hard | Array, Dynamic Programming | Counting DP on last parity and run length |
| 3688 | [Bitwise OR of Even Numbers in an Array](easy/3688-bitwise-or-of-even-numbers-in-an-array/solution.md) | Easy | Array, Bit Manipulation, Simulation | Single pass with a running OR |
| 3689 | [Maximum Total Subarray Value I](medium/3689-maximum-total-subarray-value-i/solution.md) | Medium | Array, Greedy | Greedy: reuse the whole array k times |
| 3690 | [Split and Merge Array Transformation](medium/3690-split-and-merge-array-transformation/solution.md) | Medium | Array, Hash Table, Breadth-First Search | BFS over arrangements |
| 3691 | [Maximum Total Subarray Value II](hard/3691-maximum-total-subarray-value-ii/solution.md) · [▶ animation](hard/3691-maximum-total-subarray-value-ii/animation.html) | Hard | Array, Greedy, Segment Tree, Heap (Priority Queue) | Max-heap over sorted lists per left end with sparse tables |
| 3692 | [Majority Frequency Characters](easy/3692-majority-frequency-characters/solution.md) | Easy | Hash Table, String, Counting | Count letters, then group letters by count |
| 3693 | [Climbing Stairs II](medium/3693-climbing-stairs-ii/solution.md) | Medium | Array, Dynamic Programming | 1D DP over the last three steps |
| 3694 | [Distinct Points Reachable After Substring Removal](medium/3694-distinct-points-reachable-after-substring-removal/solution.md) | Medium | Hash Table, String, Sliding Window, Prefix Sum | Fixed-size sliding window with a set of displacements |
| 3695 | [Maximize Alternating Sum Using Swaps](hard/3695-maximize-alternating-sum-using-swaps/solution.md) · [▶ animation](hard/3695-maximize-alternating-sum-using-swaps/animation.html) | Hard | Array, Greedy, Union-Find, Sorting | Union-Find components, largest values to even slots |
| 3697 | [Compute Decimal Representation](easy/3697-compute-decimal-representation/solution.md) | Easy | Array, Math | Digit extraction with a place value |
| 3698 | [Split Array With Minimum Difference](medium/3698-split-array-with-minimum-difference/solution.md) | Medium | Array, Prefix Sum | Prefix/suffix monotonic flags with prefix sums |
| 3699 | [Number of ZigZag Arrays I](hard/3699-number-of-zigzag-arrays-i/solution.md) · [▶ animation](hard/3699-number-of-zigzag-arrays-i/animation.html) | Hard | Dynamic Programming, Prefix Sum | Up/down DP with suffix sums and mirror symmetry |
| 3700 | [Number of ZigZag Arrays II](hard/3700-number-of-zigzag-arrays-ii/solution.md) · [▶ animation](hard/3700-number-of-zigzag-arrays-ii/animation.html) | Hard | Math, Dynamic Programming | Linear DP lifted to matrix exponentiation |
| 3701 | [Compute Alternating Sum](easy/3701-compute-alternating-sum/solution.md) | Easy | Array, Simulation | Single pass with a sign by index parity |
| 3702 | [Longest Subsequence With Non-Zero Bitwise XOR](medium/3702-longest-subsequence-with-non-zero-bitwise-xor/solution.md) | Medium | Array, Bit Manipulation | Total XOR case analysis |
| 3703 | [Remove K-Balanced Substrings](medium/3703-remove-k-balanced-substrings/solution.md) | Medium | String, Stack, Simulation | Stack of character runs |
| 3704 | [Count No-Zero Pairs That Sum to N](hard/3704-count-no-zero-pairs-that-sum-to-n/solution.md) · [▶ animation](hard/3704-count-no-zero-pairs-that-sum-to-n/animation.html) | Hard | Math, Dynamic Programming | Digit DP over fixed lengths with carry |
| 3707 | [Equal Score Substrings](easy/3707-equal-score-substrings/solution.md) | Easy | String, Prefix Sum | Prefix sum split |
| 3708 | [Longest Fibonacci Subarray](medium/3708-longest-fibonacci-subarray/solution.md) | Medium | Array | Single pass run tracking |
| 3709 | [Design Exam Scores Tracker](medium/3709-design-exam-scores-tracker/solution.md) | Medium | Array, Binary Search, Design, Prefix Sum | Prefix sums with binary search |
| 3710 | [Maximum Partition Factor](hard/3710-maximum-partition-factor/solution.md) · [▶ animation](hard/3710-maximum-partition-factor/animation.html) | Hard | Array, Binary Search, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Binary search on the answer with a bipartite check |
| 3712 | [Sum of Elements With Frequency Divisible by K](easy/3712-sum-of-elements-with-frequency-divisible-by-k/solution.md) | Easy | Array, Hash Table, Counting | Frequency counting |
| 3713 | [Longest Balanced Substring I](medium/3713-longest-balanced-substring-i/solution.md) | Medium | Hash Table, String, Counting, Enumeration | Enumerate start, extend end with counts |
| 3714 | [Longest Balanced Substring II](medium/3714-longest-balanced-substring-ii/solution.md) | Medium | Hash Table, String, Prefix Sum | Prefix count differences in a hash map |
| 3715 | [Sum of Perfect Square Ancestors](hard/3715-sum-of-perfect-square-ancestors/solution.md) · [▶ animation](hard/3715-sum-of-perfect-square-ancestors/animation.html) | Hard | Array, Hash Table, Math, Tree, Depth-First Search, Counting, Number Theory | Square-free kernel counting during DFS |
| 3718 | [Smallest Missing Multiple of K](easy/3718-smallest-missing-multiple-of-k/solution.md) | Easy | Array, Hash Table | Hash set scan of multiples |
| 3719 | [Longest Balanced Subarray I](medium/3719-longest-balanced-subarray-i/solution.md) | Medium | Array, Hash Table, Divide and Conquer, Segment Tree, Prefix Sum | Enumerate start with distinct-value sets |
| 3720 | [Lexicographically Smallest Permutation Greater Than Target](medium/3720-lexicographically-smallest-permutation-greater-than-target/solution.md) | Medium | Hash Table, String, Greedy, Counting, Enumeration | Greedy longest matching prefix with counts |
| 3721 | [Longest Balanced Subarray II](hard/3721-longest-balanced-subarray-ii/solution.md) · [▶ animation](hard/3721-longest-balanced-subarray-ii/animation.html) | Hard | Array, Hash Table, Divide and Conquer, Segment Tree, Prefix Sum | Segment tree over left ends with range add and leftmost-zero search |
| 3722 | [Lexicographically Smallest String After Reverse](medium/3722-lexicographically-smallest-string-after-reverse/solution.md) | Medium | Two Pointers, Binary Search, Enumeration | Enumerate every prefix and suffix reversal |
| 3723 | [Maximize Sum of Squares of Digits](medium/3723-maximize-sum-of-squares-of-digits/solution.md) | Medium | Math, Greedy | Greedy: as many 9s as possible, digits in descending order |
| 3724 | [Minimum Operations to Transform Array](medium/3724-minimum-operations-to-transform-array/solution.md) | Medium | Array, Greedy | Sum of distances plus the cheapest moment to copy |
| 3725 | [Count Ways to Choose Coprime Integers from Rows](hard/3725-count-ways-to-choose-coprime-integers-from-rows/solution.md) · [▶ animation](hard/3725-count-ways-to-choose-coprime-integers-from-rows/animation.html) | Hard | Array, Math, Dynamic Programming, Matrix, Combinatorics, Number Theory | DP over the gcd of the chosen values |
| 3726 | [Remove Zeros in Decimal Representation](easy/3726-remove-zeros-in-decimal-representation/solution.md) | Easy | Math, Simulation | Digit-by-digit rebuild |
| 3727 | [Maximum Alternating Sum of Squares](medium/3727-maximum-alternating-sum-of-squares/solution.md) | Medium | Array, Greedy, Sorting | Sort squares, largest half gets the plus signs |
| 3728 | [Stable Subarrays With Equal Boundary and Interior Sum](medium/3728-stable-subarrays-with-equal-boundary-and-interior-sum/solution.md) | Medium | Array, Hash Table, Prefix Sum | Prefix sums with a hash map keyed by (value, needed prefix) |
| 3729 | [Count Distinct Subarrays Divisible by K in Sorted Array](hard/3729-count-distinct-subarrays-divisible-by-k-in-sorted-array/solution.md) · [▶ animation](hard/3729-count-distinct-subarrays-divisible-by-k-in-sorted-array/animation.html) | Hard | Array, Hash Table, Prefix Sum | Prefix-sum remainders minus duplicates from equal-value runs |
| 3731 | [Find Missing Elements](easy/3731-find-missing-elements/solution.md) | Easy | Array, Hash Table, Sorting | Hash set scan between min and max |
| 3732 | [Maximum Product of Three Elements After One Replacement](medium/3732-maximum-product-of-three-elements-after-one-replacement/solution.md) | Medium | Array, Math, Greedy, Sorting | Two largest absolute values times the replacement 10^5 |
| 3733 | [Minimum Time to Complete All Deliveries](medium/3733-minimum-time-to-complete-all-deliveries/solution.md) | Medium | Math, Binary Search | Binary search on time with inclusion-exclusion counts |
| 3734 | [Lexicographically Smallest Palindromic Permutation Greater Than Target](hard/3734-lexicographically-smallest-palindromic-permutation-greater-than-target/solution.md) · [▶ animation](hard/3734-lexicographically-smallest-palindromic-permutation-greater-than-target/animation.html) | Hard | Two Pointers, String, Enumeration | Enumerate the first position that exceeds target in the first half |
| 3736 | [Minimum Moves to Equal Array Elements III](easy/3736-minimum-moves-to-equal-array-elements-iii/solution.md) | Easy | Array, Math | Sum of gaps to the maximum |
| 3737 | [Count Subarrays With Majority Element I](medium/3737-count-subarrays-with-majority-element-i/solution.md) | Medium | Array, Hash Table, Divide and Conquer, Segment Tree, Merge Sort, Counting, Prefix Sum | Enumerate subarrays with a running count |
| 3738 | [Longest Non-Decreasing Subarray After Replacing at Most One Element](medium/3738-longest-non-decreasing-subarray-after-replacing-at-most-one-element/solution.md) | Medium | Array, Dynamic Programming | Prefix/suffix run lengths around one replaced cell |
| 3739 | [Count Subarrays With Majority Element II](hard/3739-count-subarrays-with-majority-element-ii/solution.md) · [▶ animation](hard/3739-count-subarrays-with-majority-element-ii/animation.html) | Hard | Array, Hash Table, Divide and Conquer, Segment Tree, Merge Sort, Prefix Sum | Prefix balance with incremental counting |
| 3740 | [Minimum Distance Between Three Equal Elements I](easy/3740-minimum-distance-between-three-equal-elements-i/solution.md) | Easy | Array, Hash Table | Group indices by value, consecutive triples |
| 3741 | [Minimum Distance Between Three Equal Elements II](medium/3741-minimum-distance-between-three-equal-elements-ii/solution.md) | Medium | Array, Hash Table | Hash map of the last two indices per value |
| 3742 | [Maximum Path Score in a Grid](medium/3742-maximum-path-score-in-a-grid/solution.md) | Medium | Array, Dynamic Programming, Matrix | Grid DP over (cell, cost) |
| 3743 | [Maximize Cyclic Partition Score](hard/3743-maximize-cyclic-partition-score/solution.md) · [▶ animation](hard/3743-maximize-cyclic-partition-score/animation.html) | Hard | Array, Dynamic Programming | Rotate at the minimum + k-transaction DP |
| 3745 | [Maximize Expression of Three Elements](easy/3745-maximize-expression-of-three-elements/solution.md) | Easy | Array, Greedy, Sorting, Enumeration | Two largest minus the smallest |
| 3746 | [Minimum String Length After Balanced Removals](medium/3746-minimum-string-length-after-balanced-removals/solution.md) | Medium | String, Stack, Counting | Counting: balanced removals cancel a/b pairs |
| 3747 | [Count Distinct Integers After Removing Zeros](medium/3747-count-distinct-integers-after-removing-zeros/solution.md) | Medium | Math, Dynamic Programming | Digit counting of zero-free numbers |
| 3748 | [Count Stable Subarrays](hard/3748-count-stable-subarrays/solution.md) · [▶ animation](hard/3748-count-stable-subarrays/animation.html) | Hard | Array, Binary Search, Prefix Sum | Non-decreasing runs + prefix sums |
| 3750 | [Minimum Number of Flips to Reverse Binary String](easy/3750-minimum-number-of-flips-to-reverse-binary-string/solution.md) | Easy | Math, Two Pointers, String, Bit Manipulation | Compare mirrored bits |
| 3751 | [Total Waviness of Numbers in Range I](medium/3751-total-waviness-of-numbers-in-range-i/solution.md) | Medium | Math, Dynamic Programming, Enumeration | Brute force digit scan |
| 3752 | [Lexicographically Smallest Negated Permutation that Sums to Target](medium/3752-lexicographically-smallest-negated-permutation-that-sums-to-target/solution.md) | Medium | Array, Math, Two Pointers, Greedy, Sorting | Greedy: negate the largest values first |
| 3753 | [Total Waviness of Numbers in Range II](hard/3753-total-waviness-of-numbers-in-range-ii/solution.md) · [▶ animation](hard/3753-total-waviness-of-numbers-in-range-ii/animation.html) | Hard | Math, Dynamic Programming | Digit DP with the last two digits |
| 3754 | [Concatenate Non-Zero Digits and Multiply by Sum I](easy/3754-concatenate-non-zero-digits-and-multiply-by-sum-i/solution.md) | Easy | Math | Digit scan |
| 3755 | [Find Maximum Balanced XOR Subarray Length](medium/3755-find-maximum-balanced-xor-subarray-length/solution.md) | Medium | Array, Hash Table, Bit Manipulation, Prefix Sum | Prefix XOR and parity balance in a hash map |
| 3756 | [Concatenate Non-Zero Digits and Multiply by Sum II](medium/3756-concatenate-non-zero-digits-and-multiply-by-sum-ii/solution.md) | Medium | Math, String, Prefix Sum | Prefix sums of digits and concatenated values |
| 3757 | [Number of Effective Subsequences](hard/3757-number-of-effective-subsequences/solution.md) · [▶ animation](hard/3757-number-of-effective-subsequences/animation.html) | Hard | Array, Math, Dynamic Programming, Bit Manipulation, Combinatorics | Inclusion-exclusion with sum over subsets |
| 3759 | [Count Elements With at Least K Greater Values](medium/3759-count-elements-with-at-least-k-greater-values/solution.md) | Medium | Array, Binary Search, Divide and Conquer, Sorting, Quickselect | Sorting and the k-th largest value |
| 3760 | [Maximum Substrings With Distinct Start](medium/3760-maximum-substrings-with-distinct-start/solution.md) | Medium | Hash Table, String | Count distinct characters |
| 3761 | [Minimum Absolute Distance Between Mirror Pairs](medium/3761-minimum-absolute-distance-between-mirror-pairs/solution.md) | Medium | Array, Hash Table, Math | Hash map of reversed values |
| 3762 | [Minimum Operations to Equalize Subarrays](hard/3762-minimum-operations-to-equalize-subarrays/solution.md) · [▶ animation](hard/3762-minimum-operations-to-equalize-subarrays/animation.html) | Hard | Array, Math, Binary Search, Binary Indexed Tree, Segment Tree, Sorting | Persistent segment tree for range median |
| 3765 | [Complete Prime Number](medium/3765-complete-prime-number/solution.md) | Medium | Math, Enumeration, Number Theory | Prefix and suffix primality checks |
| 3766 | [Minimum Operations to Make Binary Palindrome](medium/3766-minimum-operations-to-make-binary-palindrome/solution.md) | Medium | Array, Two Pointers, Binary Search, Bit Manipulation | Precomputed binary palindromes and binary search |
| 3767 | [Maximize Points After Choosing K Tasks](medium/3767-maximize-points-after-choosing-k-tasks/solution.md) | Medium | Array, Greedy, Sorting, Heap (Priority Queue) | Greedy on sorted gains |
| 3768 | [Minimum Inversion Count in Subarrays of Fixed Length](hard/3768-minimum-inversion-count-in-subarrays-of-fixed-length/solution.md) · [▶ animation](hard/3768-minimum-inversion-count-in-subarrays-of-fixed-length/animation.html) | Hard | Array, Segment Tree, Sliding Window | Sliding window with a Fenwick tree over value ranks |
| 3769 | [Sort Integers by Binary Reflection](easy/3769-sort-integers-by-binary-reflection/solution.md) | Easy | Array, Sorting | Sort by a computed key (reversed bits) |
| 3770 | [Largest Prime from Consecutive Prime Sum](medium/3770-largest-prime-from-consecutive-prime-sum/solution.md) | Medium | Array, Math, Number Theory | Sieve of Eratosthenes plus running prime sum |
| 3771 | [Total Score of Dungeon Runs](medium/3771-total-score-of-dungeon-runs/solution.md) | Medium | Array, Binary Search, Prefix Sum | Prefix sums and binary search per room |
| 3772 | [Maximum Subgraph Score in a Tree](hard/3772-maximum-subgraph-score-in-a-tree/solution.md) · [▶ animation](hard/3772-maximum-subgraph-score-in-a-tree/animation.html) | Hard | Array, Dynamic Programming, Tree, Depth-First Search | Tree DP with rerooting |
| 3774 | [Absolute Difference Between Maximum and Minimum K Elements](easy/3774-absolute-difference-between-maximum-and-minimum-k-elements/solution.md) | Easy | Array, Sorting | Sort, then sum both ends |
| 3775 | [Reverse Words With Same Vowel Count](medium/3775-reverse-words-with-same-vowel-count/solution.md) | Medium | Two Pointers, String, Simulation | Count vowels and reverse matching words |
| 3776 | [Minimum Moves to Balance Circular Array](medium/3776-minimum-moves-to-balance-circular-array/solution.md) | Medium | Array, Greedy, Sorting | Greedy: pull from nearest neighbours outward |
| 3777 | [Minimum Deletions to Make Alternating Substring](hard/3777-minimum-deletions-to-make-alternating-substring/solution.md) · [▶ animation](hard/3777-minimum-deletions-to-make-alternating-substring/animation.html) | Hard | String, Segment Tree | Fenwick tree over equal adjacent pairs |
| 3779 | [Minimum Number of Operations to Have Distinct Elements](medium/3779-minimum-number-of-operations-to-have-distinct-elements/solution.md) | Medium | Array, Hash Table | Scan from the right for the last duplicate |
| 3780 | [Maximum Sum of Three Numbers Divisible by Three](medium/3780-maximum-sum-of-three-numbers-divisible-by-three/solution.md) | Medium | Array, Greedy, Sorting, Heap (Priority Queue) | Group by remainder, keep top three of each |
| 3781 | [Maximum Score After Binary Swaps](medium/3781-maximum-score-after-binary-swaps/solution.md) | Medium | Array, String, Greedy, Heap (Priority Queue) | Greedy with a max-heap over the prefix |
| 3782 | [Last Remaining Integer After Alternating Deletion Operations](hard/3782-last-remaining-integer-after-alternating-deletion-operations/solution.md) · [▶ animation](hard/3782-last-remaining-integer-after-alternating-deletion-operations/animation.html) | Hard | Math, Recursion | Track the survivors as an arithmetic progression |
| 3783 | [Mirror Distance of an Integer](easy/3783-mirror-distance-of-an-integer/solution.md) | Easy | Math | Reverse the digits |
| 3784 | [Minimum Deletion Cost to Make All Characters Equal](medium/3784-minimum-deletion-cost-to-make-all-characters-equal/solution.md) | Medium | Array, Hash Table, String, Enumeration | Total cost minus the largest per-character cost sum |
| 3785 | [Minimum Swaps to Avoid Forbidden Values](hard/3785-minimum-swaps-to-avoid-forbidden-values/solution.md) · [▶ animation](hard/3785-minimum-swaps-to-avoid-forbidden-values/animation.html) | Hard | Array, Hash Table, Greedy, Counting | Hall-type feasibility check plus pairing of fixed points |
| 3786 | [Total Sum of Interaction Cost in Tree Groups](hard/3786-total-sum-of-interaction-cost-in-tree-groups/solution.md) · [▶ animation](hard/3786-total-sum-of-interaction-cost-in-tree-groups/animation.html) | Hard | Array, Tree, Depth-First Search | Edge contribution with per-group subtree counts |
| 3788 | [Maximum Score of a Split](medium/3788-maximum-score-of-a-split/solution.md) | Medium | Array, Prefix Sum | Prefix sums with a suffix minimum |
| 3789 | [Minimum Cost to Acquire Required Items](medium/3789-minimum-cost-to-acquire-required-items/solution.md) | Medium | Math, Greedy | Try the breakpoints of a piecewise-linear cost |
| 3790 | [Smallest All-Ones Multiple](medium/3790-smallest-all-ones-multiple/solution.md) | Medium | Hash Table, Math | Remainder iteration with pigeonhole bound |
| 3791 | [Number of Balanced Integers in a Range](hard/3791-number-of-balanced-integers-in-a-range/solution.md) · [▶ animation](hard/3791-number-of-balanced-integers-in-a-range/animation.html) | Hard | Dynamic Programming | Digit DP on alternating digit sum |
| 3794 | [Reverse String Prefix](easy/3794-reverse-string-prefix/solution.md) | Easy | Two Pointers, String | Two-pointer reversal of a prefix |
| 3795 | [Minimum Subarray Length With Distinct Sum At Least K](medium/3795-minimum-subarray-length-with-distinct-sum-at-least-k/solution.md) | Medium | Array, Hash Table, Sliding Window | Sliding window with value counts |
| 3796 | [Find Maximum Value in a Constrained Sequence](medium/3796-find-maximum-value-in-a-constrained-sequence/solution.md) | Medium | Array, Greedy | Forward and backward upper-bound passes |
| 3797 | [Count Routes to Climb a Rectangular Grid](hard/3797-count-routes-to-climb-a-rectangular-grid/solution.md) · [▶ animation](hard/3797-count-routes-to-climb-a-rectangular-grid/animation.html) | Hard | Array, Dynamic Programming, Matrix, Prefix Sum | Row-by-row DP with prefix-sum windows |
| 3798 | [Largest Even Number](easy/3798-largest-even-number/solution.md) | Easy | String | Cut after the last even digit |
| 3799 | [Word Squares II](medium/3799-word-squares-ii/solution.md) | Medium | Array, String, Backtracking, Sorting, Enumeration | Enumerate ordered quadruples of distinct words |
| 3800 | [Minimum Cost to Make Two Binary Strings Equal](medium/3800-minimum-cost-to-make-two-binary-strings-equal/solution.md) | Medium | String, Greedy | Greedy pairing of mismatch types |
| 3801 | [Minimum Cost to Merge Sorted Lists](hard/3801-minimum-cost-to-merge-sorted-lists/solution.md) · [▶ animation](hard/3801-minimum-cost-to-merge-sorted-lists/animation.html) | Hard | Array, Two Pointers, Binary Search, Dynamic Programming, Bit Manipulation | Bitmask DP over submasks, medians by binary search on value |
| 3803 | [Count Residue Prefixes](easy/3803-count-residue-prefixes/solution.md) | Easy | Hash Table, String | One pass with a set of seen letters |
| 3804 | [Number of Centered Subarrays](medium/3804-number-of-centered-subarrays/solution.md) | Medium | Array, Hash Table, Enumeration | Enumerate subarrays by start, growing a running sum and a value set |
| 3805 | [Count Caesar Cipher Pairs](medium/3805-count-caesar-cipher-pairs/solution.md) | Medium | Array, Hash Table, Math, String, Counting | Normalize each word to start with 'a', count equal keys |
| 3806 | [Maximum Bitwise AND After Increment Operations](hard/3806-maximum-bitwise-and-after-increment-operations/solution.md) · [▶ animation](hard/3806-maximum-bitwise-and-after-increment-operations/animation.html) | Hard | Array, Greedy, Bit Manipulation, Sorting | Greedy bit by bit from the top, cheapest raise per number, m smallest costs |
| 3809 | [Best Reachable Tower](medium/3809-best-reachable-tower/solution.md) | Medium | Array | Single scan keeping the best (quality, coordinate) so far |
| 3810 | [Minimum Operations to Reach Target Array](medium/3810-minimum-operations-to-reach-target-array/solution.md) | Medium | Array, Hash Table, Greedy | Count distinct starting values at mismatched positions |
| 3811 | [Number of Alternating XOR Partitions](medium/3811-number-of-alternating-xor-partitions/solution.md) | Medium | Array, Hash Table, Dynamic Programming, Bit Manipulation | Prefix XOR DP with two hash maps (last block target1 or target2) |
| 3812 | [Minimum Edge Toggles on a Tree](hard/3812-minimum-edge-toggles-on-a-tree/solution.md) · [▶ animation](hard/3812-minimum-edge-toggles-on-a-tree/animation.html) | Hard | Tree, Depth-First Search, Graph Theory, Topological Sort, Sorting | Leaves-up parity: a node with odd need takes its parent edge |
| 3813 | [Vowel-Consonant Score](easy/3813-vowel-consonant-score/solution.md) | Easy | String, Simulation | Count vowels and consonants, skipping digits and spaces |
| 3814 | [Maximum Capacity Within Budget](medium/3814-maximum-capacity-within-budget/solution.md) | Medium | Array, Two Pointers, Binary Search, Sorting | Sort by cost, binary search the partner range, prefix maximum |
| 3815 | [Design Auction System](medium/3815-design-auction-system/solution.md) | Medium | Hash Table, Design, Heap (Priority Queue), Ordered Set | Per-item max-heap with lazy deletion, checked against a bid map |
| 3816 | [Lexicographically Smallest String After Deleting Duplicate Characters](hard/3816-lexicographically-smallest-string-after-deleting-duplicate-characters/solution.md) · [▶ animation](hard/3816-lexicographically-smallest-string-after-deleting-duplicate-characters/animation.html) | Hard | Hash Table, String, Stack, Greedy, Monotonic Stack | Monotonic stack that keeps one copy of each letter, then trims the tail |
| 3818 | [Minimum Prefix Removal to Make Array Strictly Increasing](medium/3818-minimum-prefix-removal-to-make-array-strictly-increasing/solution.md) | Medium | Array | Find the longest strictly increasing suffix |
| 3819 | [Rotate Non Negative Elements](medium/3819-rotate-non-negative-elements/solution.md) | Medium | Array, Simulation | Extract, rotate by k mod count, write back |
| 3820 | [Pythagorean Distance Nodes in a Tree](medium/3820-pythagorean-distance-nodes-in-a-tree/solution.md) | Medium | Tree, Breadth-First Search | Three BFS runs, then check each node |
| 3821 | [Find Nth Smallest Integer With K One Bits](hard/3821-find-nth-smallest-integer-with-k-one-bits/solution.md) · [▶ animation](hard/3821-find-nth-smallest-integer-with-k-one-bits/animation.html) | Hard | Math, Bit Manipulation, Combinatorics | Build bits from the top by counting with binomials |
| 3823 | [Reverse Letters Then Special Characters in a String](easy/3823-reverse-letters-then-special-characters-in-a-string/solution.md) | Easy | Two Pointers, String, Simulation | Split by type, refill each slot from the end of its group |
| 3824 | [Minimum K to Reduce Array Within Limit](medium/3824-minimum-k-to-reduce-array-within-limit/solution.md) | Medium | Array, Binary Search | Binary search on the answer |
| 3825 | [Longest Strictly Increasing Subsequence With Non-Zero Bitwise AND](medium/3825-longest-strictly-increasing-subsequence-with-non-zero-bitwise-and/solution.md) | Medium | Array, Binary Search, Bit Manipulation, Enumeration | Per-bit filter plus patience-sorting LIS |
| 3826 | [Minimum Partition Score](hard/3826-minimum-partition-score/solution.md) · [▶ animation](hard/3826-minimum-partition-score/animation.html) | Hard | Array, Binary Search, Divide and Conquer, Dynamic Programming, Queue, Prefix Sum, Monotonic Queue | Partition DP with divide-and-conquer optimization |
| 3827 | [Count Monobit Integers](easy/3827-count-monobit-integers/solution.md) | Easy | Bit Manipulation, Enumeration | Enumerate the all-ones numbers 2^b - 1 |
| 3828 | [Final Element After Subarray Deletions](medium/3828-final-element-after-subarray-deletions/solution.md) | Medium | Array, Math, Brainteaser, Game Theory | Game reasoning: the answer is the larger end |
| 3829 | [Design Ride Sharing System](medium/3829-design-ride-sharing-system/solution.md) | Medium | Hash Table, Design, Queue, Data Stream | Two FIFO queues with lazy deletion of cancelled riders |
| 3830 | [Longest Alternating Subarray After Removing At Most One Element](hard/3830-longest-alternating-subarray-after-removing-at-most-one-element/solution.md) · [▶ animation](hard/3830-longest-alternating-subarray-after-removing-at-most-one-element/animation.html) | Hard | Array, Dynamic Programming, Enumeration | Prefix and suffix run lengths, glue across each removed index |
| 3833 | [Count Dominant Indices](easy/3833-count-dominant-indices/solution.md) | Easy | Array, Enumeration | Right-to-left running suffix sum |
| 3834 | [Merge Adjacent Equal Elements](medium/3834-merge-adjacent-equal-elements/solution.md) | Medium | Array, Stack, Simulation | Stack that merges the top pair while equal |
| 3835 | [Count Subarrays With Cost Less Than or Equal to K](medium/3835-count-subarrays-with-cost-less-than-or-equal-to-k/solution.md) | Medium | Array, Queue, Monotonic Queue | Sliding window with monotonic max and min deques |
| 3836 | [Maximum Score Using Exactly K Pairs](hard/3836-maximum-score-using-exactly-k-pairs/solution.md) · [▶ animation](hard/3836-maximum-score-using-exactly-k-pairs/animation.html) | Hard | Array, Dynamic Programming | Three-dimensional DP over prefixes and pair count |
| 3838 | [Weighted Word Mapping](easy/3838-weighted-word-mapping/solution.md) | Easy | Array, String, Simulation | Direct simulation with modular mapping |
| 3839 | [Number of Prefix Connected Groups](medium/3839-number-of-prefix-connected-groups/solution.md) | Medium | Array, Hash Table, String, Counting | Hash map counting of length-k prefixes |
| 3840 | [House Robber V](medium/3840-house-robber-v/solution.md) | Medium | Array, Dynamic Programming | Take/skip DP with a color check |
| 3841 | [Palindromic Path Queries in a Tree](hard/3841-palindromic-path-queries-in-a-tree/solution.md) · [▶ animation](hard/3841-palindromic-path-queries-in-a-tree/animation.html) | Hard | Array, String, Divide and Conquer, Bit Manipulation, Tree, Depth-First Search, Binary Indexed Tree, Segment Tree | Euler tour + XOR Fenwick tree + binary-lifting LCA |
| 3842 | [Toggle Light Bulbs](easy/3842-toggle-light-bulbs/solution.md) | Easy | Array, Hash Table, Sorting, Simulation | Parity toggling in a fixed-size array |
| 3843 | [First Element with Unique Frequency](medium/3843-first-element-with-unique-frequency/solution.md) | Medium | Array, Hash Table, Counting | Frequency of frequencies |
| 3844 | [Longest Almost-Palindromic Substring](medium/3844-longest-almost-palindromic-substring/solution.md) | Medium | Two Pointers, String, Dynamic Programming | Center expansion with one skip |
| 3845 | [Maximum Subarray XOR with Bounded Range](hard/3845-maximum-subarray-xor-with-bounded-range/solution.md) · [▶ animation](hard/3845-maximum-subarray-xor-with-bounded-range/animation.html) | Hard | Array, Bit Manipulation, Trie, Queue, Sliding Window, Prefix Sum, Monotonic Queue | Sliding window with monotonic deques and a counted binary trie |
| 3847 | [Find the Score Difference in a Game](medium/3847-find-the-score-difference-in-a-game/solution.md) | Medium | Array, Simulation | Simulation with a role flag |
| 3848 | [Check Digitorial Permutation](medium/3848-check-digitorial-permutation/solution.md) | Medium | Math, Counting | Invariant factorial sum and digit multiset comparison |
| 3849 | [Maximum Bitwise XOR After Rearrangement](medium/3849-maximum-bitwise-xor-after-rearrangement/solution.md) | Medium | String, Greedy, Bit Manipulation | Greedy from the most significant bit |
| 3850 | [Count Sequences to K](hard/3850-count-sequences-to-k/solution.md) · [▶ animation](hard/3850-count-sequences-to-k/animation.html) | Hard | Array, Math, Dynamic Programming, Memoization, Number Theory | DP over prime exponent vectors (2, 3, 5) |
| 3852 | [Smallest Pair With Different Frequencies](easy/3852-smallest-pair-with-different-frequencies/solution.md) | Easy | Array, Hash Table, Counting | Frequency count and sorted scan |
| 3853 | [Merge Close Characters](medium/3853-merge-close-characters/solution.md) | Medium | Hash Table, String, Simulation | Direct simulation of the merge rule |
| 3854 | [Minimum Operations to Make Array Parity Alternating](medium/3854-minimum-operations-to-make-array-parity-alternating/solution.md) | Medium | Array, Greedy | Count mismatches per pattern, then smallest window covering every element's candidates |
| 3855 | [Sum of K-Digit Numbers in a Range](hard/3855-sum-of-k-digit-numbers-in-a-range/solution.md) · [▶ animation](hard/3855-sum-of-k-digit-numbers-in-a-range/animation.html) | Hard | Math, Divide and Conquer, Combinatorics, Number Theory | Contribution counting with a modular repunit |
| 3856 | [Trim Trailing Vowels](easy/3856-trim-trailing-vowels/solution.md) | Easy | String | Scan back from the end |
| 3857 | [Minimum Cost to Split into Ones](medium/3857-minimum-cost-to-split-into-ones/solution.md) | Medium | Math, Dynamic Programming | Pair-counting invariant: the total is always C(n, 2) |
| 3858 | [Minimum Bitwise OR From Grid](medium/3858-minimum-bitwise-or-from-grid/solution.md) | Medium | Array, Greedy, Bit Manipulation, Matrix | Greedy bit by bit from the highest, keeping a forbidden-bit mask |
| 3859 | [Count Subarrays With K Distinct Integers](hard/3859-count-subarrays-with-k-distinct-integers/solution.md) · [▶ animation](hard/3859-count-subarrays-with-k-distinct-integers/animation.html) | Hard | Array, Hash Table, Sliding Window, Counting | Two sliding windows for exactly k distinct plus a lazy min-heap of m-th-last positions |
| 3861 | [Minimum Capacity Box](easy/3861-minimum-capacity-box/solution.md) | Easy | Array | Single scan keeping the best fitting index |
| 3862 | [Find the Smallest Balanced Index](medium/3862-find-the-smallest-balanced-index/solution.md) | Medium | Array, Prefix Sum | Prefix sum against a clamped suffix product |
| 3863 | [Minimum Operations to Sort a String](medium/3863-minimum-operations-to-sort-a-string/solution.md) | Medium | String | Case analysis on where the minimum and maximum characters sit |
| 3864 | [Minimum Cost to Partition a Binary String](hard/3864-minimum-cost-to-partition-a-binary-string/solution.md) · [▶ animation](hard/3864-minimum-cost-to-partition-a-binary-string/animation.html) | Hard | String, Divide and Conquer, Prefix Sum | Divide and conquer over halves with prefix counts |
| 3866 | [First Unique Even Element](easy/3866-first-unique-even-element/solution.md) | Easy | Array, Hash Table, Counting | Count frequencies, then scan in order |
| 3867 | [Sum of GCD of Formed Pairs](medium/3867-sum-of-gcd-of-formed-pairs/solution.md) | Medium | Array, Math, Two Pointers, Sorting, Simulation, Number Theory | Running maximum, sort, then two pointers from both ends |
| 3868 | [Minimum Cost to Equalize Arrays Using Swaps](medium/3868-minimum-cost-to-equalize-arrays-using-swaps/solution.md) | Medium | Array, Hash Table, Greedy, Counting | Counting surplus copies per value |
| 3869 | [Count Fancy Numbers in a Range](hard/3869-count-fancy-numbers-in-a-range/solution.md) · [▶ animation](hard/3869-count-fancy-numbers-in-a-range/animation.html) | Hard | Math, Dynamic Programming | Digit DP on digit sum plus enumeration of monotone numbers |
| 3870 | [Count Commas in Range](easy/3870-count-commas-in-range/solution.md) | Easy | Math | Count per comma position |
| 3871 | [Count Commas in Range II](medium/3871-count-commas-in-range-ii/solution.md) | Medium | Math | Count per comma position |
| 3872 | [Longest Arithmetic Sequence After Changing At Most One Element](medium/3872-longest-arithmetic-sequence-after-changing-at-most-one-element/solution.md) | Medium | Array, Enumeration | Prefix and suffix runs, enumerate the changed element |
| 3873 | [Maximum Points Activated with One Addition](hard/3873-maximum-points-activated-with-one-addition/solution.md) · [▶ animation](hard/3873-maximum-points-activated-with-one-addition/animation.html) | Hard | Array, Hash Table, Union-Find | Union-find on rows and columns, join the two largest components |
| 3875 | [Construct Uniform Parity Array I](easy/3875-construct-uniform-parity-array-i/solution.md) | Easy | Array, Math | Parity case analysis |
| 3876 | [Construct Uniform Parity Array II](medium/3876-construct-uniform-parity-array-ii/solution.md) | Medium | Array, Math | Parity case analysis on the minimum |
| 3877 | [Minimum Removals to Achieve Target XOR](medium/3877-minimum-removals-to-achieve-target-xor/solution.md) | Medium | Array, Dynamic Programming, Bit Manipulation | Knapsack DP over XOR values |
| 3878 | [Count Good Subarrays](hard/3878-count-good-subarrays/solution.md) · [▶ animation](hard/3878-count-good-subarrays/animation.html) | Hard | Array, Stack, Bit Manipulation, Monotonic Stack | Contribution counting with per-bit nearest blockers |
| 3880 | [Minimum Absolute Difference Between Two Values](easy/3880-minimum-absolute-difference-between-two-values/solution.md) | Easy | Array, Enumeration | One pass tracking the last position of each value |
| 3881 | [Direction Assignments with Exactly K Visible People](medium/3881-direction-assignments-with-exactly-k-visible-people/solution.md) | Medium | Math, Combinatorics | Binomial coefficient with modular inverse |
| 3882 | [Minimum XOR Path in a Grid](medium/3882-minimum-xor-path-in-a-grid/solution.md) | Medium | Array, Dynamic Programming, Bit Manipulation, Matrix | Grid DP over reachable XOR values |
| 3883 | [Count Non Decreasing Arrays With Given Digit Sums](hard/3883-count-non-decreasing-arrays-with-given-digit-sums/solution.md) · [▶ animation](hard/3883-count-non-decreasing-arrays-with-given-digit-sums/animation.html) | Hard | Array, Dynamic Programming, Prefix Sum | DP over last value with prefix sums |
| 3884 | [First Matching Character From Both Ends](easy/3884-first-matching-character-from-both-ends/solution.md) | Easy | Two Pointers, String | Two pointers from both ends |
| 3885 | [Design Event Manager](medium/3885-design-event-manager/solution.md) | Medium | Array, Hash Table, Design, Heap (Priority Queue), Ordered Set | Max-heap with lazy deletion |
| 3886 | [Sum of Sortable Integers](hard/3886-sum-of-sortable-integers/solution.md) · [▶ animation](hard/3886-sum-of-sortable-integers/animation.html) | Hard | Array, Math, Sorting, Enumeration | Divisor enumeration with block rotation check |
| 3887 | [Incremental Even-Weighted Cycle Queries](hard/3887-incremental-even-weighted-cycle-queries/solution.md) · [▶ animation](hard/3887-incremental-even-weighted-cycle-queries/animation.html) | Hard | Union-Find, Graph Theory | Union-Find with parity |
| 3889 | [Mirror Frequency Distance](medium/3889-mirror-frequency-distance/solution.md) | Medium | Hash Table, String, Counting | Frequency counting over mirror pairs |
| 3890 | [Integers With Multiple Sum of Two Cubes](medium/3890-integers-with-multiple-sum-of-two-cubes/solution.md) | Medium | Hash Table, Sorting, Counting, Enumeration | Enumerate cube pairs with a hash map |
| 3891 | [Minimum Increase to Maximize Special Indices](medium/3891-minimum-increase-to-maximize-special-indices/solution.md) | Medium | Array, Dynamic Programming, Greedy, Prefix Sum | Parity pattern with prefix and suffix sums |
| 3892 | [Minimum Operations to Achieve At Least K Peaks](hard/3892-minimum-operations-to-achieve-at-least-k-peaks/solution.md) · [▶ animation](hard/3892-minimum-operations-to-achieve-at-least-k-peaks/animation.html) | Hard | Array, Dynamic Programming | Regret greedy on a circular linked list |
| 3894 | [Traffic Signal Color](easy/3894-traffic-signal-color/solution.md) | Easy | Math, String, Simulation | Simple conditionals |
| 3895 | [Count Digit Appearances](medium/3895-count-digit-appearances/solution.md) | Medium | Array, Math | Digit extraction |
| 3896 | [Minimum Operations to Transform Array into Alternating Prime](medium/3896-minimum-operations-to-transform-array-into-alternating-prime/solution.md) | Medium | Array, Math, Two Pointers, Binary Search, Sorting, Number Theory | Sieve with next-prime table |
| 3897 | [Maximum Value of Concatenated Binary Segments](hard/3897-maximum-value-of-concatenated-binary-segments/solution.md) · [▶ animation](hard/3897-maximum-value-of-concatenated-binary-segments/animation.html) | Hard | Array, Greedy, Sorting | Greedy ordering of segments |
| 3898 | [Find the Degree of Each Vertex](easy/3898-find-the-degree-of-each-vertex/solution.md) | Easy | Array, Graph Theory, Matrix | Row sums of the adjacency matrix |
| 3899 | [Angles of a Triangle](medium/3899-angles-of-a-triangle/solution.md) | Medium | Array, Math, Geometry | Law of cosines |
| 3900 | [Longest Balanced Substring After One Swap](medium/3900-longest-balanced-substring-after-one-swap/solution.md) | Medium | Hash Table, String, Prefix Sum | Prefix balance with position lists and binary search |
| 3901 | [Good Subsequence Queries](hard/3901-good-subsequence-queries/solution.md) · [▶ animation](hard/3901-good-subsequence-queries/animation.html) | Hard | Array, Math, Segment Tree, Number Theory | GCD segment tree with a small-n brute force |
| 3903 | [Smallest Stable Index I](easy/3903-smallest-stable-index-i/solution.md) | Easy | Array, Prefix Sum | Prefix maximum and suffix minimum |
| 3904 | [Smallest Stable Index II](medium/3904-smallest-stable-index-ii/solution.md) | Medium | Array, Prefix Sum | Prefix maximum and suffix minimum |
| 3905 | [Multi Source Flood Fill](medium/3905-multi-source-flood-fill/solution.md) | Medium | Array, Breadth-First Search, Matrix | Multi-source BFS seeded by decreasing colour |
| 3906 | [Count Good Integers on a Grid Path](hard/3906-count-good-integers-on-a-grid-path/solution.md) · [▶ animation](hard/3906-count-good-integers-on-a-grid-path/animation.html) | Hard | Dynamic Programming | Digit DP on the last path digit |
| 3908 | [Valid Digit Number](easy/3908-valid-digit-number/solution.md) | Easy | Math | Check the decimal string |
| 3909 | [Compare Sums of Bitonic Parts](medium/3909-compare-sums-of-bitonic-parts/solution.md) | Medium | Array | Find the peak, then two sums |
| 3910 | [Count Connected Subgraphs with Even Node Sum](hard/3910-count-connected-subgraphs-with-even-node-sum/solution.md) · [▶ animation](hard/3910-count-connected-subgraphs-with-even-node-sum/animation.html) | Hard | Array, Bit Manipulation, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Enumeration | Subset enumeration with bitmask flood fill |
| 3911 | [K-th Smallest Remaining Even Integer in Subarray Queries](hard/3911-k-th-smallest-remaining-even-integer-in-subarray-queries/solution.md) · [▶ animation](hard/3911-k-th-smallest-remaining-even-integer-in-subarray-queries/animation.html) | Hard | Array, Binary Search | Prefix counts and binary search on missing count |
| 3912 | [Valid Elements in an Array](easy/3912-valid-elements-in-an-array/solution.md) | Easy | Array | Prefix and suffix maximum |
| 3913 | [Sort Vowels by Frequency](medium/3913-sort-vowels-by-frequency/solution.md) | Medium | String, Sorting, Counting | Count, sort five keys, refill vowel slots |
| 3914 | [Minimum Operations to Make Array Non Decreasing](medium/3914-minimum-operations-to-make-array-non-decreasing/solution.md) | Medium | Array, Greedy | Sum of drops in the difference array |
| 3915 | [Maximum Sum of Alternating Subsequence With Distance at Least K](hard/3915-maximum-sum-of-alternating-subsequence-with-distance-at-least-k/solution.md) · [▶ animation](hard/3915-maximum-sum-of-alternating-subsequence-with-distance-at-least-k/animation.html) | Hard | Array, Dynamic Programming, Segment Tree | Up/down DP with Fenwick prefix maximum over values |
| 3917 | [Count Indices With Opposite Parity](easy/3917-count-indices-with-opposite-parity/solution.md) | Easy | Array | Suffix parity counts |
| 3918 | [Sum of Primes Between Number and Its Reverse](medium/3918-sum-of-primes-between-number-and-its-reverse/solution.md) | Medium | Math, Number Theory | Digit reversal and sieve of Eratosthenes |
| 3919 | [Minimum Cost to Move Between Indices](medium/3919-minimum-cost-to-move-between-indices/solution.md) | Medium | Array, Greedy, Prefix Sum | Per-gap cheapest crossing cost with directional prefix sums |
| 3920 | [Maximize Fixed Points After Deletions](hard/3920-maximize-fixed-points-after-deletions/solution.md) · [▶ animation](hard/3920-maximize-fixed-points-after-deletions/animation.html) | Hard | Array, Binary Search, Sorting | Sort by (index - value) then strictly increasing LIS |
| 3921 | [Score Validator](easy/3921-score-validator/solution.md) | Easy | Array, String, Simulation | Direct simulation |
| 3922 | [Minimum Flips to Make Binary String Coherent](medium/3922-minimum-flips-to-make-binary-string-coherent/solution.md) | Medium | String | Classify coherent strings into three shapes |
| 3923 | [Minimum Generations to Target Point](medium/3923-minimum-generations-to-target-point/solution.md) | Medium | Array, Hash Table, Simulation | Generation-by-generation set expansion |
| 3924 | [Minimum Threshold Path With Limited Heavy Edges](hard/3924-minimum-threshold-path-with-limited-heavy-edges/solution.md) · [▶ animation](hard/3924-minimum-threshold-path-with-limited-heavy-edges/animation.html) | Hard | Binary Search, Breadth-First Search, Graph Theory | Binary search on threshold with 0-1 BFS |
| 3925 | [Concatenate Array With Reverse](easy/3925-concatenate-array-with-reverse/solution.md) | Easy | Array, Simulation | Array construction |
| 3926 | [Count Valid Word Occurrences](medium/3926-count-valid-word-occurrences/solution.md) | Medium | Array, Hash Table, String, Counting | Linear scan tokenizer with a hash map of word counts |
| 3927 | [Minimize Array Sum Using Divisible Replacements](medium/3927-minimize-array-sum-using-divisible-replacements/solution.md) | Medium | Array, Hash Table, Math, Greedy, Number Theory | Sieve-style smallest present divisor |
| 3928 | [Minimum Cost to Buy Apples II](hard/3928-minimum-cost-to-buy-apples-ii/solution.md) · [▶ animation](hard/3928-minimum-cost-to-buy-apples-ii/animation.html) | Hard | Array, Graph Theory, Heap (Priority Queue), Shortest Path | Per-source Dijkstra on a two-layer state graph |
| 3931 | [Check Adjacent Digit Differences](easy/3931-check-adjacent-digit-differences/solution.md) | Easy | String | Single pass over neighbours |
| 3932 | [Count K-th Roots in a Range](medium/3932-count-k-th-roots-in-a-range/solution.md) | Medium | Math, Binary Search | Integer k-th root by binary search |
| 3933 | [Largest Local Values in a Matrix II](medium/3933-largest-local-values-in-a-matrix-ii/solution.md) | Medium | Array, Matrix, Prefix Sum | Per-value 2D prefix sums of larger cells |
| 3934 | [Smallest Unique Subarray](hard/3934-smallest-unique-subarray/solution.md) · [▶ animation](hard/3934-smallest-unique-subarray/animation.html) | Hard | Array, Hash Table, Binary Search, Rolling Hash, Suffix Array, Hash Function | Binary search on length with double rolling hash |
| 3936 | [Minimum Swaps to Move Zeros to End](easy/3936-minimum-swaps-to-move-zeros-to-end/solution.md) | Easy | Array, Two Pointers | Count zeros in the target prefix |
| 3937 | [Minimum Operations to Make Array Modulo Alternating I](medium/3937-minimum-operations-to-make-array-modulo-alternating-i/solution.md) | Medium | Array, Enumeration | Per-parity cost table, enumerate remainder pairs |
| 3938 | [Maximum Path Intersection Sum in a Grid](medium/3938-maximum-path-intersection-sum-in-a-grid/solution.md) | Medium | Array, Dynamic Programming, Matrix, Prefix Sum | Shape of the intersection + max run sum per row/column |
| 3939 | [Count Non Adjacent Subsets in a Rooted Tree](hard/3939-count-non-adjacent-subsets-in-a-rooted-tree/solution.md) · [▶ animation](hard/3939-count-non-adjacent-subsets-in-a-rooted-tree/animation.html) | Hard | Array, Dynamic Programming, Tree, Depth-First Search | Tree DP (take / skip) over sums modulo k |
| 3940 | [Limit Occurrences in Sorted Array](easy/3940-limit-occurrences-in-sorted-array/solution.md) | Easy | Array, Two Pointers | Read/write pointers, compare with k-th kept item |
| 3941 | [Password Strength](medium/3941-password-strength/solution.md) | Medium | Hash Table, String | Set of distinct characters |
| 3942 | [Minimum Operations to Sort a Permutation](medium/3942-minimum-operations-to-sort-a-permutation/solution.md) | Medium | Array | BFS over (direction, offset) states |
| 3943 | [Number of Pairs After Increment](hard/3943-number-of-pairs-after-increment/solution.md) · [▶ animation](hard/3943-number-of-pairs-after-increment/animation.html) | Hard | Array, Hash Table, Divide and Conquer, Counting | Sqrt decomposition with per-block hash counts and lazy add |
| 3945 | [Digit Frequency Score](easy/3945-digit-frequency-score/solution.md) | Easy | Hash Table, Math | Digit sum |
| 3946 | [Maximum Number of Items From Sale I](medium/3946-maximum-number-of-items-from-sale-i/solution.md) | Medium | Array, Dynamic Programming, Greedy | 0/1 knapsack on first copies + greedy cheapest refill |
| 3947 | [Maximum Number of Items From Sale II](medium/3947-maximum-number-of-items-from-sale-ii/solution.md) | Medium | Array, Greedy, Sorting, Heap (Priority Queue) | Exchange argument: cheapest doubles, then cheapest singles |
| 3948 | [Lexicographically Maximum MEX Array](hard/3948-lexicographically-maximum-mex-array/solution.md) · [▶ animation](hard/3948-lexicographically-maximum-mex-array/animation.html) | Hard | Array, Hash Table, Greedy, Queue | Greedy: suffix MEX, shortest prefix reaching it |
| 3950 | [Exactly One Consecutive Set Bits Pair](easy/3950-exactly-one-consecutive-set-bits-pair/solution.md) | Easy | Bit Manipulation | n & (n >> 1), then power-of-two test |
| 3951 | [Minimum Energy to Maintain Brightness](medium/3951-minimum-energy-to-maintain-brightness/solution.md) | Medium | Array, Sorting | Bulbs per unit times merged interval length |
| 3952 | [Maximum Total Value of Covered Indices](medium/3952-maximum-total-value-of-covered-indices/solution.md) | Medium | Array, String, Dynamic Programming, Greedy | Greedy per block of consecutive tokens |
| 3953 | [Maximum Score with Co-Prime Element](hard/3953-maximum-score-with-co-prime-element/solution.md) · [▶ animation](hard/3953-maximum-score-with-co-prime-element/animation.html) | Hard | Array, Hash Table, Math, Combinatorics, Enumeration, Number Theory | Moebius inversion to count coprime elements |
| 3954 | [Sum of Compatible Numbers in Range I](easy/3954-sum-of-compatible-numbers-in-range-i/solution.md) | Easy | Dynamic Programming, Bit Manipulation, Enumeration | Brute force over the range with bitwise AND |
| 3955 | [Valid Binary Strings With Cost Limit](medium/3955-valid-binary-strings-with-cost-limit/solution.md) | Medium | String, Backtracking, Bit Manipulation, Enumeration | Backtracking with pruning on cost |
| 3956 | [Maximum Sum of M Non-Overlapping Subarrays I](hard/3956-maximum-sum-of-m-non-overlapping-subarrays-i/solution.md) · [▶ animation](hard/3956-maximum-sum-of-m-non-overlapping-subarrays-i/animation.html) | Hard | Array, Binary Search, Dynamic Programming, Queue, Sliding Window, Prefix Sum, Monotonic Queue | Layered DP with a monotonic deque |
| 3957 | [Maximum Sum of M Non-Overlapping Subarrays II](hard/3957-maximum-sum-of-m-non-overlapping-subarrays-ii/solution.md) · [▶ animation](hard/3957-maximum-sum-of-m-non-overlapping-subarrays-ii/animation.html) | Hard | Array, Binary Search, Dynamic Programming, Queue, Sliding Window, Prefix Sum, Monotonic Queue | Aliens trick (Lagrangian relaxation) with a monotonic deque DP |
| 3959 | [Check Good Integer](easy/3959-check-good-integer/solution.md) | Easy | Math, Simulation | Digit extraction |
| 3960 | [Frequency Balance Subarray](medium/3960-frequency-balance-subarray/solution.md) | Medium | Array, Hash Table, Counting | Enumerate starts with frequency-of-frequency counts |
| 3961 | [Maximize Sum of Device Ratings](medium/3961-maximize-sum-of-device-ratings/solution.md) | Medium | Array, Greedy, Sorting, Matrix | Greedy exchange argument with a single sink device |
| 3962 | [Maximum Subarray Sum After at Most K Swaps](hard/3962-maximum-subarray-sum-after-at-most-k-swaps/solution.md) · [▶ animation](hard/3962-maximum-subarray-sum-after-at-most-k-swaps/animation.html) | Hard | Array, Hash Table, Greedy, Binary Indexed Tree, Sorting, Heap (Priority Queue), Ordered Set | Fenwick tree order statistics over value ranks |
| 3963 | [Create Grid With Exactly One Path](easy/3963-create-grid-with-exactly-one-path/solution.md) | Easy |  | Construction: open first row and last column |
| 3964 | [Minimum Lights to Illuminate a Road](medium/3964-minimum-lights-to-illuminate-a-road/solution.md) | Medium | Array, Prefix Sum | Difference array plus greedy covering |
| 3965 | [Finish Time of Tasks I](medium/3965-finish-time-of-tasks-i/solution.md) | Medium | Array, Dynamic Programming, Tree, Depth-First Search | Post-order tree DP |
| 3966 | [Count Good Integers in a Range](hard/3966-count-good-integers-in-a-range/solution.md) · [▶ animation](hard/3966-count-good-integers-in-a-range/animation.html) | Hard | Math, Dynamic Programming | Digit DP |
| 3968 | [Maximum Manhattan Distance After All Moves](medium/3968-maximum-manhattan-distance-after-all-moves/solution.md) | Medium | Math, String, Counting | Count moves; every wildcard adds one unit |
| 3969 | [Valid Subarrays With Matching Sum Digits I](medium/3969-valid-subarrays-with-matching-sum-digits-i/solution.md) | Medium | Array, Hash Table, Sliding Window, Enumeration, Prefix Sum | Enumerate all subarrays with running sums |
| 3970 | [Shortest Path With At Most K Consecutive Identical Characters](medium/3970-shortest-path-with-at-most-k-consecutive-identical-characters/solution.md) | Medium | String, Graph Theory, Heap (Priority Queue), Shortest Path | Dijkstra on (node, current run length) states |
| 3971 | [Maximum Total Value](hard/3971-maximum-total-value/solution.md) · [▶ animation](hard/3971-maximum-total-value/animation.html) | Hard | Array, Math, Binary Search, Greedy | Binary search on the smallest gain taken, arithmetic series sums |
| 3974 | [Maximum Total Sum of K Selected Elements](medium/3974-maximum-total-sum-of-k-selected-elements/solution.md) | Medium | Array, Greedy, Sorting | Sort and pair largest values with largest multipliers |
| 3975 | [Filter Occupied Intervals](medium/3975-filter-occupied-intervals/solution.md) | Medium | Array, Sorting | Sort and merge intervals, then cut out one window |
| 3976 | [Maximum Subarray Sum After Multiplier](medium/3976-maximum-subarray-sum-after-multiplier/solution.md) | Medium | Array, Dynamic Programming | Three-phase Kadane, once per operation |
| 3977 | [Minimum Time to Reach Target With Limited Power](hard/3977-minimum-time-to-reach-target-with-limited-power/solution.md) · [▶ animation](hard/3977-minimum-time-to-reach-target-with-limited-power/animation.html) | Hard | Array, Dynamic Programming, Graph Theory, Heap (Priority Queue), Shortest Path | DP over (remaining power, node), power strictly decreasing |
| 3978 | [Unique Middle Element](easy/3978-unique-middle-element/solution.md) | Easy | Array, Counting | Count occurrences of the middle value |
| 3979 | [Maximum Valid Pair Sum](medium/3979-maximum-valid-pair-sum/solution.md) | Medium | Array, Enumeration | Enumerate the right index with a lagged prefix maximum |
| 3980 | [Minimum Operations to Transform Binary String](medium/3980-minimum-operations-to-transform-binary-string/solution.md) | Medium | String, Dynamic Programming, Greedy | Cost formula 3·pairs + Δones, greedy interval cover |
| 3981 | [Count Distinct Ways to Form Target from Two Strings](hard/3981-count-distinct-ways-to-form-target-from-two-strings/solution.md) · [▶ animation](hard/3981-count-distinct-ways-to-form-target-from-two-strings/animation.html) | Hard | String, Dynamic Programming, Prefix Sum | 3D DP with suffix sums, minus single-string counts |
| 3982 | [Sum of Integers with Maximum Digit Range](easy/3982-sum-of-integers-with-maximum-digit-range/solution.md) | Easy | Array, Math | Digit extraction with a running maximum and sum |
| 3983 | [Subsequence After One Replacement](medium/3983-subsequence-after-one-replacement/solution.md) | Medium | Two Pointers, String | Greedy prefix and suffix matching, then try each replaced position |
| 3984 | [Divisible Game](medium/3984-divisible-game/solution.md) | Medium | Array, Math, Dynamic Programming, Enumeration, Number Theory | Per-divisor max range sum over multiples |
| 3985 | [Palindromic Subarray Sum](hard/3985-palindromic-subarray-sum/solution.md) · [▶ animation](hard/3985-palindromic-subarray-sum/animation.html) | Hard | Array, Binary Search, Hash Function, Prefix Sum | Manacher's algorithm with prefix sums |
| 3986 | [Number of Elapsed Seconds Between Two Times](easy/3986-number-of-elapsed-seconds-between-two-times/solution.md) | Easy | Math, String | Convert to seconds since midnight |
| 3987 | [Minimum Total Cost to Process All Elements](medium/3987-minimum-total-cost-to-process-all-elements/solution.md) | Medium | Array, Math, Simulation | Count operations from the total, then arithmetic series |
| 3988 | [Create Grid With Exactly K Paths I](medium/3988-create-grid-with-exactly-k-paths-i/solution.md) | Medium | Array, Math, Matrix, Combinatorics | Construction: two-row strip |
| 3989 | [Maximum Consistent Columns in a Grid](hard/3989-maximum-consistent-columns-in-a-grid/solution.md) · [▶ animation](hard/3989-maximum-consistent-columns-in-a-grid/animation.html) | Hard | Array, Dynamic Programming, Matrix | Longest-chain DP over columns |
| 3992 | [Rearrange String to Avoid Character Pair](easy/3992-rearrange-string-to-avoid-character-pair/solution.md) | Easy | Two Pointers, String, Sorting | Counting: y block, others, x block |
| 3993 | [Maximum Value of an Alternating Sequence](medium/3993-maximum-value-of-an-alternating-sequence/solution.md) | Medium | Math, Greedy | Greedy zigzag: +m then -1 |
| 3994 | [Minimum Adjacent Swaps to Partition Array](medium/3994-minimum-adjacent-swaps-to-partition-array/solution.md) | Medium | Array, Greedy | Count inversions of three labels |
| 3995 | [Minimum Cost to Convert String III](hard/3995-minimum-cost-to-convert-string-iii/solution.md) · [▶ animation](hard/3995-minimum-cost-to-convert-string-iii/animation.html) | Hard | Array, String, Dynamic Programming | Prefix DP over non-overlapping rule applications |
| 3996 | [Even Number of Knight Moves](easy/3996-even-number-of-knight-moves/solution.md) | Easy | Array, Math | Board colouring parity |
| 3997 | [Count Dominant Nodes in a Binary Tree](medium/3997-count-dominant-nodes-in-a-binary-tree/solution.md) | Medium | Tree, Depth-First Search, Binary Tree | Post-order DFS returning subtree maximum |
| 3998 | [Transform Binary String Using Subsequence Sort](medium/3998-transform-binary-string-using-subsequence-sort/solution.md) | Medium | Array, Two Pointers, String, Greedy | Prefix-count dominance with late wildcards |
| 3999 | [Minimum Number of String Groups Through Transformations](hard/3999-minimum-number-of-string-groups-through-transformations/solution.md) · [▶ animation](hard/3999-minimum-number-of-string-groups-through-transformations/animation.html) | Hard | Hash Table, Two Pointers, String | Canonical least rotation of even and odd parts |
| 4000 | [Largest Integer With Given Digit Sum](easy/4000-largest-integer-with-given-digit-sum/solution.md) | Easy | Math, Greedy | Greedy: nines first |
| 4001 | [Aggregate Two Time Series](medium/4001-aggregate-two-time-series/solution.md) | Medium | Array, Two Pointers | Two-pointer merge of sorted series |
| 4002 | [Count Valid Sequences](medium/4002-count-valid-sequences/solution.md) | Medium | Math, Combinatorics | Complement counting with stars and bars |
| 4003 | [Minimum Cost Path with Alternating Directions III](hard/4003-minimum-cost-path-with-alternating-directions-iii/solution.md) · [▶ animation](hard/4003-minimum-cost-path-with-alternating-directions-iii/animation.html) | Hard | Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path | Dijkstra on (cell, action parity) states |
| 4006 | [Count Valid Prefixes](easy/4006-count-valid-prefixes/solution.md) | Easy | String, Counting | Running balance of zeros minus ones |
| 4007 | [Widest Possible Fence](hard/4007-widest-possible-fence/solution.md) · [▶ animation](hard/4007-widest-possible-fence/animation.html) | Hard | Array, Hash Table, Counting, Enumeration | Enumerate value pairs, group by target sum |
| 4008 | [Minimum Initial Strength to Defeat All Monsters](medium/4008-minimum-initial-strength-to-defeat-all-monsters/solution.md) | Medium | Array, Binary Search, Greedy, Prefix Sum | Difference array plus backward requirement scan |
| 4009 | [Minimum Possible Maximum Waiting Time](hard/4009-minimum-possible-maximum-waiting-time/solution.md) · [▶ animation](hard/4009-minimum-possible-maximum-waiting-time/animation.html) | Hard | Array, Dynamic Programming, Memoization | Layered DP over fuel left and relative free times |
| 4010 | [Maximize Pair Strength Using GCD](easy/4010-maximize-pair-strength-using-gcd/solution.md) | Easy | Array, Math, Enumeration, Number Theory | Enumerate pairs, product of gcd cofactors |
| 4011 | [Count Subarrays With Even Odd Ratio I](medium/4011-count-subarrays-with-even-odd-ratio-i/solution.md) | Medium | Array, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Prefix Sum | Weighted prefix sums, count non-increasing pairs with a Fenwick tree |
| 4012 | [Count of Unfinished Tasks After Each Shift](medium/4012-count-of-unfinished-tasks-after-each-shift/solution.md) | Medium | Array, Binary Search, Prefix Sum | Prefix sums plus binary search on work done |
| 4013 | [Count Subarrays With Even Odd Ratio II](hard/4013-count-subarrays-with-even-odd-ratio-ii/solution.md) · [▶ animation](hard/4013-count-subarrays-with-even-odd-ratio-ii/animation.html) | Hard | Array, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Prefix Sum | Weighted prefix sums, count non-increasing pairs with a Fenwick tree |
| 4014 | [Minimum Total Price After Applying Discounts](medium/4014-minimum-total-price-after-applying-discounts/solution.md) | Medium | Array, Two Pointers, Greedy, Sorting | Sort both, pair largest with largest |
| 4015 | [Weighted Sum of a Tree](medium/4015-weighted-sum-of-a-tree/solution.md) | Medium | Array, Tree, Depth-First Search | BFS depths from a parent array, then one weighted sum |
| 4016 | [Maximum Area of Two Non-Overlapping Square Submatrices](medium/4016-maximum-area-of-two-non-overlapping-square-submatrices/solution.md) | Medium | Array, Binary Search, Dynamic Programming, Matrix | Square DP + bounding box of corners |
| 4017 | [Peaks in Array II](hard/4017-peaks-in-array-ii/solution.md) · [▶ animation](hard/4017-peaks-in-array-ii/animation.html) | Hard | Array, Divide and Conquer, Segment Tree | Segment tree with pair-count merge |
| 4020 | [Elevator Requests I](easy/4020-elevator-requests-i/solution.md) | Easy | Array, Simulation | Simulation |
| 4021 | [Minimum Operations to Make a Rotated Palindrome I](medium/4021-minimum-operations-to-make-a-rotated-palindrome-i/solution.md) | Medium | Math, String, Enumeration | Enumerate rotations |
| 4022 | [K-th Digit in Infinite String](medium/4022-k-th-digit-in-infinite-string/solution.md) | Medium | Math, Binary Search | Digit-length counting |
| 4023 | [Elevator Requests II](hard/4023-elevator-requests-ii/solution.md) · [▶ animation](hard/4023-elevator-requests-ii/animation.html) | Hard | Array, Dynamic Programming, Sorting | Interval DP on a line |
| 4024 | [Nearest Available Drone](easy/4024-nearest-available-drone/solution.md) | Easy | Array, Enumeration | Linear scan |
| 4025 | [Minimize the Maximum Waiting Time at Synchronized Traffic Lights](medium/4025-minimize-the-maximum-waiting-time-at-synchronized-traffic-lights/solution.md) | Medium | Array, Greedy | Greedy: longest green |
| 4026 | [Maximum Gap Between Stations](medium/4026-maximum-gap-between-stations/solution.md) | Medium | Two Pointers, String, Greedy | Greedy leftmost / rightmost matching |
| 4027 | [Elevator Requests III](hard/4027-elevator-requests-iii/solution.md) · [▶ animation](hard/4027-elevator-requests-iii/animation.html) | Hard | Array, Dynamic Programming, Bit Manipulation, Sorting, Bitmask | Bitmask DP over orders |
| 4030 | [Check ASCII Palindromic](easy/4030-check-ascii-palindromic/solution.md) | Easy | Two Pointers, String, Bit Manipulation | Two pointers + bit reversal |
| 4031 | [Find All Numbers Disappeared in an Array II](medium/4031-find-all-numbers-disappeared-in-an-array-ii/solution.md) | Medium | Array, Binary Search, Sorting | Presence array scan |
| 4032 | [Longest Subarray With at Most K Distinct Prime Factors](medium/4032-longest-subarray-with-at-most-k-distinct-prime-factors/solution.md) | Medium | Array, Hash Table, Math, Sliding Window, Number Theory | Sliding window + SPF sieve |
| 4033 | [Valid K-Unique Subarrays I](hard/4033-valid-k-unique-subarrays-i/solution.md) · [▶ animation](hard/4033-valid-k-unique-subarrays-i/animation.html) | Hard | Array, Hash Table, Bit Manipulation, Binary Indexed Tree, Segment Tree, Sliding Window, Hash Function, Prefix Sum | Offline BIT distinct count plus XOR-hash parity check |
| 4034 | [Minimum Bishop Moves to Reach Target](medium/4034-minimum-bishop-moves-to-reach-target/solution.md) | Medium | Array, Math | Square colour and diagonal case analysis |
| 4035 | [Maximum Valid Split Positions I](medium/4035-maximum-valid-split-positions-i/solution.md) | Medium | Array, Math, Enumeration, Number Theory | Try every removal with prefix and suffix gcd |
| 4036 | [Lexicographically Largest String After Pair Transformations](medium/4036-lexicographically-largest-string-after-pair-transformations/solution.md) | Medium | Array, String, Greedy, Bit Manipulation | Greedy binary decomposition capped at z |
| 4037 | [Maximum Valid Split Positions II](hard/4037-maximum-valid-split-positions-ii/solution.md) · [▶ animation](hard/4037-maximum-valid-split-positions-ii/animation.html) | Hard | Array, Math, Enumeration, Number Theory | Prefix/suffix gcd with binary search on a sparse table |
| 4038 | [Count Integers Appearing in a Single Block](easy/4038-count-integers-appearing-in-a-single-block/solution.md) | Easy | Array, Hash Table, Counting | First/last occurrence span versus count |
| 4039 | [Sum of Decoded Numbers](medium/4039-sum-of-decoded-numbers/solution.md) | Medium | Array, Math, Simulation | Digit split plus fast modular exponentiation |
| 4040 | [Minimum Operations to Form Subset Sum I](medium/4040-minimum-operations-to-form-subset-sum-i/solution.md) | Medium | Array, Dynamic Programming | Group knapsack over reachable values |
| 4041 | [Minimum Operations to Form Subset Sum II](hard/4041-minimum-operations-to-form-subset-sum-ii/solution.md) · [▶ animation](hard/4041-minimum-operations-to-form-subset-sum-ii/animation.html) | Hard | Array, Dynamic Programming | Group knapsack over halve-then-double values |
| 4043 | [Count Rotations With Exactly K Equal Adjacent Pairs](easy/4043-count-rotations-with-exactly-k-equal-adjacent-pairs/solution.md) | Easy | String, Sliding Window, Enumeration | Cyclic equal-pair count minus the cut pair |
| 4044 | [Count Good Cyclic Rotations](medium/4044-count-good-cyclic-rotations/solution.md) | Medium | Array, Sliding Window, Prefix Sum | Sliding window over the circular array |
| 4045 | [Count Robot Groups](medium/4045-count-robot-groups/solution.md) | Medium | Array, Stack, Monotonic Stack | Right-to-left monotonic stack with exact catch-up times |
| 4046 | [Minimum Cost Path With At Most K Turns](hard/4046-minimum-cost-path-with-at-most-k-turns/solution.md) · [▶ animation](hard/4046-minimum-cost-path-with-at-most-k-turns/animation.html) | Hard | Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path | Layered DP by turns with straight-line sweeps |
| 4048 | [Count Values With Equally Spaced Occurrences I](easy/4048-count-values-with-equally-spaced-occurrences-i/solution.md) | Easy | Array, Hash Table | Group indices by value |
| 4049 | [Count Values With Equally Spaced Occurrences II](medium/4049-count-values-with-equally-spaced-occurrences-ii/solution.md) | Medium | Array, Hash Table | Hash map of last index and gap |
| 4050 | [Minimum Days to Score Exactly N Points](medium/4050-minimum-days-to-score-exactly-n-points/solution.md) | Medium | Math, Dynamic Programming | Unbounded knapsack over triangular numbers |
| 4051 | [Count Subarrays with Distant Sums](hard/4051-count-subarrays-with-distant-sums/solution.md) · [▶ animation](hard/4051-count-subarrays-with-distant-sums/animation.html) | Hard | Array, Binary Search, Binary Indexed Tree, Segment Tree, Prefix Sum | Prefix sums with a Fenwick tree over ranks |
| 4052 | [Cyclically Shift Rows and Columns](easy/4052-cyclically-shift-rows-and-columns/solution.md) | Easy | Array, Matrix, Simulation | Index arithmetic modulo n |
| 4053 | [Minimum Operations to Make Every Element Palindromic](medium/4053-minimum-operations-to-make-every-element-palindromic/solution.md) | Medium | Array, Binary Search | Precomputed palindromes split by parity + binary search |
| 4054 | [Count Shadow Pairs I](medium/4054-count-shadow-pairs-i/solution.md) | Medium | Array, Stack, Monotonic Stack | Next smaller element with a monotonic stack |
| 4055 | [Count Shadow Pairs II](hard/4055-count-shadow-pairs-ii/solution.md) · [▶ animation](hard/4055-count-shadow-pairs-ii/animation.html) | Hard | Array, Binary Search, Divide and Conquer, Stack, Binary Indexed Tree, Segment Tree, Sorting, Monotonic Stack | Divide and conquer with a Fenwick tree (empty-rectangle pairs) |
| 4056 | [Number of Intersecting Interval Pairs I](easy/4056-number-of-intersecting-interval-pairs-i/solution.md) | Easy | Array, Binary Search, Sorting, Enumeration | Check every pair |
| 4057 | [Number of Intersecting Interval Pairs II](medium/4057-number-of-intersecting-interval-pairs-ii/solution.md) | Medium | Array, Binary Search, Sorting | Complement counting with sorted starts |
| 4058 | [Maximum Pulse Value After One Subarray Rotation](medium/4058-maximum-pulse-value-after-one-subarray-rotation/solution.md) | Medium | Array, Dynamic Programming, Prefix Sum | Delta formula with prefix sums and running maxima by parity |
| 4059 | [Lexicographically Largest Power Array](hard/4059-lexicographically-largest-power-array/solution.md) · [▶ animation](hard/4059-lexicographically-largest-power-array/animation.html) | Hard | Array, Greedy, Bit Manipulation | Greedy block refinement from the highest bit |
| 4061 | [Minimum Queen Moves to Reach Target](easy/4061-minimum-queen-moves-to-reach-target/solution.md) | Easy | Array, Math | Case analysis on row, column and diagonal |
| 4062 | [Transform Array Using Pair Operations](medium/4062-transform-array-using-pair-operations/solution.md) | Medium | Array, Brainteaser | Invariant: the total sum is preserved |
| 4063 | [Longest Subarray Divisible by K with At Most One Negation I](medium/4063-longest-subarray-divisible-by-k-with-at-most-one-negation-i/solution.md) | Medium | Array, Hash Table, Prefix Sum | Prefix sums with a set of doubled residues |
| 4064 | [Longest Subarray Divisible by K with At Most One Negation II](hard/4064-longest-subarray-divisible-by-k-with-at-most-one-negation-ii/solution.md) · [▶ animation](hard/4064-longest-subarray-divisible-by-k-with-at-most-one-negation-ii/animation.html) | Hard | Array, Hash Table, Binary Search, Prefix Sum | Prefix residues: first/last occurrence plus next-position search |
| 4065 | [Rearrange Array by Removing Distinct Values](easy/4065-rearrange-array-by-removing-distinct-values/solution.md) | Easy | Array, Hash Table, Sorting, Heap (Priority Queue), Simulation, Counting, Ordered Set | Counting, then round-by-round output |
| 4066 | [Maximum Equal Adjacent Pairs After at Most One Replacement](medium/4066-maximum-equal-adjacent-pairs-after-at-most-one-replacement/solution.md) | Medium | Array, Hash Table, Counting | Count adjacent unordered value pairs |
| 4067 | [Longest Subarray With Restricted Pair Sums](medium/4067-longest-subarray-with-restricted-pair-sums/solution.md) | Medium | Array, Hash Table, Sliding Window | Sliding window with an incremental count of bad value pairs |
| 4068 | [Maximize Meeting Earnings with Idle Gaps](hard/4068-maximize-meeting-earnings-with-idle-gaps/solution.md) · [▶ animation](hard/4068-maximize-meeting-earnings-with-idle-gaps/animation.html) | Hard | Array, Binary Search, Dynamic Programming, Sorting | DP over meetings sorted by end with prefix max and binary search |
| 4070 | [Minimum Rotations to Dial a Number I](easy/4070-minimum-rotations-to-dial-a-number-i/solution.md) | Easy |  | Circular distance simulation |
| 4071 | [Minimum Rotations to Dial a Number II](medium/4071-minimum-rotations-to-dial-a-number-ii/solution.md) | Medium |  | Suffix reversal changes only one boundary cost |
| 4072 | [Maximum Alternating Subarray Sum With One Deletion](medium/4072-maximum-alternating-subarray-sum-with-one-deletion/solution.md) | Medium |  | State DP: last sign and whether the deletion is used |
| 4073 | [Count Good Strings](hard/4073-count-good-strings/solution.md) · [▶ animation](hard/4073-count-good-strings/animation.html) | Hard |  | Odd-run compositions are Fibonacci; fast doubling |
| 4074 | [Maximum Product Pair With Target Sum](easy/4074-maximum-product-pair-with-target-sum/solution.md) | Easy |  | Hash map of value to first index |
| 4075 | [Longest Resilient Subarray I](medium/4075-longest-resilient-subarray-i/solution.md) | Medium |  | Equal residues within runs; length step k / gcd(r, k) |
| 4076 | [Longest Resilient Subarray II](medium/4076-longest-resilient-subarray-ii/solution.md) | Medium | Array, Math, Number Theory | Runs of equal residues mod k |
| 4077 | [Minimize Inversions in a Prefix Tree](hard/4077-minimize-inversions-in-a-prefix-tree/solution.md) · [▶ animation](hard/4077-minimize-inversions-in-a-prefix-tree/animation.html) | Hard | Array, String, Trie, Dynamic Programming, Bitmask, Sorting | Trie + bitmask DP over child orders |
| 4078 | [Three Fibonacci Sum](easy/4078-three-fibonacci-sum/solution.md) | Easy | Math | Sliding window over Fibonacci numbers |
| 4079 | [Prime Subset Selection I](medium/4079-prime-subset-selection-i/solution.md) | Medium | Math, Greedy, Number Theory | Sieve + take the smallest primes |
| 4080 | [Design Bus Seat Booking System](medium/4080-design-bus-seat-booking-system/solution.md) | Medium | Hash Table, String, Design | Per-seat cost bookkeeping |
| 4081 | [Prime Subset Selection II](hard/4081-prime-subset-selection-ii/solution.md) · [▶ animation](hard/4081-prime-subset-selection-ii/animation.html) | Hard | Math, Dynamic Programming, Number Theory | Suffix subset-sum DP + greedy rebuild |
| 4083 | [Minimum Deletions to Make Array Sharp](easy/4083-minimum-deletions-to-make-array-sharp/solution.md) | Easy | Array, Greedy, Bit Manipulation | Count equal neighbours |
| 4084 | [Last Visited Cell in a Directional Grid](medium/4084-last-visited-cell-in-a-directional-grid/solution.md) | Medium | Array, Matrix, Simulation | Simulation with a visited grid |
| 4085 | [Find Root of a Colored Tree](medium/4085-find-root-of-a-colored-tree/solution.md) | Medium | Tree, Graph | Orient every edge by the colour step |
| 4086 | [Minimum Interval Selection to Cover Target Intervals](hard/4086-minimum-interval-selection-to-cover-target-intervals/solution.md) · [▶ animation](hard/4086-minimum-interval-selection-to-cover-target-intervals/animation.html) | Hard | Array, Greedy, Sorting | Merge targets + greedy furthest reach |
| 4088 | [Difference Between Peaks and Valleys](easy/4088-difference-between-peaks-and-valleys/solution.md) | Easy | Array | Single pass |
| 4089 | [Count Subarrays With Loose Bounds](medium/4089-count-subarrays-with-loose-bounds/solution.md) | Medium | Array, Math | Count runs of in-range values |
| 4090 | [Count Magical Substring Pairs I](medium/4090-count-magical-substring-pairs-i/solution.md) | Medium | Hash Table, String, Counting | Distinct-count buckets per split point |
| 4091 | [Count Magical Substring Pairs II](hard/4091-count-magical-substring-pairs-ii/solution.md) · [▶ animation](hard/4091-count-magical-substring-pairs-ii/animation.html) | Hard |  | Per-split distinct-count histograms from last/next occurrences |
| 4092 | [Binary Digit Score](easy/4092-binary-digit-score/solution.md) | Easy |  | Popcount and a case split |
| 4093 | [Maximize Sum After At Most K Digit Rearrangements](medium/4093-maximize-sum-after-at-most-k-digit-rearrangements/solution.md) | Medium |  | Greedy: take the k largest rearrangement gains |
| 4094 | [Count Frequency Staircase Subarrays I](medium/4094-count-frequency-staircase-subarrays-i/solution.md) | Medium |  | Enumerate starts, track how many values match their rank |
| 4095 | [Count Frequency Staircase Subarrays II](hard/4095-count-frequency-staircase-subarrays-ii/solution.md) · [▶ animation](hard/4095-count-frequency-staircase-subarrays-ii/animation.html) | Hard |  | Triangular lengths with occurrence-index windows |
| 4097 | [Minimum Value of Merged Integers](easy/4097-minimum-value-of-merged-integers/solution.md) | Easy |  | Simulation with string concatenation |
| 4098 | [Minimize the Maximum Value of GCD-Connected Array](medium/4098-minimize-the-maximum-value-of-gcd-connected-array/solution.md) | Medium | Math, Greedy, Number Theory | Parity steps and the smallest prime factor |
| 4099 | [Minimum Operations to Sort With Locked Indices](medium/4099-minimum-operations-to-sort-with-locked-indices/solution.md) | Medium | Array, Divide and Conquer, Greedy, Binary Indexed Tree, Segment Tree, Sorting, Merge Sort | Forced unlocks plus inversion count (Fenwick tree) |
| 4100 | [Minimum Cost Path With Even XOR Parity](hard/4100-minimum-cost-path-with-even-xor-parity/solution.md) · [▶ animation](hard/4100-minimum-cost-path-with-even-xor-parity/animation.html) | Hard | Array, Dynamic Programming, Bit Manipulation, Tree, Depth-First Search | Tree DP on popcount parity of downward paths |
| 4102 | [Count Valid Substrings I](medium/4102-count-valid-substrings-i/solution.md) | Medium | String, Enumeration | Count by right end after the last forbidden occurrence |
| 4103 | [Remove Elements by Type and Color](medium/4103-remove-elements-by-type-and-color/solution.md) | Medium | Array, Stack | Stack of runs (confluent removal) |
| 4104 | [Count Valid Substrings II](medium/4104-count-valid-substrings-ii/solution.md) | Medium | Hash Table, String, Enumeration | Greedy latest a-b-c chain per right end |
| 4105 | [Repeated String Match II](hard/4105-repeated-string-match-ii/solution.md) · [▶ animation](hard/4105-repeated-string-match-ii/animation.html) | Hard | Math, String, String Matching, Number Theory | Offsets into the period, checked over one lcm |
| 4106 | [Find Mismatched Segments Between Two Strings](medium/4106-find-mismatched-segments-between-two-strings/solution.md) | Medium | String | Linear scan over maximal runs |
| 4107 | [Count Valid Suffix Sorts I](medium/4107-count-valid-suffix-sorts-i/solution.md) | Medium | Array, Hash Table, Counting | Common prefix plus sorted-suffix bound |
| 4108 | [Minimum Cost to Make Red Nodes Connected](medium/4108-minimum-cost-to-make-red-nodes-connected/solution.md) | Medium | String, Dynamic Programming, Tree, Depth-First Search | Tree DP over the topmost red node |
| 4109 | [Count Valid Suffix Sorts II](hard/4109-count-valid-suffix-sorts-ii/solution.md) · [▶ animation](hard/4109-count-valid-suffix-sorts-ii/animation.html) | Hard | Array, Hash Table, Sliding Window, Rolling Hash, String Matching, Counting, Hash Function | Z-function, sliding multiset and run starts |
| 4111 | [Count Consistent Subarrays I](easy/4111-count-consistent-subarrays-i/solution.md) | Easy |  | All subarrays with running AND and min |
| 4112 | [Maximize Score After Zeroing Subtrees](medium/4112-maximize-score-after-zeroing-subtrees/solution.md) | Medium |  | Tree DP: drop the weakest child |
| 4113 | [Game of Divisible Sums](medium/4113-game-of-divisible-sums/solution.md) | Medium |  | Minimax DP on the score difference |
| 4114 | [Count Consistent Subarrays II](hard/4114-count-consistent-subarrays-ii/solution.md) · [▶ animation](hard/4114-count-consistent-subarrays-ii/animation.html) | Hard |  | Distinct AND values per right end plus last occurrence |
| 4116 | [Assign Umbrella on Rainy Days](easy/4116-assign-umbrella-on-rainy-days/solution.md) | Easy |  | Day-by-day simulation with two counters |
| 4117 | [Minimum Range After Sum Operations](medium/4117-minimum-range-after-sum-operations/solution.md) | Medium |  | Invariant after the first move |
| 4118 | [Minimum Operations to Make Mountain Array I](medium/4118-minimum-operations-to-make-mountain-array-i/solution.md) | Medium |  | Value DP from both ends, meet at the peak |
| 4119 | [Minimum Set Bits in a Valid Integer](hard/4119-minimum-set-bits-in-a-valid-integer/solution.md) · [▶ animation](hard/4119-minimum-set-bits-in-a-valid-integer/animation.html) | Hard |  | Window ANDs plus subset-sum (SOS) over bit masks |
| 4120 | [Count Dominant Elements](easy/4120-count-dominant-elements/solution.md) | Easy |  | Single pass, compare without division |
| 4121 | [Minimum Cost to Make All Array Elements Equal](medium/4121-minimum-cost-to-make-all-array-elements-equal/solution.md) | Medium | Array, Greedy | Keep the longest usable run of equal values |
| 4122 | [Earliest Signal Activation Times](medium/4122-earliest-signal-activation-times/solution.md) | Medium | Graph, Heap (Priority Queue), Shortest Path | Dijkstra over arrival events, counting signals per node |
| 4123 | [Minimum Cost to Delete Array](hard/4123-minimum-cost-to-delete-array/solution.md) · [▶ animation](hard/4123-minimum-cost-to-delete-array/animation.html) | Hard | Array, Greedy | Nested deletions: pick an even number of interior endpoints |
| 4125 | [Find the Mirror Exception](easy/4125-find-the-mirror-exception/solution.md) | Easy | Array, Hash Table, Math | Hash set lookup of each reversed value |
| 4126 | [Count Valid K-Distance Strings](medium/4126-count-valid-k-distance-strings/solution.md) | Medium | Math, Combinatorics | Product rule: 26^k * 25^(n-k) with fast power |
| 4127 | [Maximum Billboard Revenue](medium/4127-maximum-billboard-revenue/solution.md) | Medium | Array, Binary Search, Dynamic Programming | Prefix and suffix DP, then try each digital city |
| 4128 | [Weighted Range Sum Queries](hard/4128-weighted-range-sum-queries/solution.md) · [▶ animation](hard/4128-weighted-range-sum-queries/animation.html) | Hard | Array, Binary Indexed Tree, Segment Tree | Two Fenwick trees: sum of a[i] and sum of i * a[i] |
| 4130 | [Time Needed to Receive Candy](medium/4130-time-needed-to-receive-candy/solution.md) | Medium | Math, Simulation | Simulate each bag with spill-over between the two queues |
| 4131 | [Decrypt the Message](medium/4131-decrypt-the-message/solution.md) | Medium | String | Split tokens, shift letters back by key mod 26 |
| 4132 | [Valid Prefix Sum Rearrangement](medium/4132-valid-prefix-sum-rearrangement/solution.md) | Medium | Array, Greedy, Sorting, Prefix Sum | Sort ascending, then fix the one prefix that hits k with a swap |
| 4133 | [Longest Mirror Subsequence](hard/4133-longest-mirror-subsequence/solution.md) · [▶ animation](hard/4133-longest-mirror-subsequence/animation.html) | Hard | Array, Dynamic Programming | Prefix and suffix (count, sum) reachability, then try every split |
| 4134 | [K-Step Array Simulation](easy/4134-k-step-array-simulation/solution.md) | Easy | Array, Simulation | Step-by-step simulation with a fresh copy per step |
| 4135 | [Minimum Steps to Target Cell](medium/4135-minimum-steps-to-target-cell/solution.md) | Medium | Array, Breadth-First Search, Bit Manipulation, Matrix | Multi-source BFS from every open boundary side |
| 4136 | [Minimum Operations to Make Array Palindromic](medium/4136-minimum-operations-to-make-array-palindromic/solution.md) | Medium | Array, Hash Table, Union Find | Union-find over mirrored value pairs |
| 4137 | [Sort Array Using Prefix Reversals II](hard/4137-sort-array-using-prefix-reversals-ii/solution.md) · [▶ animation](hard/4137-sort-array-using-prefix-reversals-ii/animation.html) | Hard | Array, Graph, Breadth-First Search, Shortest Path, Heap (Priority Queue) | Dijkstra over permutations |
| 4139 | [Longest Subsequence With Prime Differences I](easy/4139-longest-subsequence-with-prime-differences-i/solution.md) | Easy | Array, Math, Dynamic Programming, Number Theory | O(n^2) DP over index gaps |
| 4140 | [Count Pairs With Equal Digit Sum and Index Gap](medium/4140-count-pairs-with-equal-digit-sum-and-index-gap/solution.md) | Medium | Array, Hash Table, Math, Counting | Sliding counter of digit sums |
| 4141 | [Longest Subsequence With Prime Differences II](medium/4141-longest-subsequence-with-prime-differences-ii/solution.md) | Medium | Array, Math, Dynamic Programming, Number Theory | Sieve plus O(n^2) DP |
| 4142 | [Smallest Balanced Split Queries](hard/4142-smallest-balanced-split-queries/solution.md) · [▶ animation](hard/4142-smallest-balanced-split-queries/animation.html) | Hard | Hash Table, String, Prefix Sum | Monotone balance at first/last occurrences |
| 4144 | [Sum of Subarray Extremum Ratios I](easy/4144-sum-of-subarray-extremum-ratios-i/solution.md) | Easy | Array, Math, Enumeration | Enumerate subarrays with running max/min |
| 4145 | [Count Subarrays With Exactly Two Equal Endpoints](medium/4145-count-subarrays-with-exactly-two-equal-endpoints/solution.md) | Medium | Array, Hash Table, Counting | Count consecutive equal-value pairs |
| 4146 | [Maximum Score With Switching and Decay Penalties I](medium/4146-maximum-score-with-switching-and-decay-penalties-i/solution.md) | Medium | Array, Dynamic Programming | DP over state and run length |
| 4147 | [Sum of Subarray Extremum Ratios II](hard/4147-sum-of-subarray-extremum-ratios-ii/solution.md) · [▶ animation](hard/4147-sum-of-subarray-extremum-ratios-ii/animation.html) | Hard | Array, Math, Divide and Conquer, Prefix Sum | Divide and conquer with prefix sums |
| 4148 | [Total Character Score](easy/4148-total-character-score/solution.md) | Easy | Hash Table, String, Counting | Count letters, cap by limit |
| 4149 | [Sum of Subarray Extremum Ratios III](medium/4149-sum-of-subarray-extremum-ratios-iii/solution.md) | Medium | Array, Math, Counting | Count subarrays inside equal runs |
| 4150 | [Count Good Arrays](medium/4150-count-good-arrays/solution.md) | Medium | Array, Dynamic Programming | DP over the last value |
| 4151 | [Sum of Subarray Extremum Ratios IV](hard/4151-sum-of-subarray-extremum-ratios-iv/solution.md) · [▶ animation](hard/4151-sum-of-subarray-extremum-ratios-iv/animation.html) | Hard | Array, Math, Monotonic Stack, Union Find | Min contribution, harmonic thresholds, offline DSU |

## Skipped

| # | Title | Difficulty | Reason |
|---:|---|---|---|
| 156 | [Binary Tree Upside Down](https://leetcode.com/problems/binary-tree-upside-down/) | Medium | Premium only |
| 157 | [Read N Characters Given Read4](https://leetcode.com/problems/read-n-characters-given-read4/) | Easy | Premium only |
| 158 | [Read N Characters Given read4 II - Call Multiple Times](https://leetcode.com/problems/read-n-characters-given-read4-ii-call-multiple-times/) | Hard | Premium only |
| 159 | [Longest Substring with At Most Two Distinct Characters](https://leetcode.com/problems/longest-substring-with-at-most-two-distinct-characters/) | Medium | Premium only |
| 161 | [One Edit Distance](https://leetcode.com/problems/one-edit-distance/) | Medium | Premium only |
| 163 | [Missing Ranges](https://leetcode.com/problems/missing-ranges/) | Easy | Premium only |
| 170 | [Two Sum III - Data structure design](https://leetcode.com/problems/two-sum-iii-data-structure-design/) | Easy | Premium only |
| 175 | [Combine Two Tables](https://leetcode.com/problems/combine-two-tables/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 176 | [Second Highest Salary](https://leetcode.com/problems/second-highest-salary/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 177 | [Nth Highest Salary](https://leetcode.com/problems/nth-highest-salary/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 178 | [Rank Scores](https://leetcode.com/problems/rank-scores/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 180 | [Consecutive Numbers](https://leetcode.com/problems/consecutive-numbers/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 181 | [Employees Earning More Than Their Managers](https://leetcode.com/problems/employees-earning-more-than-their-managers/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 182 | [Duplicate Emails](https://leetcode.com/problems/duplicate-emails/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 183 | [Customers Who Never Order](https://leetcode.com/problems/customers-who-never-order/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 184 | [Department Highest Salary](https://leetcode.com/problems/department-highest-salary/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 185 | [Department Top Three Salaries](https://leetcode.com/problems/department-top-three-salaries/) | Hard | SQL only (no Python/JS/TS/C# version) |
| 186 | [Reverse Words in a String II](https://leetcode.com/problems/reverse-words-in-a-string-ii/) | Medium | Premium only |
| 192 | [Word Frequency](https://leetcode.com/problems/word-frequency/) | Medium | Shell only (no Python/JS/TS/C# version) |
| 193 | [Valid Phone Numbers](https://leetcode.com/problems/valid-phone-numbers/) | Easy | Shell only (no Python/JS/TS/C# version) |
| 194 | [Transpose File](https://leetcode.com/problems/transpose-file/) | Medium | Shell only (no Python/JS/TS/C# version) |
| 195 | [Tenth Line](https://leetcode.com/problems/tenth-line/) | Easy | Shell only (no Python/JS/TS/C# version) |
| 196 | [Delete Duplicate Emails](https://leetcode.com/problems/delete-duplicate-emails/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 197 | [Rising Temperature](https://leetcode.com/problems/rising-temperature/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 243 | [Shortest Word Distance](https://leetcode.com/problems/shortest-word-distance/) | Easy | Premium only |
| 244 | [Shortest Word Distance II](https://leetcode.com/problems/shortest-word-distance-ii/) | Medium | Premium only |
| 245 | [Shortest Word Distance III](https://leetcode.com/problems/shortest-word-distance-iii/) | Medium | Premium only |
| 246 | [Strobogrammatic Number](https://leetcode.com/problems/strobogrammatic-number/) | Easy | Premium only |
| 247 | [Strobogrammatic Number II](https://leetcode.com/problems/strobogrammatic-number-ii/) | Medium | Premium only |
| 248 | [Strobogrammatic Number III](https://leetcode.com/problems/strobogrammatic-number-iii/) | Hard | Premium only |
| 249 | [Group Shifted Strings](https://leetcode.com/problems/group-shifted-strings/) | Medium | Premium only |
| 250 | [Count Univalue Subtrees](https://leetcode.com/problems/count-univalue-subtrees/) | Medium | Premium only |
| 251 | [Flatten 2D Vector](https://leetcode.com/problems/flatten-2d-vector/) | Medium | Premium only |
| 252 | [Meeting Rooms](https://leetcode.com/problems/meeting-rooms/) | Easy | Premium only |
| 253 | [Meeting Rooms II](https://leetcode.com/problems/meeting-rooms-ii/) | Medium | Premium only |
| 254 | [Factor Combinations](https://leetcode.com/problems/factor-combinations/) | Medium | Premium only |
| 255 | [Verify Preorder Sequence in Binary Search Tree](https://leetcode.com/problems/verify-preorder-sequence-in-binary-search-tree/) | Medium | Premium only |
| 256 | [Paint House](https://leetcode.com/problems/paint-house/) | Medium | Premium only |
| 259 | [3Sum Smaller](https://leetcode.com/problems/3sum-smaller/) | Medium | Premium only |
| 261 | [Graph Valid Tree](https://leetcode.com/problems/graph-valid-tree/) | Medium | Premium only |
| 262 | [Trips and Users](https://leetcode.com/problems/trips-and-users/) | Hard | SQL only (no Python/JS/TS/C# version) |
| 265 | [Paint House II](https://leetcode.com/problems/paint-house-ii/) | Hard | Premium only |
| 266 | [Palindrome Permutation](https://leetcode.com/problems/palindrome-permutation/) | Easy | Premium only |
| 267 | [Palindrome Permutation II](https://leetcode.com/problems/palindrome-permutation-ii/) | Medium | Premium only |
| 269 | [Alien Dictionary](https://leetcode.com/problems/alien-dictionary/) | Hard | Premium only |
| 270 | [Closest Binary Search Tree Value](https://leetcode.com/problems/closest-binary-search-tree-value/) | Easy | Premium only |
| 271 | [Encode and Decode Strings](https://leetcode.com/problems/encode-and-decode-strings/) | Medium | Premium only |
| 272 | [Closest Binary Search Tree Value II](https://leetcode.com/problems/closest-binary-search-tree-value-ii/) | Hard | Premium only |
| 276 | [Paint Fence](https://leetcode.com/problems/paint-fence/) | Medium | Premium only |
| 277 | [Find the Celebrity](https://leetcode.com/problems/find-the-celebrity/) | Medium | Premium only |
| 280 | [Wiggle Sort](https://leetcode.com/problems/wiggle-sort/) | Medium | Premium only |
| 281 | [Zigzag Iterator](https://leetcode.com/problems/zigzag-iterator/) | Medium | Premium only |
| 285 | [Inorder Successor in BST](https://leetcode.com/problems/inorder-successor-in-bst/) | Medium | Premium only |
| 286 | [Walls and Gates](https://leetcode.com/problems/walls-and-gates/) | Medium | Premium only |
| 288 | [Unique Word Abbreviation](https://leetcode.com/problems/unique-word-abbreviation/) | Medium | Premium only |
| 291 | [Word Pattern II](https://leetcode.com/problems/word-pattern-ii/) | Medium | Premium only |
| 293 | [Flip Game](https://leetcode.com/problems/flip-game/) | Easy | Premium only |
| 294 | [Flip Game II](https://leetcode.com/problems/flip-game-ii/) | Medium | Premium only |
| 296 | [Best Meeting Point](https://leetcode.com/problems/best-meeting-point/) | Hard | Premium only |
| 298 | [Binary Tree Longest Consecutive Sequence](https://leetcode.com/problems/binary-tree-longest-consecutive-sequence/) | Medium | Premium only |
| 302 | [Smallest Rectangle Enclosing Black Pixels](https://leetcode.com/problems/smallest-rectangle-enclosing-black-pixels/) | Hard | Premium only |
| 305 | [Number of Islands II](https://leetcode.com/problems/number-of-islands-ii/) | Hard | Premium only |
| 308 | [Range Sum Query 2D - Mutable](https://leetcode.com/problems/range-sum-query-2d-mutable/) | Medium | Premium only |
| 311 | [Sparse Matrix Multiplication](https://leetcode.com/problems/sparse-matrix-multiplication/) | Medium | Premium only |
| 314 | [Binary Tree Vertical Order Traversal](https://leetcode.com/problems/binary-tree-vertical-order-traversal/) | Medium | Premium only |
| 317 | [Shortest Distance from All Buildings](https://leetcode.com/problems/shortest-distance-from-all-buildings/) | Hard | Premium only |
| 320 | [Generalized Abbreviation](https://leetcode.com/problems/generalized-abbreviation/) | Medium | Premium only |
| 323 | [Number of Connected Components in an Undirected Graph](https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/) | Medium | Premium only |
| 325 | [Maximum Size Subarray Sum Equals k](https://leetcode.com/problems/maximum-size-subarray-sum-equals-k/) | Medium | Premium only |
| 333 | [Largest BST Subtree](https://leetcode.com/problems/largest-bst-subtree/) | Medium | Premium only |
| 339 | [Nested List Weight Sum](https://leetcode.com/problems/nested-list-weight-sum/) | Medium | Premium only |
| 340 | [Longest Substring with At Most K Distinct Characters](https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/) | Medium | Premium only |
| 346 | [Moving Average from Data Stream](https://leetcode.com/problems/moving-average-from-data-stream/) | Easy | Premium only |
| 348 | [Design Tic-Tac-Toe](https://leetcode.com/problems/design-tic-tac-toe/) | Medium | Premium only |
| 351 | [Android Unlock Patterns](https://leetcode.com/problems/android-unlock-patterns/) | Medium | Premium only |
| 353 | [Design Snake Game](https://leetcode.com/problems/design-snake-game/) | Medium | Premium only |
| 356 | [Line Reflection](https://leetcode.com/problems/line-reflection/) | Medium | Premium only |
| 358 | [Rearrange String k Distance Apart](https://leetcode.com/problems/rearrange-string-k-distance-apart/) | Hard | Premium only |
| 359 | [Logger Rate Limiter](https://leetcode.com/problems/logger-rate-limiter/) | Easy | Premium only |
| 360 | [Sort Transformed Array](https://leetcode.com/problems/sort-transformed-array/) | Medium | Premium only |
| 361 | [Bomb Enemy](https://leetcode.com/problems/bomb-enemy/) | Medium | Premium only |
| 362 | [Design Hit Counter](https://leetcode.com/problems/design-hit-counter/) | Medium | Premium only |
| 364 | [Nested List Weight Sum II](https://leetcode.com/problems/nested-list-weight-sum-ii/) | Medium | Premium only |
| 366 | [Find Leaves of Binary Tree](https://leetcode.com/problems/find-leaves-of-binary-tree/) | Medium | Premium only |
| 369 | [Plus One Linked List](https://leetcode.com/problems/plus-one-linked-list/) | Medium | Premium only |
| 370 | [Range Addition](https://leetcode.com/problems/range-addition/) | Medium | Premium only |
| 379 | [Design Phone Directory](https://leetcode.com/problems/design-phone-directory/) | Medium | Premium only |
| 408 | [Valid Word Abbreviation](https://leetcode.com/problems/valid-word-abbreviation/) | Easy | Premium only |
| 411 | [Minimum Unique Word Abbreviation](https://leetcode.com/problems/minimum-unique-word-abbreviation/) | Hard | Premium only |
| 418 | [Sentence Screen Fitting](https://leetcode.com/problems/sentence-screen-fitting/) | Medium | Premium only |
| 422 | [Valid Word Square](https://leetcode.com/problems/valid-word-square/) | Easy | Premium only |
| 425 | [Word Squares](https://leetcode.com/problems/word-squares/) | Hard | Premium only |
| 426 | [Convert Binary Search Tree to Sorted Doubly Linked List](https://leetcode.com/problems/convert-binary-search-tree-to-sorted-doubly-linked-list/) | Medium | Premium only |
| 428 | [Serialize and Deserialize N-ary Tree](https://leetcode.com/problems/serialize-and-deserialize-n-ary-tree/) | Hard | Premium only |
| 431 | [Encode N-ary Tree to Binary Tree](https://leetcode.com/problems/encode-n-ary-tree-to-binary-tree/) | Hard | Premium only |
| 439 | [Ternary Expression Parser](https://leetcode.com/problems/ternary-expression-parser/) | Medium | Premium only |
| 444 | [Sequence Reconstruction](https://leetcode.com/problems/sequence-reconstruction/) | Medium | Premium only |
| 465 | [Optimal Account Balancing](https://leetcode.com/problems/optimal-account-balancing/) | Hard | Premium only |
| 469 | [Convex Polygon](https://leetcode.com/problems/convex-polygon/) | Medium | Premium only |
| 471 | [Encode String with Shortest Length](https://leetcode.com/problems/encode-string-with-shortest-length/) | Hard | Premium only |
| 484 | [Find Permutation](https://leetcode.com/problems/find-permutation/) | Medium | Premium only |
| 487 | [Max Consecutive Ones II](https://leetcode.com/problems/max-consecutive-ones-ii/) | Medium | Premium only |
| 489 | [Robot Room Cleaner](https://leetcode.com/problems/robot-room-cleaner/) | Hard | Premium only |
| 490 | [The Maze](https://leetcode.com/problems/the-maze/) | Medium | Premium only |
| 499 | [The Maze III](https://leetcode.com/problems/the-maze-iii/) | Hard | Premium only |
| 505 | [The Maze II](https://leetcode.com/problems/the-maze-ii/) | Medium | Premium only |
| 510 | [Inorder Successor in BST II](https://leetcode.com/problems/inorder-successor-in-bst-ii/) | Medium | Premium only |
| 511 | [Game Play Analysis I](https://leetcode.com/problems/game-play-analysis-i/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 512 | [Game Play Analysis II](https://leetcode.com/problems/game-play-analysis-ii/) | Easy | Premium only |
| 527 | [Word Abbreviation](https://leetcode.com/problems/word-abbreviation/) | Hard | Premium only |
| 531 | [Lonely Pixel I](https://leetcode.com/problems/lonely-pixel-i/) | Medium | Premium only |
| 533 | [Lonely Pixel II](https://leetcode.com/problems/lonely-pixel-ii/) | Medium | Premium only |
| 534 | [Game Play Analysis III](https://leetcode.com/problems/game-play-analysis-iii/) | Medium | Premium only |
| 536 | [Construct Binary Tree from String](https://leetcode.com/problems/construct-binary-tree-from-string/) | Medium | Premium only |
| 544 | [Output Contest Matches](https://leetcode.com/problems/output-contest-matches/) | Medium | Premium only |
| 545 | [Boundary of Binary Tree](https://leetcode.com/problems/boundary-of-binary-tree/) | Medium | Premium only |
| 548 | [Split Array with Equal Sum](https://leetcode.com/problems/split-array-with-equal-sum/) | Hard | Premium only |
| 549 | [Binary Tree Longest Consecutive Sequence II](https://leetcode.com/problems/binary-tree-longest-consecutive-sequence-ii/) | Medium | Premium only |
| 550 | [Game Play Analysis IV](https://leetcode.com/problems/game-play-analysis-iv/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 555 | [Split Concatenated Strings](https://leetcode.com/problems/split-concatenated-strings/) | Medium | Premium only |
| 562 | [Longest Line of Consecutive One in Matrix](https://leetcode.com/problems/longest-line-of-consecutive-one-in-matrix/) | Medium | Premium only |
| 568 | [Maximum Vacation Days](https://leetcode.com/problems/maximum-vacation-days/) | Hard | Premium only |
| 569 | [Median Employee Salary](https://leetcode.com/problems/median-employee-salary/) | Hard | Premium only |
| 570 | [Managers with at Least 5 Direct Reports](https://leetcode.com/problems/managers-with-at-least-5-direct-reports/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 571 | [Find Median Given Frequency of Numbers](https://leetcode.com/problems/find-median-given-frequency-of-numbers/) | Hard | Premium only |
| 573 | [Squirrel Simulation](https://leetcode.com/problems/squirrel-simulation/) | Medium | Premium only |
| 574 | [Winning Candidate](https://leetcode.com/problems/winning-candidate/) | Medium | Premium only |
| 577 | [Employee Bonus](https://leetcode.com/problems/employee-bonus/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 578 | [Get Highest Answer Rate Question](https://leetcode.com/problems/get-highest-answer-rate-question/) | Medium | Premium only |
| 579 | [Find Cumulative Salary of an Employee](https://leetcode.com/problems/find-cumulative-salary-of-an-employee/) | Hard | Premium only |
| 580 | [Count Student Number in Departments](https://leetcode.com/problems/count-student-number-in-departments/) | Medium | Premium only |
| 582 | [Kill Process](https://leetcode.com/problems/kill-process/) | Medium | Premium only |
| 584 | [Find Customer Referee](https://leetcode.com/problems/find-customer-referee/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 585 | [Investments in 2016](https://leetcode.com/problems/investments-in-2016/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 586 | [Customer Placing the Largest Number of Orders](https://leetcode.com/problems/customer-placing-the-largest-number-of-orders/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 588 | [Design In-Memory File System](https://leetcode.com/problems/design-in-memory-file-system/) | Hard | Premium only |
| 595 | [Big Countries](https://leetcode.com/problems/big-countries/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 596 | [Classes With at Least 5 Students](https://leetcode.com/problems/classes-with-at-least-5-students/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 597 | [Friend Requests I: Overall Acceptance Rate](https://leetcode.com/problems/friend-requests-i-overall-acceptance-rate/) | Easy | Premium only |
| 601 | [Human Traffic of Stadium](https://leetcode.com/problems/human-traffic-of-stadium/) | Hard | SQL only (no Python/JS/TS/C# version) |
| 602 | [Friend Requests II: Who Has the Most Friends](https://leetcode.com/problems/friend-requests-ii-who-has-the-most-friends/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 603 | [Consecutive Available Seats](https://leetcode.com/problems/consecutive-available-seats/) | Easy | Premium only |
| 604 | [Design Compressed String Iterator](https://leetcode.com/problems/design-compressed-string-iterator/) | Easy | Premium only |
| 607 | [Sales Person](https://leetcode.com/problems/sales-person/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 608 | [Tree Node](https://leetcode.com/problems/tree-node/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 610 | [Triangle Judgement](https://leetcode.com/problems/triangle-judgement/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 612 | [Shortest Distance in a Plane](https://leetcode.com/problems/shortest-distance-in-a-plane/) | Medium | Premium only |
| 613 | [Shortest Distance in a Line](https://leetcode.com/problems/shortest-distance-in-a-line/) | Easy | Premium only |
| 614 | [Second Degree Follower](https://leetcode.com/problems/second-degree-follower/) | Medium | Premium only |
| 615 | [Average Salary: Departments VS Company](https://leetcode.com/problems/average-salary-departments-vs-company/) | Hard | Premium only |
| 616 | [Add Bold Tag in String](https://leetcode.com/problems/add-bold-tag-in-string/) | Medium | Premium only |
| 618 | [Students Report By Geography](https://leetcode.com/problems/students-report-by-geography/) | Hard | Premium only |
| 619 | [Biggest Single Number](https://leetcode.com/problems/biggest-single-number/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 620 | [Not Boring Movies](https://leetcode.com/problems/not-boring-movies/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 625 | [Minimum Factorization](https://leetcode.com/problems/minimum-factorization/) | Medium | Premium only |
| 626 | [Exchange Seats](https://leetcode.com/problems/exchange-seats/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 627 | [Swap Sex of Employees](https://leetcode.com/problems/swap-sex-of-employees/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 631 | [Design Excel Sum Formula](https://leetcode.com/problems/design-excel-sum-formula/) | Hard | Premium only |
| 634 | [Find the Derangement of An Array](https://leetcode.com/problems/find-the-derangement-of-an-array/) | Medium | Premium only |
| 635 | [Design Log Storage System](https://leetcode.com/problems/design-log-storage-system/) | Medium | Premium only |
| 642 | [Design Search Autocomplete System](https://leetcode.com/problems/design-search-autocomplete-system/) | Hard | Premium only |
| 644 | [Maximum Average Subarray II](https://leetcode.com/problems/maximum-average-subarray-ii/) | Hard | Premium only |
| 651 | [4 Keys Keyboard](https://leetcode.com/problems/4-keys-keyboard/) | Medium | Premium only |
| 656 | [Coin Path](https://leetcode.com/problems/coin-path/) | Hard | Premium only |
| 660 | [Remove 9](https://leetcode.com/problems/remove-9/) | Hard | Premium only |
| 663 | [Equal Tree Partition](https://leetcode.com/problems/equal-tree-partition/) | Medium | Premium only |
| 666 | [Path Sum IV](https://leetcode.com/problems/path-sum-iv/) | Medium | Premium only |
| 681 | [Next Closest Time](https://leetcode.com/problems/next-closest-time/) | Medium | Premium only |
| 683 | [K Empty Slots](https://leetcode.com/problems/k-empty-slots/) | Hard | Premium only |
| 694 | [Number of Distinct Islands](https://leetcode.com/problems/number-of-distinct-islands/) | Medium | Premium only |
| 702 | [Search in a Sorted Array of Unknown Size](https://leetcode.com/problems/search-in-a-sorted-array-of-unknown-size/) | Medium | Premium only |
| 708 | [Insert into a Sorted Circular Linked List](https://leetcode.com/problems/insert-into-a-sorted-circular-linked-list/) | Medium | Premium only |
| 711 | [Number of Distinct Islands II](https://leetcode.com/problems/number-of-distinct-islands-ii/) | Hard | Premium only |
| 716 | [Max Stack](https://leetcode.com/problems/max-stack/) | Hard | Premium only |
| 723 | [Candy Crush](https://leetcode.com/problems/candy-crush/) | Medium | Premium only |
| 727 | [Minimum Window Subsequence](https://leetcode.com/problems/minimum-window-subsequence/) | Hard | Premium only |
| 734 | [Sentence Similarity](https://leetcode.com/problems/sentence-similarity/) | Easy | Premium only |
| 737 | [Sentence Similarity II](https://leetcode.com/problems/sentence-similarity-ii/) | Medium | Premium only |
| 742 | [Closest Leaf in a Binary Tree](https://leetcode.com/problems/closest-leaf-in-a-binary-tree/) | Medium | Premium only |
| 750 | [Number Of Corner Rectangles](https://leetcode.com/problems/number-of-corner-rectangles/) | Medium | Premium only |
| 751 | [IP to CIDR](https://leetcode.com/problems/ip-to-cidr/) | Medium | Premium only |
| 755 | [Pour Water](https://leetcode.com/problems/pour-water/) | Medium | Premium only |
| 758 | [Bold Words in String](https://leetcode.com/problems/bold-words-in-string/) | Medium | Premium only |
| 759 | [Employee Free Time](https://leetcode.com/problems/employee-free-time/) | Hard | Premium only |
| 760 | [Find Anagram Mappings](https://leetcode.com/problems/find-anagram-mappings/) | Easy | Premium only |
| 772 | [Basic Calculator III](https://leetcode.com/problems/basic-calculator-iii/) | Hard | Premium only |
| 774 | [Minimize Max Distance to Gas Station](https://leetcode.com/problems/minimize-max-distance-to-gas-station/) | Hard | Premium only |
| 776 | [Split BST](https://leetcode.com/problems/split-bst/) | Medium | Premium only |
| 800 | [Similar RGB Color](https://leetcode.com/problems/similar-rgb-color/) | Easy | Premium only |
| 1045 | [Customers Who Bought All Products](https://leetcode.com/problems/customers-who-bought-all-products/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 1050 | [Actors and Directors Who Cooperated At Least Three Times](https://leetcode.com/problems/actors-and-directors-who-cooperated-at-least-three-times/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1055 | [Shortest Way to Form String](https://leetcode.com/problems/shortest-way-to-form-string/) | Medium | Premium only |
| 1056 | [Confusing Number](https://leetcode.com/problems/confusing-number/) | Easy | Premium only |
| 1057 | [Campus Bikes](https://leetcode.com/problems/campus-bikes/) | Medium | Premium only |
| 1058 | [Minimize Rounding Error to Meet Target](https://leetcode.com/problems/minimize-rounding-error-to-meet-target/) | Medium | Premium only |
| 1059 | [All Paths from Source Lead to Destination](https://leetcode.com/problems/all-paths-from-source-lead-to-destination/) | Medium | Premium only |
| 1060 | [Missing Element in Sorted Array](https://leetcode.com/problems/missing-element-in-sorted-array/) | Medium | Premium only |
| 1062 | [Longest Repeating Substring](https://leetcode.com/problems/longest-repeating-substring/) | Medium | Premium only |
| 1063 | [Number of Valid Subarrays](https://leetcode.com/problems/number-of-valid-subarrays/) | Hard | Premium only |
| 1064 | [Fixed Point](https://leetcode.com/problems/fixed-point/) | Easy | Premium only |
| 1065 | [Index Pairs of a String](https://leetcode.com/problems/index-pairs-of-a-string/) | Easy | Premium only |
| 1066 | [Campus Bikes II](https://leetcode.com/problems/campus-bikes-ii/) | Medium | Premium only |
| 1067 | [Digit Count in Range](https://leetcode.com/problems/digit-count-in-range/) | Hard | Premium only |
| 1068 | [Product Sales Analysis I](https://leetcode.com/problems/product-sales-analysis-i/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1069 | [Product Sales Analysis II](https://leetcode.com/problems/product-sales-analysis-ii/) | Easy | Premium only |
| 1070 | [Product Sales Analysis III](https://leetcode.com/problems/product-sales-analysis-iii/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 1075 | [Project Employees I](https://leetcode.com/problems/project-employees-i/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1076 | [Project Employees II](https://leetcode.com/problems/project-employees-ii/) | Easy | Premium only |
| 1077 | [Project Employees III](https://leetcode.com/problems/project-employees-iii/) | Medium | Premium only |
| 1082 | [Sales Analysis I](https://leetcode.com/problems/sales-analysis-i/) | Easy | Premium only |
| 1083 | [Sales Analysis II](https://leetcode.com/problems/sales-analysis-ii/) | Easy | Premium only |
| 1084 | [Sales Analysis III](https://leetcode.com/problems/sales-analysis-iii/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1085 | [Sum of Digits in the Minimum Number](https://leetcode.com/problems/sum-of-digits-in-the-minimum-number/) | Easy | Premium only |
| 1086 | [High Five](https://leetcode.com/problems/high-five/) | Easy | Premium only |
| 1087 | [Brace Expansion](https://leetcode.com/problems/brace-expansion/) | Medium | Premium only |
| 1088 | [Confusing Number II](https://leetcode.com/problems/confusing-number-ii/) | Hard | Premium only |
| 1097 | [Game Play Analysis V](https://leetcode.com/problems/game-play-analysis-v/) | Hard | Premium only |
| 1098 | [Unpopular Books](https://leetcode.com/problems/unpopular-books/) | Medium | Premium only |
| 1099 | [Two Sum Less Than K](https://leetcode.com/problems/two-sum-less-than-k/) | Easy | Premium only |
| 1100 | [Find K-Length Substrings With No Repeated Characters](https://leetcode.com/problems/find-k-length-substrings-with-no-repeated-characters/) | Medium | Premium only |
| 1101 | [The Earliest Moment When Everyone Become Friends](https://leetcode.com/problems/the-earliest-moment-when-everyone-become-friends/) | Medium | Premium only |
| 1102 | [Path With Maximum Minimum Value](https://leetcode.com/problems/path-with-maximum-minimum-value/) | Medium | Premium only |
| 1107 | [New Users Daily Count](https://leetcode.com/problems/new-users-daily-count/) | Medium | Premium only |
| 1112 | [Highest Grade For Each Student](https://leetcode.com/problems/highest-grade-for-each-student/) | Medium | Premium only |
| 1113 | [Reported Posts](https://leetcode.com/problems/reported-posts/) | Easy | Premium only |
| 1114 | [Print in Order](https://leetcode.com/problems/print-in-order/) | Easy | Concurrency only (thread puzzle, no JS/TS version) |
| 1115 | [Print FooBar Alternately](https://leetcode.com/problems/print-foobar-alternately/) | Medium | Concurrency only (thread puzzle, no JS/TS version) |
| 1116 | [Print Zero Even Odd](https://leetcode.com/problems/print-zero-even-odd/) | Medium | Concurrency only (thread puzzle, no JS/TS version) |
| 1117 | [Building H2O](https://leetcode.com/problems/building-h2o/) | Medium | Concurrency only (thread puzzle, no JS/TS version) |
| 1118 | [Number of Days in a Month](https://leetcode.com/problems/number-of-days-in-a-month/) | Easy | Premium only |
| 1119 | [Remove Vowels from a String](https://leetcode.com/problems/remove-vowels-from-a-string/) | Easy | Premium only |
| 1120 | [Maximum Average Subtree](https://leetcode.com/problems/maximum-average-subtree/) | Medium | Premium only |
| 1121 | [Divide Array Into Increasing Sequences](https://leetcode.com/problems/divide-array-into-increasing-sequences/) | Hard | Premium only |
| 1126 | [Active Businesses](https://leetcode.com/problems/active-businesses/) | Medium | Premium only |
| 1127 | [User Purchase Platform](https://leetcode.com/problems/user-purchase-platform/) | Hard | Premium only |
| 1132 | [Reported Posts II](https://leetcode.com/problems/reported-posts-ii/) | Medium | Premium only |
| 1133 | [Largest Unique Number](https://leetcode.com/problems/largest-unique-number/) | Easy | Premium only |
| 1134 | [Armstrong Number](https://leetcode.com/problems/armstrong-number/) | Easy | Premium only |
| 1135 | [Connecting Cities With Minimum Cost](https://leetcode.com/problems/connecting-cities-with-minimum-cost/) | Medium | Premium only |
| 1136 | [Parallel Courses](https://leetcode.com/problems/parallel-courses/) | Medium | Premium only |
| 1141 | [User Activity for the Past 30 Days I](https://leetcode.com/problems/user-activity-for-the-past-30-days-i/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1142 | [User Activity for the Past 30 Days II](https://leetcode.com/problems/user-activity-for-the-past-30-days-ii/) | Easy | Premium only |
| 1148 | [Article Views I](https://leetcode.com/problems/article-views-i/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1149 | [Article Views II](https://leetcode.com/problems/article-views-ii/) | Medium | Premium only |
| 1150 | [Check If a Number Is Majority Element in a Sorted Array](https://leetcode.com/problems/check-if-a-number-is-majority-element-in-a-sorted-array/) | Easy | Premium only |
| 1151 | [Minimum Swaps to Group All 1's Together](https://leetcode.com/problems/minimum-swaps-to-group-all-1s-together/) | Medium | Premium only |
| 1152 | [Analyze User Website Visit Pattern](https://leetcode.com/problems/analyze-user-website-visit-pattern/) | Medium | Premium only |
| 1153 | [String Transforms Into Another String](https://leetcode.com/problems/string-transforms-into-another-string/) | Hard | Premium only |
| 1158 | [Market Analysis I](https://leetcode.com/problems/market-analysis-i/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 1159 | [Market Analysis II](https://leetcode.com/problems/market-analysis-ii/) | Hard | Premium only |
| 1164 | [Product Price at a Given Date](https://leetcode.com/problems/product-price-at-a-given-date/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 1165 | [Single-Row Keyboard](https://leetcode.com/problems/single-row-keyboard/) | Easy | Premium only |
| 1166 | [Design File System](https://leetcode.com/problems/design-file-system/) | Medium | Premium only |
| 1167 | [Minimum Cost to Connect Sticks](https://leetcode.com/problems/minimum-cost-to-connect-sticks/) | Medium | Premium only |
| 1168 | [Optimize Water Distribution in a Village](https://leetcode.com/problems/optimize-water-distribution-in-a-village/) | Hard | Premium only |
| 1173 | [Immediate Food Delivery I](https://leetcode.com/problems/immediate-food-delivery-i/) | Easy | Premium only |
| 1174 | [Immediate Food Delivery II](https://leetcode.com/problems/immediate-food-delivery-ii/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 1176 | [Diet Plan Performance](https://leetcode.com/problems/diet-plan-performance/) | Easy | Premium only |
| 1179 | [Reformat Department Table](https://leetcode.com/problems/reformat-department-table/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1180 | [Count Substrings with Only One Distinct Letter](https://leetcode.com/problems/count-substrings-with-only-one-distinct-letter/) | Easy | Premium only |
| 1181 | [Before and After Puzzle](https://leetcode.com/problems/before-and-after-puzzle/) | Medium | Premium only |
| 1182 | [Shortest Distance to Target Color](https://leetcode.com/problems/shortest-distance-to-target-color/) | Medium | Premium only |
| 1183 | [Maximum Number of Ones](https://leetcode.com/problems/maximum-number-of-ones/) | Hard | Premium only |
| 1188 | [Design Bounded Blocking Queue](https://leetcode.com/problems/design-bounded-blocking-queue/) | Medium | Premium only |
| 1193 | [Monthly Transactions I](https://leetcode.com/problems/monthly-transactions-i/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 1194 | [Tournament Winners](https://leetcode.com/problems/tournament-winners/) | Hard | Premium only |
| 1195 | [Fizz Buzz Multithreaded](https://leetcode.com/problems/fizz-buzz-multithreaded/) | Medium | Concurrency only (thread puzzle, no JS/TS version) |
| 1196 | [How Many Apples Can You Put into the Basket](https://leetcode.com/problems/how-many-apples-can-you-put-into-the-basket/) | Easy | Premium only |
| 1197 | [Minimum Knight Moves](https://leetcode.com/problems/minimum-knight-moves/) | Medium | Premium only |
| 1198 | [Find Smallest Common Element in All Rows](https://leetcode.com/problems/find-smallest-common-element-in-all-rows/) | Medium | Premium only |
| 1199 | [Minimum Time to Build Blocks](https://leetcode.com/problems/minimum-time-to-build-blocks/) | Hard | Premium only |
| 1204 | [Last Person to Fit in the Bus](https://leetcode.com/problems/last-person-to-fit-in-the-bus/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 1205 | [Monthly Transactions II](https://leetcode.com/problems/monthly-transactions-ii/) | Medium | Premium only |
| 1211 | [Queries Quality and Percentage](https://leetcode.com/problems/queries-quality-and-percentage/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1212 | [Team Scores in Football Tournament](https://leetcode.com/problems/team-scores-in-football-tournament/) | Medium | Premium only |
| 1213 | [Intersection of Three Sorted Arrays](https://leetcode.com/problems/intersection-of-three-sorted-arrays/) | Easy | Premium only |
| 1214 | [Two Sum BSTs](https://leetcode.com/problems/two-sum-bsts/) | Medium | Premium only |
| 1215 | [Stepping Numbers](https://leetcode.com/problems/stepping-numbers/) | Medium | Premium only |
| 1216 | [Valid Palindrome III](https://leetcode.com/problems/valid-palindrome-iii/) | Hard | Premium only |
| 1225 | [Report Contiguous Dates](https://leetcode.com/problems/report-contiguous-dates/) | Hard | Premium only |
| 1226 | [The Dining Philosophers](https://leetcode.com/problems/the-dining-philosophers/) | Medium | Concurrency only (thread puzzle, no JS/TS version) |
| 1228 | [Missing Number In Arithmetic Progression](https://leetcode.com/problems/missing-number-in-arithmetic-progression/) | Easy | Premium only |
| 1229 | [Meeting Scheduler](https://leetcode.com/problems/meeting-scheduler/) | Medium | Premium only |
| 1230 | [Toss Strange Coins](https://leetcode.com/problems/toss-strange-coins/) | Medium | Premium only |
| 1231 | [Divide Chocolate](https://leetcode.com/problems/divide-chocolate/) | Hard | Premium only |
| 1236 | [Web Crawler](https://leetcode.com/problems/web-crawler/) | Medium | Premium only |
| 1241 | [Number of Comments per Post](https://leetcode.com/problems/number-of-comments-per-post/) | Easy | Premium only |
| 1242 | [Web Crawler Multithreaded](https://leetcode.com/problems/web-crawler-multithreaded/) | Medium | Premium only |
| 1243 | [Array Transformation](https://leetcode.com/problems/array-transformation/) | Easy | Premium only |
| 1244 | [Design A Leaderboard](https://leetcode.com/problems/design-a-leaderboard/) | Medium | Premium only |
| 1245 | [Tree Diameter](https://leetcode.com/problems/tree-diameter/) | Medium | Premium only |
| 1246 | [Palindrome Removal](https://leetcode.com/problems/palindrome-removal/) | Hard | Premium only |
| 1251 | [Average Selling Price](https://leetcode.com/problems/average-selling-price/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1256 | [Encode Number](https://leetcode.com/problems/encode-number/) | Medium | Premium only |
| 1257 | [Smallest Common Region](https://leetcode.com/problems/smallest-common-region/) | Medium | Premium only |
| 1258 | [Synonymous Sentences](https://leetcode.com/problems/synonymous-sentences/) | Medium | Premium only |
| 1259 | [Handshakes That Don't Cross](https://leetcode.com/problems/handshakes-that-dont-cross/) | Hard | Premium only |
| 1264 | [Page Recommendations](https://leetcode.com/problems/page-recommendations/) | Medium | Premium only |
| 1265 | [Print Immutable Linked List in Reverse](https://leetcode.com/problems/print-immutable-linked-list-in-reverse/) | Medium | Premium only |
| 1270 | [All People Report to the Given Manager](https://leetcode.com/problems/all-people-report-to-the-given-manager/) | Medium | Premium only |
| 1271 | [Hexspeak](https://leetcode.com/problems/hexspeak/) | Easy | Premium only |
| 1272 | [Remove Interval](https://leetcode.com/problems/remove-interval/) | Medium | Premium only |
| 1273 | [Delete Tree Nodes](https://leetcode.com/problems/delete-tree-nodes/) | Medium | Premium only |
| 1274 | [Number of Ships in a Rectangle](https://leetcode.com/problems/number-of-ships-in-a-rectangle/) | Hard | Premium only |
| 1279 | [Traffic Light Controlled Intersection](https://leetcode.com/problems/traffic-light-controlled-intersection/) | Easy | Premium only |
| 1280 | [Students and Examinations](https://leetcode.com/problems/students-and-examinations/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1285 | [Find the Start and End Number of Continuous Ranges](https://leetcode.com/problems/find-the-start-and-end-number-of-continuous-ranges/) | Medium | Premium only |
| 1294 | [Weather Type in Each Country](https://leetcode.com/problems/weather-type-in-each-country/) | Easy | Premium only |
| 1303 | [Find the Team Size](https://leetcode.com/problems/find-the-team-size/) | Easy | Premium only |
| 1308 | [Running Total for Different Genders](https://leetcode.com/problems/running-total-for-different-genders/) | Medium | Premium only |
| 1321 | [Restaurant Growth](https://leetcode.com/problems/restaurant-growth/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 1322 | [Ads Performance](https://leetcode.com/problems/ads-performance/) | Easy | Premium only |
| 1327 | [List the Products Ordered in a Period](https://leetcode.com/problems/list-the-products-ordered-in-a-period/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1336 | [Number of Transactions per Visit](https://leetcode.com/problems/number-of-transactions-per-visit/) | Hard | Premium only |
| 1341 | [Movie Rating](https://leetcode.com/problems/movie-rating/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 1350 | [Students With Invalid Departments](https://leetcode.com/problems/students-with-invalid-departments/) | Easy | Premium only |
| 1355 | [Activity Participants](https://leetcode.com/problems/activity-participants/) | Medium | Premium only |
| 1364 | [Number of Trusted Contacts of a Customer](https://leetcode.com/problems/number-of-trusted-contacts-of-a-customer/) | Medium | Premium only |
| 1369 | [Get the Second Most Recent Activity](https://leetcode.com/problems/get-the-second-most-recent-activity/) | Hard | Premium only |
| 1378 | [Replace Employee ID With The Unique Identifier](https://leetcode.com/problems/replace-employee-id-with-the-unique-identifier/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1384 | [Total Sales Amount by Year](https://leetcode.com/problems/total-sales-amount-by-year/) | Hard | Premium only |
| 1393 | [Capital Gain/Loss](https://leetcode.com/problems/capital-gainloss/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 1398 | [Customers Who Bought Products A and B but Not C](https://leetcode.com/problems/customers-who-bought-products-a-and-b-but-not-c/) | Medium | Premium only |
| 1407 | [Top Travellers](https://leetcode.com/problems/top-travellers/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1412 | [Find the Quiet Students in All Exams](https://leetcode.com/problems/find-the-quiet-students-in-all-exams/) | Hard | Premium only |
| 1421 | [NPV Queries](https://leetcode.com/problems/npv-queries/) | Easy | Premium only |
| 1426 | [Counting Elements](https://leetcode.com/problems/counting-elements/) | Easy | Premium only |
| 1427 | [Perform String Shifts](https://leetcode.com/problems/perform-string-shifts/) | Easy | Premium only |
| 1428 | [Leftmost Column with at Least a One](https://leetcode.com/problems/leftmost-column-with-at-least-a-one/) | Medium | Premium only |
| 1429 | [First Unique Number](https://leetcode.com/problems/first-unique-number/) | Medium | Premium only |
| 1430 | [Check If a String Is a Valid Sequence from Root to Leaves Path in a Binary Tree](https://leetcode.com/problems/check-if-a-string-is-a-valid-sequence-from-root-to-leaves-path-in-a-binary-tree/) | Medium | Premium only |
| 1435 | [Create a Session Bar Chart](https://leetcode.com/problems/create-a-session-bar-chart/) | Easy | Premium only |
| 1440 | [Evaluate Boolean Expression](https://leetcode.com/problems/evaluate-boolean-expression/) | Medium | Premium only |
| 1445 | [Apples & Oranges](https://leetcode.com/problems/apples-oranges/) | Medium | Premium only |
| 1454 | [Active Users](https://leetcode.com/problems/active-users/) | Medium | Premium only |
| 1459 | [Rectangles Area](https://leetcode.com/problems/rectangles-area/) | Medium | Premium only |
| 1468 | [Calculate Salaries](https://leetcode.com/problems/calculate-salaries/) | Medium | Premium only |
| 1469 | [Find All The Lonely Nodes](https://leetcode.com/problems/find-all-the-lonely-nodes/) | Easy | Premium only |
| 1474 | [Delete N Nodes After M Nodes of a Linked List](https://leetcode.com/problems/delete-n-nodes-after-m-nodes-of-a-linked-list/) | Easy | Premium only |
| 1479 | [Sales by Day of the Week](https://leetcode.com/problems/sales-by-day-of-the-week/) | Hard | Premium only |
| 1484 | [Group Sold Products By The Date](https://leetcode.com/problems/group-sold-products-by-the-date/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1485 | [Clone Binary Tree With Random Pointer](https://leetcode.com/problems/clone-binary-tree-with-random-pointer/) | Medium | Premium only |
| 1490 | [Clone N-ary Tree](https://leetcode.com/problems/clone-n-ary-tree/) | Medium | Premium only |
| 1495 | [Friendly Movies Streamed Last Month](https://leetcode.com/problems/friendly-movies-streamed-last-month/) | Easy | Premium only |
| 1500 | [Design a File Sharing System](https://leetcode.com/problems/design-a-file-sharing-system/) | Medium | Premium only |
| 1501 | [Countries You Can Safely Invest In](https://leetcode.com/problems/countries-you-can-safely-invest-in/) | Medium | Premium only |
| 1506 | [Find Root of N-Ary Tree](https://leetcode.com/problems/find-root-of-n-ary-tree/) | Medium | Premium only |
| 1511 | [Customer Order Frequency](https://leetcode.com/problems/customer-order-frequency/) | Easy | Premium only |
| 1516 | [Move Sub-Tree of N-Ary Tree](https://leetcode.com/problems/move-sub-tree-of-n-ary-tree/) | Hard | Premium only |
| 1517 | [Find Users With Valid E-Mails](https://leetcode.com/problems/find-users-with-valid-e-mails/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1522 | [Diameter of N-Ary Tree](https://leetcode.com/problems/diameter-of-n-ary-tree/) | Medium | Premium only |
| 1527 | [Patients With a Condition](https://leetcode.com/problems/patients-with-a-condition/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1532 | [The Most Recent Three Orders](https://leetcode.com/problems/the-most-recent-three-orders/) | Medium | Premium only |
| 1533 | [Find the Index of the Large Integer](https://leetcode.com/problems/find-the-index-of-the-large-integer/) | Medium | Premium only |
| 1538 | [Guess the Majority in a Hidden Array](https://leetcode.com/problems/guess-the-majority-in-a-hidden-array/) | Medium | Premium only |
| 1543 | [Fix Product Name Format](https://leetcode.com/problems/fix-product-name-format/) | Easy | Premium only |
| 1548 | [The Most Similar Path in a Graph](https://leetcode.com/problems/the-most-similar-path-in-a-graph/) | Hard | Premium only |
| 1549 | [The Most Recent Orders for Each Product](https://leetcode.com/problems/the-most-recent-orders-for-each-product/) | Medium | Premium only |
| 1554 | [Strings Differ by One Character](https://leetcode.com/problems/strings-differ-by-one-character/) | Medium | Premium only |
| 1555 | [Bank Account Summary](https://leetcode.com/problems/bank-account-summary/) | Medium | Premium only |
| 1564 | [Put Boxes Into the Warehouse I](https://leetcode.com/problems/put-boxes-into-the-warehouse-i/) | Medium | Premium only |
| 1565 | [Unique Orders and Customers Per Month](https://leetcode.com/problems/unique-orders-and-customers-per-month/) | Easy | Premium only |
| 1570 | [Dot Product of Two Sparse Vectors](https://leetcode.com/problems/dot-product-of-two-sparse-vectors/) | Medium | Premium only |
| 1571 | [Warehouse Manager](https://leetcode.com/problems/warehouse-manager/) | Easy | Premium only |
| 1580 | [Put Boxes Into the Warehouse II](https://leetcode.com/problems/put-boxes-into-the-warehouse-ii/) | Medium | Premium only |
| 1581 | [Customer Who Visited but Did Not Make Any Transactions](https://leetcode.com/problems/customer-who-visited-but-did-not-make-any-transactions/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1586 | [Binary Search Tree Iterator II](https://leetcode.com/problems/binary-search-tree-iterator-ii/) | Medium | Premium only |
| 1587 | [Bank Account Summary II](https://leetcode.com/problems/bank-account-summary-ii/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1596 | [The Most Frequently Ordered Products for Each Customer](https://leetcode.com/problems/the-most-frequently-ordered-products-for-each-customer/) | Medium | Premium only |
| 1597 | [Build Binary Expression Tree From Infix Expression](https://leetcode.com/problems/build-binary-expression-tree-from-infix-expression/) | Hard | Premium only |
| 1602 | [Find Nearest Right Node in Binary Tree](https://leetcode.com/problems/find-nearest-right-node-in-binary-tree/) | Medium | Premium only |
| 1607 | [Sellers With No Sales](https://leetcode.com/problems/sellers-with-no-sales/) | Easy | Premium only |
| 1612 | [Check If Two Expression Trees are Equivalent](https://leetcode.com/problems/check-if-two-expression-trees-are-equivalent/) | Medium | Premium only |
| 1613 | [Find the Missing IDs](https://leetcode.com/problems/find-the-missing-ids/) | Medium | Premium only |
| 1618 | [Maximum Font to Fit a Sentence in a Screen](https://leetcode.com/problems/maximum-font-to-fit-a-sentence-in-a-screen/) | Medium | Premium only |
| 1623 | [All Valid Triplets That Can Represent a Country](https://leetcode.com/problems/all-valid-triplets-that-can-represent-a-country/) | Easy | Premium only |
| 1628 | [Design an Expression Tree With Evaluate Function](https://leetcode.com/problems/design-an-expression-tree-with-evaluate-function/) | Medium | Premium only |
| 1633 | [Percentage of Users Attended a Contest](https://leetcode.com/problems/percentage-of-users-attended-a-contest/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1634 | [Add Two Polynomials Represented as Linked Lists](https://leetcode.com/problems/add-two-polynomials-represented-as-linked-lists/) | Medium | Premium only |
| 1635 | [Hopper Company Queries I](https://leetcode.com/problems/hopper-company-queries-i/) | Hard | Premium only |
| 1644 | [Lowest Common Ancestor of a Binary Tree II](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-ii/) | Medium | Premium only |
| 1645 | [Hopper Company Queries II](https://leetcode.com/problems/hopper-company-queries-ii/) | Hard | Premium only |
| 1650 | [Lowest Common Ancestor of a Binary Tree III](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-iii/) | Medium | Premium only |
| 1651 | [Hopper Company Queries III](https://leetcode.com/problems/hopper-company-queries-iii/) | Hard | Premium only |
| 1660 | [Correct a Binary Tree](https://leetcode.com/problems/correct-a-binary-tree/) | Medium | Premium only |
| 1661 | [Average Time of Process per Machine](https://leetcode.com/problems/average-time-of-process-per-machine/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1666 | [Change the Root of a Binary Tree](https://leetcode.com/problems/change-the-root-of-a-binary-tree/) | Medium | Premium only |
| 1667 | [Fix Names in a Table](https://leetcode.com/problems/fix-names-in-a-table/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1676 | [Lowest Common Ancestor of a Binary Tree IV](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-iv/) | Medium | Premium only |
| 1677 | [Product's Worth Over Invoices](https://leetcode.com/problems/products-worth-over-invoices/) | Easy | Premium only |
| 1682 | [Longest Palindromic Subsequence II](https://leetcode.com/problems/longest-palindromic-subsequence-ii/) | Medium | Premium only |
| 1683 | [Invalid Tweets](https://leetcode.com/problems/invalid-tweets/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1692 | [Count Ways to Distribute Candies](https://leetcode.com/problems/count-ways-to-distribute-candies/) | Hard | Premium only |
| 1693 | [Daily Leads and Partners](https://leetcode.com/problems/daily-leads-and-partners/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1698 | [Number of Distinct Substrings in a String](https://leetcode.com/problems/number-of-distinct-substrings-in-a-string/) | Medium | Premium only |
| 1699 | [Number of Calls Between Two Persons](https://leetcode.com/problems/number-of-calls-between-two-persons/) | Medium | Premium only |
| 1708 | [Largest Subarray Length K](https://leetcode.com/problems/largest-subarray-length-k/) | Easy | Premium only |
| 1709 | [Biggest Window Between Visits](https://leetcode.com/problems/biggest-window-between-visits/) | Medium | Premium only |
| 1714 | [Sum Of Special Evenly-Spaced Elements In Array](https://leetcode.com/problems/sum-of-special-evenly-spaced-elements-in-array/) | Hard | Premium only |
| 1715 | [Count Apples and Oranges](https://leetcode.com/problems/count-apples-and-oranges/) | Medium | Premium only |
| 1724 | [Checking Existence of Edge Length Limited Paths II](https://leetcode.com/problems/checking-existence-of-edge-length-limited-paths-ii/) | Hard | Premium only |
| 1729 | [Find Followers Count](https://leetcode.com/problems/find-followers-count/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1730 | [Shortest Path to Get Food](https://leetcode.com/problems/shortest-path-to-get-food/) | Medium | Premium only |
| 1731 | [The Number of Employees Which Report to Each Employee](https://leetcode.com/problems/the-number-of-employees-which-report-to-each-employee/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1740 | [Find Distance in a Binary Tree](https://leetcode.com/problems/find-distance-in-a-binary-tree/) | Medium | Premium only |
| 1741 | [Find Total Time Spent by Each Employee](https://leetcode.com/problems/find-total-time-spent-by-each-employee/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1746 | [Maximum Subarray Sum After One Operation](https://leetcode.com/problems/maximum-subarray-sum-after-one-operation/) | Medium | Premium only |
| 1747 | [Leetflex Banned Accounts](https://leetcode.com/problems/leetflex-banned-accounts/) | Medium | Premium only |
| 1756 | [Design Most Recently Used Queue](https://leetcode.com/problems/design-most-recently-used-queue/) | Medium | Premium only |
| 1757 | [Recyclable and Low Fat Products](https://leetcode.com/problems/recyclable-and-low-fat-products/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1762 | [Buildings With an Ocean View](https://leetcode.com/problems/buildings-with-an-ocean-view/) | Medium | Premium only |
| 1767 | [Find the Subtasks That Did Not Execute](https://leetcode.com/problems/find-the-subtasks-that-did-not-execute/) | Hard | Premium only |
| 1772 | [Sort Features by Popularity](https://leetcode.com/problems/sort-features-by-popularity/) | Medium | Premium only |
| 1777 | [Product's Price for Each Store](https://leetcode.com/problems/products-price-for-each-store/) | Easy | Premium only |
| 1778 | [Shortest Path in a Hidden Grid](https://leetcode.com/problems/shortest-path-in-a-hidden-grid/) | Medium | Premium only |
| 1783 | [Grand Slam Titles](https://leetcode.com/problems/grand-slam-titles/) | Medium | Premium only |
| 1788 | [Maximize the Beauty of the Garden](https://leetcode.com/problems/maximize-the-beauty-of-the-garden/) | Hard | Premium only |
| 1789 | [Primary Department for Each Employee](https://leetcode.com/problems/primary-department-for-each-employee/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1794 | [Count Pairs of Equal Substrings With Minimum Difference](https://leetcode.com/problems/count-pairs-of-equal-substrings-with-minimum-difference/) | Medium | Premium only |
| 1795 | [Rearrange Products Table](https://leetcode.com/problems/rearrange-products-table/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1804 | [Implement Trie II (Prefix Tree)](https://leetcode.com/problems/implement-trie-ii-prefix-tree/) | Medium | Premium only |
| 1809 | [Ad-Free Sessions](https://leetcode.com/problems/ad-free-sessions/) | Easy | Premium only |
| 1810 | [Minimum Path Cost in a Hidden Grid](https://leetcode.com/problems/minimum-path-cost-in-a-hidden-grid/) | Medium | Premium only |
| 1811 | [Find Interview Candidates](https://leetcode.com/problems/find-interview-candidates/) | Medium | Premium only |
| 1820 | [Maximum Number of Accepted Invitations](https://leetcode.com/problems/maximum-number-of-accepted-invitations/) | Medium | Premium only |
| 1821 | [Find Customers With Positive Revenue this Year](https://leetcode.com/problems/find-customers-with-positive-revenue-this-year/) | Easy | Premium only |
| 1826 | [Faulty Sensor](https://leetcode.com/problems/faulty-sensor/) | Easy | Premium only |
| 1831 | [Maximum Transaction Each Day](https://leetcode.com/problems/maximum-transaction-each-day/) | Medium | Premium only |
| 1836 | [Remove Duplicates From an Unsorted Linked List](https://leetcode.com/problems/remove-duplicates-from-an-unsorted-linked-list/) | Medium | Premium only |
| 1841 | [League Statistics](https://leetcode.com/problems/league-statistics/) | Medium | Premium only |
| 1842 | [Next Palindrome Using Same Digits](https://leetcode.com/problems/next-palindrome-using-same-digits/) | Hard | Premium only |
| 1843 | [Suspicious Bank Accounts](https://leetcode.com/problems/suspicious-bank-accounts/) | Medium | Premium only |
| 1852 | [Distinct Numbers in Each Subarray](https://leetcode.com/problems/distinct-numbers-in-each-subarray/) | Medium | Premium only |
| 1853 | [Convert Date Format](https://leetcode.com/problems/convert-date-format/) | Easy | Premium only |
| 1858 | [Longest Word With All Prefixes](https://leetcode.com/problems/longest-word-with-all-prefixes/) | Medium | Premium only |
| 1867 | [Orders With Maximum Quantity Above Average](https://leetcode.com/problems/orders-with-maximum-quantity-above-average/) | Medium | Premium only |
| 1868 | [Product of Two Run-Length Encoded Arrays](https://leetcode.com/problems/product-of-two-run-length-encoded-arrays/) | Medium | Premium only |
| 1873 | [Calculate Special Bonus](https://leetcode.com/problems/calculate-special-bonus/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1874 | [Minimize Product Sum of Two Arrays](https://leetcode.com/problems/minimize-product-sum-of-two-arrays/) | Medium | Premium only |
| 1875 | [Group Employees of the Same Salary](https://leetcode.com/problems/group-employees-of-the-same-salary/) | Medium | Premium only |
| 1885 | [Count Pairs in Two Arrays](https://leetcode.com/problems/count-pairs-in-two-arrays/) | Medium | Premium only |
| 1890 | [The Latest Login in 2020](https://leetcode.com/problems/the-latest-login-in-2020/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1891 | [Cutting Ribbons](https://leetcode.com/problems/cutting-ribbons/) | Medium | Premium only |
| 1892 | [Page Recommendations II](https://leetcode.com/problems/page-recommendations-ii/) | Hard | Premium only |
| 1902 | [Depth of BST Given Insertion Order](https://leetcode.com/problems/depth-of-bst-given-insertion-order/) | Medium | Premium only |
| 1907 | [Count Salary Categories](https://leetcode.com/problems/count-salary-categories/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 1908 | [Game of Nim](https://leetcode.com/problems/game-of-nim/) | Medium | Premium only |
| 1917 | [Leetcodify Friends Recommendations](https://leetcode.com/problems/leetcodify-friends-recommendations/) | Hard | Premium only |
| 1918 | [Kth Smallest Subarray Sum](https://leetcode.com/problems/kth-smallest-subarray-sum/) | Medium | Premium only |
| 1919 | [Leetcodify Similar Friends](https://leetcode.com/problems/leetcodify-similar-friends/) | Hard | Premium only |
| 1924 | [Erect the Fence II](https://leetcode.com/problems/erect-the-fence-ii/) | Hard | Premium only |
| 1933 | [Check if String Is Decomposable Into Value-Equal Substrings](https://leetcode.com/problems/check-if-string-is-decomposable-into-value-equal-substrings/) | Easy | Premium only |
| 1934 | [Confirmation Rate](https://leetcode.com/problems/confirmation-rate/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 1939 | [Users That Actively Request Confirmation Messages](https://leetcode.com/problems/users-that-actively-request-confirmation-messages/) | Easy | Premium only |
| 1940 | [Longest Common Subsequence Between Sorted Arrays](https://leetcode.com/problems/longest-common-subsequence-between-sorted-arrays/) | Medium | Premium only |
| 1949 | [Strong Friendship](https://leetcode.com/problems/strong-friendship/) | Medium | Premium only |
| 1950 | [Maximum of Minimum Values in All Subarrays](https://leetcode.com/problems/maximum-of-minimum-values-in-all-subarrays/) | Medium | Premium only |
| 1951 | [All the Pairs With the Maximum Number of Common Followers](https://leetcode.com/problems/all-the-pairs-with-the-maximum-number-of-common-followers/) | Medium | Premium only |
| 1956 | [Minimum Time For K Virus Variants to Spread](https://leetcode.com/problems/minimum-time-for-k-virus-variants-to-spread/) | Hard | Premium only |
| 1965 | [Employees With Missing Information](https://leetcode.com/problems/employees-with-missing-information/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1966 | [Binary Searchable Numbers in an Unsorted Array](https://leetcode.com/problems/binary-searchable-numbers-in-an-unsorted-array/) | Medium | Premium only |
| 1972 | [First and Last Call On the Same Day](https://leetcode.com/problems/first-and-last-call-on-the-same-day/) | Hard | Premium only |
| 1973 | [Count Nodes Equal to Sum of Descendants](https://leetcode.com/problems/count-nodes-equal-to-sum-of-descendants/) | Medium | Premium only |
| 1978 | [Employees Whose Manager Left the Company](https://leetcode.com/problems/employees-whose-manager-left-the-company/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 1983 | [Widest Pair of Indices With Equal Range Sum](https://leetcode.com/problems/widest-pair-of-indices-with-equal-range-sum/) | Medium | Premium only |
| 1988 | [Find Cutoff Score for Each School](https://leetcode.com/problems/find-cutoff-score-for-each-school/) | Medium | Premium only |
| 1989 | [Maximum Number of People That Can Be Caught in Tag](https://leetcode.com/problems/maximum-number-of-people-that-can-be-caught-in-tag/) | Medium | Premium only |
| 1990 | [Count the Number of Experiments](https://leetcode.com/problems/count-the-number-of-experiments/) | Medium | Premium only |
| 1999 | [Smallest Greater Multiple Made of Two Digits](https://leetcode.com/problems/smallest-greater-multiple-made-of-two-digits/) | Medium | Premium only |
| 2004 | [The Number of Seniors and Juniors to Join the Company](https://leetcode.com/problems/the-number-of-seniors-and-juniors-to-join-the-company/) | Hard | Premium only |
| 2005 | [Subtree Removal Game with Fibonacci Tree](https://leetcode.com/problems/subtree-removal-game-with-fibonacci-tree/) | Hard | Premium only |
| 2010 | [The Number of Seniors and Juniors to Join the Company II](https://leetcode.com/problems/the-number-of-seniors-and-juniors-to-join-the-company-ii/) | Hard | Premium only |
| 2015 | [Average Height of Buildings in Each Segment](https://leetcode.com/problems/average-height-of-buildings-in-each-segment/) | Medium | Premium only |
| 2020 | [Number of Accounts That Did Not Stream](https://leetcode.com/problems/number-of-accounts-that-did-not-stream/) | Medium | Premium only |
| 2021 | [Brightest Position on Street](https://leetcode.com/problems/brightest-position-on-street/) | Medium | Premium only |
| 2026 | [Low-Quality Problems](https://leetcode.com/problems/low-quality-problems/) | Easy | Premium only |
| 2031 | [Count Subarrays With More Ones Than Zeros](https://leetcode.com/problems/count-subarrays-with-more-ones-than-zeros/) | Medium | Premium only |
| 2036 | [Maximum Alternating Subarray Sum](https://leetcode.com/problems/maximum-alternating-subarray-sum/) | Medium | Premium only |
| 2041 | [Accepted Candidates From the Interviews](https://leetcode.com/problems/accepted-candidates-from-the-interviews/) | Medium | Premium only |
| 2046 | [Sort Linked List Already Sorted Using Absolute Values](https://leetcode.com/problems/sort-linked-list-already-sorted-using-absolute-values/) | Medium | Premium only |
| 2051 | [The Category of Each Member in the Store](https://leetcode.com/problems/the-category-of-each-member-in-the-store/) | Medium | Premium only |
| 2052 | [Minimum Cost to Separate Sentence Into Rows](https://leetcode.com/problems/minimum-cost-to-separate-sentence-into-rows/) | Medium | Premium only |
| 2061 | [Number of Spaces Cleaning Robot Cleaned](https://leetcode.com/problems/number-of-spaces-cleaning-robot-cleaned/) | Medium | Premium only |
| 2066 | [Account Balance](https://leetcode.com/problems/account-balance/) | Medium | Premium only |
| 2067 | [Number of Equal Count Substrings](https://leetcode.com/problems/number-of-equal-count-substrings/) | Medium | Premium only |
| 2072 | [The Winner University](https://leetcode.com/problems/the-winner-university/) | Easy | Premium only |
| 2077 | [Paths in Maze That Lead to Same Room](https://leetcode.com/problems/paths-in-maze-that-lead-to-same-room/) | Medium | Premium only |
| 2082 | [The Number of Rich Customers](https://leetcode.com/problems/the-number-of-rich-customers/) | Easy | Premium only |
| 2083 | [Substrings That Begin and End With the Same Letter](https://leetcode.com/problems/substrings-that-begin-and-end-with-the-same-letter/) | Medium | Premium only |
| 2084 | [Drop Type 1 Orders for Customers With Type 0 Orders](https://leetcode.com/problems/drop-type-1-orders-for-customers-with-type-0-orders/) | Medium | Premium only |
| 2093 | [Minimum Cost to Reach City With Discounts](https://leetcode.com/problems/minimum-cost-to-reach-city-with-discounts/) | Medium | Premium only |
| 2098 | [Subsequence of Size K With the Largest Even Sum](https://leetcode.com/problems/subsequence-of-size-k-with-the-largest-even-sum/) | Medium | Premium only |
| 2107 | [Number of Unique Flavors After Sharing K Candies](https://leetcode.com/problems/number-of-unique-flavors-after-sharing-k-candies/) | Medium | Premium only |
| 2112 | [The Airport With the Most Traffic](https://leetcode.com/problems/the-airport-with-the-most-traffic/) | Medium | Premium only |
| 2113 | [Elements in Array After Removing and Replacing Elements](https://leetcode.com/problems/elements-in-array-after-removing-and-replacing-elements/) | Medium | Premium only |
| 2118 | [Build the Equation](https://leetcode.com/problems/build-the-equation/) | Hard | Premium only |
| 2123 | [Minimum Operations to Remove Adjacent Ones in Matrix](https://leetcode.com/problems/minimum-operations-to-remove-adjacent-ones-in-matrix/) | Hard | Premium only |
| 2128 | [Remove All Ones With Row and Column Flips](https://leetcode.com/problems/remove-all-ones-with-row-and-column-flips/) | Medium | Premium only |
| 2137 | [Pour Water Between Buckets to Make Water Levels Equal](https://leetcode.com/problems/pour-water-between-buckets-to-make-water-levels-equal/) | Medium | Premium only |
| 2142 | [The Number of Passengers in Each Bus I](https://leetcode.com/problems/the-number-of-passengers-in-each-bus-i/) | Medium | Premium only |
| 2143 | [Choose Numbers From Two Arrays in Range](https://leetcode.com/problems/choose-numbers-from-two-arrays-in-range/) | Hard | Premium only |
| 2152 | [Minimum Number of Lines to Cover Points](https://leetcode.com/problems/minimum-number-of-lines-to-cover-points/) | Medium | Premium only |
| 2153 | [The Number of Passengers in Each Bus II](https://leetcode.com/problems/the-number-of-passengers-in-each-bus-ii/) | Hard | Premium only |
| 2158 | [Amount of New Area Painted Each Day](https://leetcode.com/problems/amount-of-new-area-painted-each-day/) | Hard | Premium only |
| 2159 | [Order Two Columns Independently](https://leetcode.com/problems/order-two-columns-independently/) | Medium | Premium only |
| 2168 | [Unique Substrings With Equal Digit Frequency](https://leetcode.com/problems/unique-substrings-with-equal-digit-frequency/) | Medium | Premium only |
| 2173 | [Longest Winning Streak](https://leetcode.com/problems/longest-winning-streak/) | Hard | Premium only |
| 2174 | [Remove All Ones With Row and Column Flips II](https://leetcode.com/problems/remove-all-ones-with-row-and-column-flips-ii/) | Medium | Premium only |
| 2175 | [The Change in Global Rankings](https://leetcode.com/problems/the-change-in-global-rankings/) | Medium | Premium only |
| 2184 | [Number of Ways to Build Sturdy Brick Wall](https://leetcode.com/problems/number-of-ways-to-build-sturdy-brick-wall/) | Medium | Premium only |
| 2189 | [Number of Ways to Build House of Cards](https://leetcode.com/problems/number-of-ways-to-build-house-of-cards/) | Medium | Premium only |
| 2198 | [Number of Single Divisor Triplets](https://leetcode.com/problems/number-of-single-divisor-triplets/) | Medium | Premium only |
| 2199 | [Finding the Topic of Each Post](https://leetcode.com/problems/finding-the-topic-of-each-post/) | Hard | Premium only |
| 2204 | [Distance to a Cycle in Undirected Graph](https://leetcode.com/problems/distance-to-a-cycle-in-undirected-graph/) | Hard | Premium only |
| 2205 | [The Number of Users That Are Eligible for Discount](https://leetcode.com/problems/the-number-of-users-that-are-eligible-for-discount/) | Easy | Premium only |
| 2214 | [Minimum Health to Beat Game](https://leetcode.com/problems/minimum-health-to-beat-game/) | Medium | Premium only |
| 2219 | [Maximum Sum Score of Array](https://leetcode.com/problems/maximum-sum-score-of-array/) | Medium | Premium only |
| 2228 | [Users With Two Purchases Within Seven Days](https://leetcode.com/problems/users-with-two-purchases-within-seven-days/) | Medium | Premium only |
| 2229 | [Check if an Array Is Consecutive](https://leetcode.com/problems/check-if-an-array-is-consecutive/) | Easy | Premium only |
| 2230 | [The Users That Are Eligible for Discount](https://leetcode.com/problems/the-users-that-are-eligible-for-discount/) | Easy | Premium only |
| 2237 | [Count Positions on Street With Required Brightness](https://leetcode.com/problems/count-positions-on-street-with-required-brightness/) | Medium | Premium only |
| 2238 | [Number of Times a Driver Was a Passenger](https://leetcode.com/problems/number-of-times-a-driver-was-a-passenger/) | Medium | Premium only |
| 2247 | [Maximum Cost of Trip With K Highways](https://leetcode.com/problems/maximum-cost-of-trip-with-k-highways/) | Hard | Premium only |
| 2252 | [Dynamic Pivoting of a Table](https://leetcode.com/problems/dynamic-pivoting-of-a-table/) | Hard | Premium only |
| 2253 | [Dynamic Unpivoting of a Table](https://leetcode.com/problems/dynamic-unpivoting-of-a-table/) | Hard | Premium only |
| 2254 | [Design Video Sharing Platform](https://leetcode.com/problems/design-video-sharing-platform/) | Hard | Premium only |
| 2263 | [Make Array Non-decreasing or Non-increasing](https://leetcode.com/problems/make-array-non-decreasing-or-non-increasing/) | Hard | Premium only |
| 2268 | [Minimum Number of Keypresses](https://leetcode.com/problems/minimum-number-of-keypresses/) | Medium | Premium only |
| 2277 | [Closest Node to Path in Tree](https://leetcode.com/problems/closest-node-to-path-in-tree/) | Hard | Premium only |
| 2282 | [Number of People That Can Be Seen in a Grid](https://leetcode.com/problems/number-of-people-that-can-be-seen-in-a-grid/) | Medium | Premium only |
| 2291 | [Maximum Profit From Trading Stocks](https://leetcode.com/problems/maximum-profit-from-trading-stocks/) | Medium | Premium only |
| 2292 | [Products With Three or More Orders in Two Consecutive Years](https://leetcode.com/problems/products-with-three-or-more-orders-in-two-consecutive-years/) | Medium | Premium only |
| 2297 | [Jump Game VIII](https://leetcode.com/problems/jump-game-viii/) | Medium | Premium only |
| 2298 | [Tasks Count in the Weekend](https://leetcode.com/problems/tasks-count-in-the-weekend/) | Medium | Premium only |
| 2307 | [Check for Contradictions in Equations](https://leetcode.com/problems/check-for-contradictions-in-equations/) | Hard | Premium only |
| 2308 | [Arrange Table by Gender](https://leetcode.com/problems/arrange-table-by-gender/) | Medium | Premium only |
| 2313 | [Minimum Flips in Binary Tree to Get Result](https://leetcode.com/problems/minimum-flips-in-binary-tree-to-get-result/) | Hard | Premium only |
| 2314 | [The First Day of the Maximum Recorded Degree in Each City](https://leetcode.com/problems/the-first-day-of-the-maximum-recorded-degree-in-each-city/) | Medium | Premium only |
| 2323 | [Find Minimum Time to Finish All Jobs II](https://leetcode.com/problems/find-minimum-time-to-finish-all-jobs-ii/) | Medium | Premium only |
| 2324 | [Product Sales Analysis IV](https://leetcode.com/problems/product-sales-analysis-iv/) | Medium | Premium only |
| 2329 | [Product Sales Analysis V](https://leetcode.com/problems/product-sales-analysis-v/) | Easy | Premium only |
| 2330 | [Valid Palindrome IV](https://leetcode.com/problems/valid-palindrome-iv/) | Medium | Premium only |
| 2339 | [All the Matches of the League](https://leetcode.com/problems/all-the-matches-of-the-league/) | Easy | Premium only |
| 2340 | [Minimum Adjacent Swaps to Make a Valid Array](https://leetcode.com/problems/minimum-adjacent-swaps-to-make-a-valid-array/) | Medium | Premium only |
| 2345 | [Finding the Number of Visible Mountains](https://leetcode.com/problems/finding-the-number-of-visible-mountains/) | Medium | Premium only |
| 2346 | [Compute the Rank as a Percentage](https://leetcode.com/problems/compute-the-rank-as-a-percentage/) | Medium | Premium only |
| 2355 | [Maximum Number of Books You Can Take](https://leetcode.com/problems/maximum-number-of-books-you-can-take/) | Hard | Premium only |
| 2356 | [Number of Unique Subjects Taught by Each Teacher](https://leetcode.com/problems/number-of-unique-subjects-taught-by-each-teacher/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 2361 | [Minimum Costs Using the Train Line](https://leetcode.com/problems/minimum-costs-using-the-train-line/) | Hard | Premium only |
| 2362 | [Generate the Invoice](https://leetcode.com/problems/generate-the-invoice/) | Hard | Premium only |
| 2371 | [Minimize Maximum Value in a Grid](https://leetcode.com/problems/minimize-maximum-value-in-a-grid/) | Hard | Premium only |
| 2372 | [Calculate the Influence of Each Salesperson](https://leetcode.com/problems/calculate-the-influence-of-each-salesperson/) | Medium | Premium only |
| 2377 | [Sort the Olympic Table](https://leetcode.com/problems/sort-the-olympic-table/) | Easy | Premium only |
| 2378 | [Choose Edges to Maximize Score in a Tree](https://leetcode.com/problems/choose-edges-to-maximize-score-in-a-tree/) | Medium | Premium only |
| 2387 | [Median of a Row Wise Sorted Matrix](https://leetcode.com/problems/median-of-a-row-wise-sorted-matrix/) | Medium | Premium only |
| 2388 | [Change Null Values in a Table to the Previous Value](https://leetcode.com/problems/change-null-values-in-a-table-to-the-previous-value/) | Medium | Premium only |
| 2393 | [Count Strictly Increasing Subarrays](https://leetcode.com/problems/count-strictly-increasing-subarrays/) | Medium | Premium only |
| 2394 | [Employees With Deductions](https://leetcode.com/problems/employees-with-deductions/) | Medium | Premium only |
| 2403 | [Minimum Time to Kill All Monsters](https://leetcode.com/problems/minimum-time-to-kill-all-monsters/) | Hard | Premium only |
| 2417 | [Closest Fair Integer](https://leetcode.com/problems/closest-fair-integer/) | Medium | Premium only |
| 2422 | [Merge Operations to Turn Array Into a Palindrome](https://leetcode.com/problems/merge-operations-to-turn-array-into-a-palindrome/) | Medium | Premium only |
| 2431 | [Maximize Total Tastiness of Purchased Fruits](https://leetcode.com/problems/maximize-total-tastiness-of-purchased-fruits/) | Medium | Premium only |
| 2436 | [Minimum Split Into Subarrays With GCD Greater Than One](https://leetcode.com/problems/minimum-split-into-subarrays-with-gcd-greater-than-one/) | Medium | Premium only |
| 2445 | [Number of Nodes With Value One](https://leetcode.com/problems/number-of-nodes-with-value-one/) | Medium | Premium only |
| 2450 | [Number of Distinct Binary Strings After Applying Operations](https://leetcode.com/problems/number-of-distinct-binary-strings-after-applying-operations/) | Medium | Premium only |
| 2459 | [Sort Array by Moving Items to Empty Space](https://leetcode.com/problems/sort-array-by-moving-items-to-empty-space/) | Hard | Premium only |
| 2464 | [Minimum Subarrays in a Valid Split](https://leetcode.com/problems/minimum-subarrays-in-a-valid-split/) | Medium | Premium only |
| 2473 | [Minimum Cost to Buy Apples](https://leetcode.com/problems/minimum-cost-to-buy-apples/) | Medium | Premium only |
| 2474 | [Customers With Strictly Increasing Purchases](https://leetcode.com/problems/customers-with-strictly-increasing-purchases/) | Hard | Premium only |
| 2479 | [Maximum XOR of Two Non-Overlapping Subtrees](https://leetcode.com/problems/maximum-xor-of-two-non-overlapping-subtrees/) | Hard | Premium only |
| 2480 | [Form a Chemical Bond](https://leetcode.com/problems/form-a-chemical-bond/) | Easy | Premium only |
| 2489 | [Number of Substrings With Fixed Ratio](https://leetcode.com/problems/number-of-substrings-with-fixed-ratio/) | Medium | Premium only |
| 2494 | [Merge Overlapping Events in the Same Hall](https://leetcode.com/problems/merge-overlapping-events-in-the-same-hall/) | Hard | Premium only |
| 2495 | [Number of Subarrays Having Even Product](https://leetcode.com/problems/number-of-subarrays-having-even-product/) | Medium | Premium only |
| 2504 | [Concatenate the Name and the Profession](https://leetcode.com/problems/concatenate-the-name-and-the-profession/) | Easy | Premium only |
| 2505 | [Bitwise OR of All Subsequence Sums](https://leetcode.com/problems/bitwise-or-of-all-subsequence-sums/) | Medium | Premium only |
| 2510 | [Check if There is a Path With Equal Number of 0's And 1's](https://leetcode.com/problems/check-if-there-is-a-path-with-equal-number-of-0s-and-1s/) | Medium | Premium only |
| 2519 | [Count the Number of K-Big Indices](https://leetcode.com/problems/count-the-number-of-k-big-indices/) | Hard | Premium only |
| 2524 | [Maximum Frequency Score of a Subarray](https://leetcode.com/problems/maximum-frequency-score-of-a-subarray/) | Hard | Premium only |
| 2533 | [Number of Good Binary Strings](https://leetcode.com/problems/number-of-good-binary-strings/) | Medium | Premium only |
| 2534 | [Time Taken to Cross the Door](https://leetcode.com/problems/time-taken-to-cross-the-door/) | Hard | Premium only |
| 2539 | [Count the Number of Good Subsequences](https://leetcode.com/problems/count-the-number-of-good-subsequences/) | Medium | Premium only |
| 2548 | [Maximum Price to Fill a Bag](https://leetcode.com/problems/maximum-price-to-fill-a-bag/) | Medium | Premium only |
| 2557 | [Maximum Number of Integers to Choose From a Range II](https://leetcode.com/problems/maximum-number-of-integers-to-choose-from-a-range-ii/) | Medium | Premium only |
| 2590 | [Design a Todo List](https://leetcode.com/problems/design-a-todo-list/) | Medium | Premium only |
| 2599 | [Make the Prefix Sum Non-negative](https://leetcode.com/problems/make-the-prefix-sum-non-negative/) | Medium | Premium only |
| 2604 | [Minimum Time to Eat All Grains](https://leetcode.com/problems/minimum-time-to-eat-all-grains/) | Hard | Premium only |
| 2613 | [Beautiful Pairs](https://leetcode.com/problems/beautiful-pairs/) | Hard | Premium only |
| 2618 | [Check if Object Instance of Class](https://leetcode.com/problems/check-if-object-instance-of-class/) | Medium | JavaScript only (JS language exercise, no Python/C# version) |
| 2619 | [Array Prototype Last](https://leetcode.com/problems/array-prototype-last/) | Easy | JavaScript only (JS language exercise, no Python/C# version) |
| 2620 | [Counter](https://leetcode.com/problems/counter/) | Easy | JavaScript only (JS language exercise, no Python/C# version) |
| 2621 | [Sleep](https://leetcode.com/problems/sleep/) | Easy | JavaScript only (JS language exercise, no Python/C# version) |
| 2622 | [Cache With Time Limit](https://leetcode.com/problems/cache-with-time-limit/) | Medium | JavaScript only (JS language exercise, no Python/C# version) |
| 2623 | [Memoize](https://leetcode.com/problems/memoize/) | Medium | JavaScript only (JS language exercise, no Python/C# version) |
| 2624 | [Snail Traversal](https://leetcode.com/problems/snail-traversal/) | Medium | JavaScript only (JS language exercise, no Python/C# version) |
| 2625 | [Flatten Deeply Nested Array](https://leetcode.com/problems/flatten-deeply-nested-array/) | Medium | JavaScript only (JS language exercise, no Python/C# version) |
| 2626 | [Array Reduce Transformation](https://leetcode.com/problems/array-reduce-transformation/) | Easy | JavaScript only (JS language exercise, no Python/C# version) |
| 2627 | [Debounce](https://leetcode.com/problems/debounce/) | Medium | JavaScript only (JS language exercise, no Python/C# version) |
| 2628 | [JSON Deep Equal](https://leetcode.com/problems/json-deep-equal/) | Medium | Premium only |
| 2629 | [Function Composition](https://leetcode.com/problems/function-composition/) | Easy | JavaScript only (JS language exercise, no Python/C# version) |
| 2630 | [Memoize II](https://leetcode.com/problems/memoize-ii/) | Hard | JavaScript only (JS language exercise, no Python/C# version) |
| 2631 | [Group By](https://leetcode.com/problems/group-by/) | Medium | JavaScript only (JS language exercise, no Python/C# version) |
| 2632 | [Curry](https://leetcode.com/problems/curry/) | Medium | Premium only |
| 2633 | [Convert Object to JSON String](https://leetcode.com/problems/convert-object-to-json-string/) | Medium | Premium only |
| 2634 | [Filter Elements from Array](https://leetcode.com/problems/filter-elements-from-array/) | Easy | JavaScript only (JS language exercise, no Python/C# version) |
| 2635 | [Apply Transform Over Each Element in Array](https://leetcode.com/problems/apply-transform-over-each-element-in-array/) | Easy | JavaScript only (JS language exercise, no Python/C# version) |
| 2636 | [Promise Pool](https://leetcode.com/problems/promise-pool/) | Medium | Premium only |
| 2637 | [Promise Time Limit](https://leetcode.com/problems/promise-time-limit/) | Medium | JavaScript only (JS language exercise, no Python/C# version) |
| 2638 | [Count the Number of K-Free Subsets](https://leetcode.com/problems/count-the-number-of-k-free-subsets/) | Medium | Premium only |
| 2647 | [Color the Triangle Red](https://leetcode.com/problems/color-the-triangle-red/) | Hard | Premium only |
| 2648 | [Generate Fibonacci Sequence](https://leetcode.com/problems/generate-fibonacci-sequence/) | Easy | JavaScript only (JS language exercise, no Python/C# version) |
| 2649 | [Nested Array Generator](https://leetcode.com/problems/nested-array-generator/) | Medium | JavaScript only (JS language exercise, no Python/C# version) |
| 2650 | [Design Cancellable Function](https://leetcode.com/problems/design-cancellable-function/) | Hard | JavaScript only (JS language exercise, no Python/C# version) |
| 2655 | [Find Maximal Uncovered Ranges](https://leetcode.com/problems/find-maximal-uncovered-ranges/) | Medium | Premium only |
| 2664 | [The Knight’s Tour](https://leetcode.com/problems/the-knights-tour/) | Medium | Premium only |
| 2665 | [Counter II](https://leetcode.com/problems/counter-ii/) | Easy | JavaScript only (JS language exercise, no Python/C# version) |
| 2666 | [Allow One Function Call](https://leetcode.com/problems/allow-one-function-call/) | Easy | JavaScript only (JS language exercise, no Python/C# version) |
| 2667 | [Create Hello World Function](https://leetcode.com/problems/create-hello-world-function/) | Easy | JavaScript only (JS language exercise, no Python/C# version) |
| 2668 | [Find Latest Salaries](https://leetcode.com/problems/find-latest-salaries/) | Easy | Premium only |
| 2669 | [Count Artist Occurrences On Spotify Ranking List](https://leetcode.com/problems/count-artist-occurrences-on-spotify-ranking-list/) | Easy | Premium only |
| 2674 | [Split a Circular Linked List](https://leetcode.com/problems/split-a-circular-linked-list/) | Medium | Premium only |
| 2675 | [Array of Objects to Matrix](https://leetcode.com/problems/array-of-objects-to-matrix/) | Hard | Premium only |
| 2676 | [Throttle](https://leetcode.com/problems/throttle/) | Medium | Premium only |
| 2677 | [Chunk Array](https://leetcode.com/problems/chunk-array/) | Easy | JavaScript only (JS language exercise, no Python/C# version) |
| 2686 | [Immediate Food Delivery III](https://leetcode.com/problems/immediate-food-delivery-iii/) | Medium | Premium only |
| 2687 | [Bikes Last Time Used](https://leetcode.com/problems/bikes-last-time-used/) | Easy | Premium only |
| 2688 | [Find Active Users](https://leetcode.com/problems/find-active-users/) | Medium | Premium only |
| 2689 | [Extract Kth Character From The Rope Tree](https://leetcode.com/problems/extract-kth-character-from-the-rope-tree/) | Easy | Premium only |
| 2690 | [Infinite Method Object](https://leetcode.com/problems/infinite-method-object/) | Easy | Premium only |
| 2691 | [Immutability Helper](https://leetcode.com/problems/immutability-helper/) | Hard | Premium only |
| 2692 | [Make Object Immutable](https://leetcode.com/problems/make-object-immutable/) | Medium | Premium only |
| 2693 | [Call Function with Custom Context](https://leetcode.com/problems/call-function-with-custom-context/) | Medium | JavaScript only (JS language exercise, no Python/C# version) |
| 2694 | [Event Emitter](https://leetcode.com/problems/event-emitter/) | Medium | JavaScript only (JS language exercise, no Python/C# version) |
| 2695 | [Array Wrapper](https://leetcode.com/problems/array-wrapper/) | Easy | JavaScript only (JS language exercise, no Python/C# version) |
| 2700 | [Differences Between Two Objects](https://leetcode.com/problems/differences-between-two-objects/) | Medium | Premium only |
| 2701 | [Consecutive Transactions with Increasing Amounts](https://leetcode.com/problems/consecutive-transactions-with-increasing-amounts/) | Hard | Premium only |
| 2702 | [Minimum Operations to Make Numbers Non-positive](https://leetcode.com/problems/minimum-operations-to-make-numbers-non-positive/) | Hard | Premium only |
| 2703 | [Return Length of Arguments Passed](https://leetcode.com/problems/return-length-of-arguments-passed/) | Easy | JavaScript only (JS language exercise, no Python/C# version) |
| 2704 | [To Be Or Not To Be](https://leetcode.com/problems/to-be-or-not-to-be/) | Easy | JavaScript only (JS language exercise, no Python/C# version) |
| 2705 | [Compact Object](https://leetcode.com/problems/compact-object/) | Medium | JavaScript only (JS language exercise, no Python/C# version) |
| 2714 | [Find Shortest Path with K Hops](https://leetcode.com/problems/find-shortest-path-with-k-hops/) | Hard | Premium only |
| 2715 | [Timeout Cancellation](https://leetcode.com/problems/timeout-cancellation/) | Easy | JavaScript only (JS language exercise, no Python/C# version) |
| 2720 | [Popularity Percentage](https://leetcode.com/problems/popularity-percentage/) | Hard | Premium only |
| 2721 | [Execute Asynchronous Functions in Parallel](https://leetcode.com/problems/execute-asynchronous-functions-in-parallel/) | Medium | JavaScript only (JS language exercise, no Python/C# version) |
| 2722 | [Join Two Arrays by ID](https://leetcode.com/problems/join-two-arrays-by-id/) | Medium | JavaScript only (JS language exercise, no Python/C# version) |
| 2723 | [Add Two Promises](https://leetcode.com/problems/add-two-promises/) | Easy | JavaScript only (JS language exercise, no Python/C# version) |
| 2724 | [Sort By](https://leetcode.com/problems/sort-by/) | Easy | JavaScript only (JS language exercise, no Python/C# version) |
| 2725 | [Interval Cancellation](https://leetcode.com/problems/interval-cancellation/) | Easy | JavaScript only (JS language exercise, no Python/C# version) |
| 2726 | [Calculator with Method Chaining](https://leetcode.com/problems/calculator-with-method-chaining/) | Easy | JavaScript only (JS language exercise, no Python/C# version) |
| 2727 | [Is Object Empty](https://leetcode.com/problems/is-object-empty/) | Easy | JavaScript only (JS language exercise, no Python/C# version) |
| 2728 | [Count Houses in a Circular Street](https://leetcode.com/problems/count-houses-in-a-circular-street/) | Easy | Premium only |
| 2737 | [Find the Closest Marked Node](https://leetcode.com/problems/find-the-closest-marked-node/) | Medium | Premium only |
| 2738 | [Count Occurrences in Text](https://leetcode.com/problems/count-occurrences-in-text/) | Medium | Premium only |
| 2743 | [Count Substrings Without Repeating Character](https://leetcode.com/problems/count-substrings-without-repeating-character/) | Medium | Premium only |
| 2752 | [Customers with Maximum Number of Transactions on Consecutive Days](https://leetcode.com/problems/customers-with-maximum-number-of-transactions-on-consecutive-days/) | Hard | Premium only |
| 2753 | [Count Houses in a Circular Street II](https://leetcode.com/problems/count-houses-in-a-circular-street-ii/) | Hard | Premium only |
| 2754 | [Bind Function to Context](https://leetcode.com/problems/bind-function-to-context/) | Medium | Premium only |
| 2755 | [Deep Merge of Two Objects](https://leetcode.com/problems/deep-merge-of-two-objects/) | Medium | Premium only |
| 2756 | [Query Batching](https://leetcode.com/problems/query-batching/) | Hard | Premium only |
| 2757 | [Generate Circular Array Values](https://leetcode.com/problems/generate-circular-array-values/) | Medium | Premium only |
| 2758 | [Next Day](https://leetcode.com/problems/next-day/) | Easy | Premium only |
| 2759 | [Convert JSON String to Object](https://leetcode.com/problems/convert-json-string-to-object/) | Hard | Premium only |
| 2764 | [Is Array a Preorder of Some Binary Tree](https://leetcode.com/problems/is-array-a-preorder-of-some-binary-tree/) | Medium | Premium only |
| 2773 | [Height of Special Binary Tree](https://leetcode.com/problems/height-of-special-binary-tree/) | Medium | Premium only |
| 2774 | [Array Upper Bound](https://leetcode.com/problems/array-upper-bound/) | Easy | Premium only |
| 2775 | [Undefined to Null](https://leetcode.com/problems/undefined-to-null/) | Medium | Premium only |
| 2776 | [Convert Callback Based Function to Promise Based Function](https://leetcode.com/problems/convert-callback-based-function-to-promise-based-function/) | Medium | Premium only |
| 2777 | [Date Range Generator](https://leetcode.com/problems/date-range-generator/) | Medium | Premium only |
| 2782 | [Number of Unique Categories](https://leetcode.com/problems/number-of-unique-categories/) | Medium | Premium only |
| 2783 | [Flight Occupancy and Waitlist Analysis](https://leetcode.com/problems/flight-occupancy-and-waitlist-analysis/) | Medium | Premium only |
| 2792 | [Count Nodes That Are Great Enough](https://leetcode.com/problems/count-nodes-that-are-great-enough/) | Hard | Premium only |
| 2793 | [Status of Flight Tickets](https://leetcode.com/problems/status-of-flight-tickets/) | Hard | Premium only |
| 2794 | [Create Object from Two Arrays](https://leetcode.com/problems/create-object-from-two-arrays/) | Easy | Premium only |
| 2795 | [Parallel Execution of Promises for Individual Results Retrieval](https://leetcode.com/problems/parallel-execution-of-promises-for-individual-results-retrieval/) | Medium | Premium only |
| 2796 | [Repeat String](https://leetcode.com/problems/repeat-string/) | Easy | Premium only |
| 2797 | [Partial Function with Placeholders](https://leetcode.com/problems/partial-function-with-placeholders/) | Easy | Premium only |
| 2802 | [Find The K-th Lucky Number](https://leetcode.com/problems/find-the-k-th-lucky-number/) | Medium | Premium only |
| 2803 | [Factorial Generator](https://leetcode.com/problems/factorial-generator/) | Easy | Premium only |
| 2804 | [Array Prototype ForEach](https://leetcode.com/problems/array-prototype-foreach/) | Easy | Premium only |
| 2805 | [Custom Interval](https://leetcode.com/problems/custom-interval/) | Medium | Premium only |
| 2814 | [Minimum Time Takes to Reach Destination Without Drowning](https://leetcode.com/problems/minimum-time-takes-to-reach-destination-without-drowning/) | Hard | Premium only |
| 2819 | [Minimum Relative Loss After Buying Chocolates](https://leetcode.com/problems/minimum-relative-loss-after-buying-chocolates/) | Hard | Premium only |
| 2820 | [Election Results](https://leetcode.com/problems/election-results/) | Medium | Premium only |
| 2821 | [Delay the Resolution of Each Promise](https://leetcode.com/problems/delay-the-resolution-of-each-promise/) | Medium | Premium only |
| 2822 | [Inversion of Object](https://leetcode.com/problems/inversion-of-object/) | Easy | Premium only |
| 2823 | [Deep Object Filter](https://leetcode.com/problems/deep-object-filter/) | Medium | Premium only |
| 2832 | [Maximal Range That Each Element Is Maximum in It](https://leetcode.com/problems/maximal-range-that-each-element-is-maximum-in-it/) | Medium | Premium only |
| 2837 | [Total Traveled Distance](https://leetcode.com/problems/total-traveled-distance/) | Easy | Premium only |
| 2838 | [Maximum Coins Heroes Can Collect](https://leetcode.com/problems/maximum-coins-heroes-can-collect/) | Medium | Premium only |
| 2847 | [Smallest Number With Given Digit Product](https://leetcode.com/problems/smallest-number-with-given-digit-product/) | Medium | Premium only |
| 2852 | [Sum of Remoteness of All Cells](https://leetcode.com/problems/sum-of-remoteness-of-all-cells/) | Medium | Premium only |
| 2853 | [Highest Salaries Difference](https://leetcode.com/problems/highest-salaries-difference/) | Easy | Premium only |
| 2854 | [Rolling Average Steps](https://leetcode.com/problems/rolling-average-steps/) | Medium | Premium only |
| 2863 | [Maximum Length of Semi-Decreasing Subarrays](https://leetcode.com/problems/maximum-length-of-semi-decreasing-subarrays/) | Medium | Premium only |
| 2868 | [The Wording Game](https://leetcode.com/problems/the-wording-game/) | Hard | Premium only |
| 2877 | [Create a DataFrame from List](https://leetcode.com/problems/create-a-dataframe-from-list/) | Easy | pandas only (DataFrame exercise, no JS/TS/C# version) |
| 2878 | [Get the Size of a DataFrame](https://leetcode.com/problems/get-the-size-of-a-dataframe/) | Easy | pandas only (DataFrame exercise, no JS/TS/C# version) |
| 2879 | [Display the First Three Rows](https://leetcode.com/problems/display-the-first-three-rows/) | Easy | pandas only (DataFrame exercise, no JS/TS/C# version) |
| 2880 | [Select Data](https://leetcode.com/problems/select-data/) | Easy | pandas only (DataFrame exercise, no JS/TS/C# version) |
| 2881 | [Create a New Column](https://leetcode.com/problems/create-a-new-column/) | Easy | pandas only (DataFrame exercise, no JS/TS/C# version) |
| 2882 | [Drop Duplicate Rows](https://leetcode.com/problems/drop-duplicate-rows/) | Easy | pandas only (DataFrame exercise, no JS/TS/C# version) |
| 2883 | [Drop Missing Data](https://leetcode.com/problems/drop-missing-data/) | Easy | pandas only (DataFrame exercise, no JS/TS/C# version) |
| 2884 | [Modify Columns](https://leetcode.com/problems/modify-columns/) | Easy | pandas only (DataFrame exercise, no JS/TS/C# version) |
| 2885 | [Rename Columns](https://leetcode.com/problems/rename-columns/) | Easy | pandas only (DataFrame exercise, no JS/TS/C# version) |
| 2886 | [Change Data Type](https://leetcode.com/problems/change-data-type/) | Easy | pandas only (DataFrame exercise, no JS/TS/C# version) |
| 2887 | [Fill Missing Data](https://leetcode.com/problems/fill-missing-data/) | Easy | pandas only (DataFrame exercise, no JS/TS/C# version) |
| 2888 | [Reshape Data: Concatenate](https://leetcode.com/problems/reshape-data-concatenate/) | Easy | pandas only (DataFrame exercise, no JS/TS/C# version) |
| 2889 | [Reshape Data: Pivot](https://leetcode.com/problems/reshape-data-pivot/) | Easy | pandas only (DataFrame exercise, no JS/TS/C# version) |
| 2890 | [Reshape Data: Melt](https://leetcode.com/problems/reshape-data-melt/) | Easy | pandas only (DataFrame exercise, no JS/TS/C# version) |
| 2891 | [Method Chaining](https://leetcode.com/problems/method-chaining/) | Easy | pandas only (DataFrame exercise, no JS/TS/C# version) |
| 2892 | [Minimizing Array After Replacing Pairs With Their Product](https://leetcode.com/problems/minimizing-array-after-replacing-pairs-with-their-product/) | Medium | Premium only |
| 2893 | [Calculate Orders Within Each Interval](https://leetcode.com/problems/calculate-orders-within-each-interval/) | Medium | Premium only |
| 2898 | [Maximum Linear Stock Score](https://leetcode.com/problems/maximum-linear-stock-score/) | Medium | Premium only |
| 2907 | [Maximum Profitable Triplets With Increasing Prices I](https://leetcode.com/problems/maximum-profitable-triplets-with-increasing-prices-i/) | Medium | Premium only |
| 2912 | [Number of Ways to Reach Destination in the Grid](https://leetcode.com/problems/number-of-ways-to-reach-destination-in-the-grid/) | Hard | Premium only |
| 2921 | [Maximum Profitable Triplets With Increasing Prices II](https://leetcode.com/problems/maximum-profitable-triplets-with-increasing-prices-ii/) | Hard | Premium only |
| 2922 | [Market Analysis III](https://leetcode.com/problems/market-analysis-iii/) | Medium | Premium only |
| 2927 | [Distribute Candies Among Children III](https://leetcode.com/problems/distribute-candies-among-children-iii/) | Hard | Premium only |
| 2936 | [Number of Equal Numbers Blocks](https://leetcode.com/problems/number-of-equal-numbers-blocks/) | Medium | Premium only |
| 2941 | [Maximum GCD-Sum of a Subarray](https://leetcode.com/problems/maximum-gcd-sum-of-a-subarray/) | Hard | Premium only |
| 2950 | [Number of Divisible Substrings](https://leetcode.com/problems/number-of-divisible-substrings/) | Medium | Premium only |
| 2955 | [Number of Same-End Substrings](https://leetcode.com/problems/number-of-same-end-substrings/) | Medium | Premium only |
| 2964 | [Number of Divisible Triplet Sums](https://leetcode.com/problems/number-of-divisible-triplet-sums/) | Medium | Premium only |
| 2969 | [Minimum Number of Coins for Fruits II](https://leetcode.com/problems/minimum-number-of-coins-for-fruits-ii/) | Hard | Premium only |
| 2978 | [Symmetric Coordinates](https://leetcode.com/problems/symmetric-coordinates/) | Medium | Premium only |
| 2979 | [Most Expensive Item That Can Not Be Bought](https://leetcode.com/problems/most-expensive-item-that-can-not-be-bought/) | Medium | Premium only |
| 2984 | [Find Peak Calling Hours for Each City](https://leetcode.com/problems/find-peak-calling-hours-for-each-city/) | Medium | Premium only |
| 2985 | [Calculate Compressed Mean](https://leetcode.com/problems/calculate-compressed-mean/) | Easy | Premium only |
| 2986 | [Find Third Transaction](https://leetcode.com/problems/find-third-transaction/) | Medium | Premium only |
| 2987 | [Find Expensive Cities](https://leetcode.com/problems/find-expensive-cities/) | Easy | Premium only |
| 2988 | [Manager of the Largest Department](https://leetcode.com/problems/manager-of-the-largest-department/) | Medium | Premium only |
| 2989 | [Class Performance](https://leetcode.com/problems/class-performance/) | Medium | Premium only |
| 2990 | [Loan Types](https://leetcode.com/problems/loan-types/) | Easy | Premium only |
| 2991 | [Top Three Wineries](https://leetcode.com/problems/top-three-wineries/) | Hard | Premium only |
| 2992 | [Number of Self-Divisible Permutations](https://leetcode.com/problems/number-of-self-divisible-permutations/) | Medium | Premium only |
| 2993 | [Friday Purchases I](https://leetcode.com/problems/friday-purchases-i/) | Medium | Premium only |
| 2994 | [Friday Purchases II](https://leetcode.com/problems/friday-purchases-ii/) | Hard | Premium only |
| 2995 | [Viewers Turned Streamers](https://leetcode.com/problems/viewers-turned-streamers/) | Hard | Premium only |
| 3004 | [Maximum Subtree of the Same Color](https://leetcode.com/problems/maximum-subtree-of-the-same-color/) | Medium | Premium only |
| 3009 | [Maximum Number of Intersections on the Chart](https://leetcode.com/problems/maximum-number-of-intersections-on-the-chart/) | Hard | Premium only |
| 3018 | [Maximum Number of Removal Queries That Can Be Processed I](https://leetcode.com/problems/maximum-number-of-removal-queries-that-can-be-processed-i/) | Hard | Premium only |
| 3023 | [Find Pattern in Infinite Stream I](https://leetcode.com/problems/find-pattern-in-infinite-stream-i/) | Medium | Premium only |
| 3032 | [Count Numbers With Unique Digits II](https://leetcode.com/problems/count-numbers-with-unique-digits-ii/) | Easy | Premium only |
| 3037 | [Find Pattern in Infinite Stream II](https://leetcode.com/problems/find-pattern-in-infinite-stream-ii/) | Hard | Premium only |
| 3050 | [Pizza Toppings Cost Analysis](https://leetcode.com/problems/pizza-toppings-cost-analysis/) | Medium | Premium only |
| 3051 | [Find Candidates for Data Scientist Position](https://leetcode.com/problems/find-candidates-for-data-scientist-position/) | Easy | Premium only |
| 3052 | [Maximize Items](https://leetcode.com/problems/maximize-items/) | Hard | Premium only |
| 3053 | [Classifying Triangles by Lengths](https://leetcode.com/problems/classifying-triangles-by-lengths/) | Easy | Premium only |
| 3054 | [Binary Tree Nodes](https://leetcode.com/problems/binary-tree-nodes/) | Medium | Premium only |
| 3055 | [Top Percentile Fraud](https://leetcode.com/problems/top-percentile-fraud/) | Medium | Premium only |
| 3056 | [Snaps Analysis](https://leetcode.com/problems/snaps-analysis/) | Medium | Premium only |
| 3057 | [Employees Project Allocation](https://leetcode.com/problems/employees-project-allocation/) | Hard | Premium only |
| 3058 | [Friends With No Mutual Friends](https://leetcode.com/problems/friends-with-no-mutual-friends/) | Medium | Premium only |
| 3059 | [Find All Unique Email Domains](https://leetcode.com/problems/find-all-unique-email-domains/) | Easy | Premium only |
| 3060 | [User Activities within Time Bounds](https://leetcode.com/problems/user-activities-within-time-bounds/) | Hard | Premium only |
| 3061 | [Calculate Trapping Rain Water](https://leetcode.com/problems/calculate-trapping-rain-water/) | Hard | Premium only |
| 3062 | [Winner of the Linked List Game](https://leetcode.com/problems/winner-of-the-linked-list-game/) | Easy | Premium only |
| 3063 | [Linked List Frequency](https://leetcode.com/problems/linked-list-frequency/) | Easy | Premium only |
| 3064 | [Guess the Number Using Bitwise Questions I](https://leetcode.com/problems/guess-the-number-using-bitwise-questions-i/) | Medium | Premium only |
| 3073 | [Maximum Increasing Triplet Value](https://leetcode.com/problems/maximum-increasing-triplet-value/) | Medium | Premium only |
| 3078 | [Match Alphanumerical Pattern in Matrix I](https://leetcode.com/problems/match-alphanumerical-pattern-in-matrix-i/) | Medium | Premium only |
| 3087 | [Find Trending Hashtags](https://leetcode.com/problems/find-trending-hashtags/) | Medium | Premium only |
| 3088 | [Make String Anti-palindrome](https://leetcode.com/problems/make-string-anti-palindrome/) | Hard | Premium only |
| 3089 | [Find Bursty Behavior](https://leetcode.com/problems/find-bursty-behavior/) | Medium | Premium only |
| 3094 | [Guess the Number Using Bitwise Questions II](https://leetcode.com/problems/guess-the-number-using-bitwise-questions-ii/) | Medium | Premium only |
| 3103 | [Find Trending Hashtags II](https://leetcode.com/problems/find-trending-hashtags-ii/) | Hard | Premium only |
| 3104 | [Find Longest Self-Contained Substring](https://leetcode.com/problems/find-longest-self-contained-substring/) | Hard | Premium only |
| 3109 | [Find the Index of Permutation](https://leetcode.com/problems/find-the-index-of-permutation/) | Medium | Premium only |
| 3118 | [Friday Purchase III](https://leetcode.com/problems/friday-purchase-iii/) | Medium | Premium only |
| 3119 | [Maximum Number of Potholes That Can Be Fixed](https://leetcode.com/problems/maximum-number-of-potholes-that-can-be-fixed/) | Medium | Premium only |
| 3124 | [Find Longest Calls](https://leetcode.com/problems/find-longest-calls/) | Medium | Premium only |
| 3125 | [Maximum Number That Makes Result of Bitwise AND Zero](https://leetcode.com/problems/maximum-number-that-makes-result-of-bitwise-and-zero/) | Medium | Premium only |
| 3126 | [Server Utilization Time](https://leetcode.com/problems/server-utilization-time/) | Medium | Premium only |
| 3135 | [Equalize Strings by Adding or Removing Characters at Ends](https://leetcode.com/problems/equalize-strings-by-adding-or-removing-characters-at-ends/) | Medium | Premium only |
| 3140 | [Consecutive Available Seats II](https://leetcode.com/problems/consecutive-available-seats-ii/) | Medium | Premium only |
| 3141 | [Maximum Hamming Distances](https://leetcode.com/problems/maximum-hamming-distances/) | Hard | Premium only |
| 3150 | [Invalid Tweets II](https://leetcode.com/problems/invalid-tweets-ii/) | Easy | Premium only |
| 3155 | [Maximum Number of Upgradable Servers](https://leetcode.com/problems/maximum-number-of-upgradable-servers/) | Medium | Premium only |
| 3156 | [Employee Task Duration and Concurrent Tasks](https://leetcode.com/problems/employee-task-duration-and-concurrent-tasks/) | Hard | Premium only |
| 3157 | [Find the Level of Tree with Minimum Sum](https://leetcode.com/problems/find-the-level-of-tree-with-minimum-sum/) | Medium | Premium only |
| 3166 | [Calculate Parking Fees and Duration](https://leetcode.com/problems/calculate-parking-fees-and-duration/) | Medium | Premium only |
| 3167 | [Better Compression of String](https://leetcode.com/problems/better-compression-of-string/) | Medium | Premium only |
| 3172 | [Second Day Verification](https://leetcode.com/problems/second-day-verification/) | Easy | Premium only |
| 3173 | [Bitwise OR of Adjacent Elements](https://leetcode.com/problems/bitwise-or-of-adjacent-elements/) | Easy | Premium only |
| 3182 | [Find Top Scoring Students](https://leetcode.com/problems/find-top-scoring-students/) | Medium | Premium only |
| 3183 | [The Number of Ways to Make the Sum](https://leetcode.com/problems/the-number-of-ways-to-make-the-sum/) | Medium | Premium only |
| 3188 | [Find Top Scoring Students II](https://leetcode.com/problems/find-top-scoring-students-ii/) | Hard | Premium only |
| 3189 | [Minimum Moves to Get a Peaceful Board](https://leetcode.com/problems/minimum-moves-to-get-a-peaceful-board/) | Medium | Premium only |
| 3198 | [Find Cities in Each State](https://leetcode.com/problems/find-cities-in-each-state/) | Easy | Premium only |
| 3199 | [Count Triplets with Even XOR Set Bits I](https://leetcode.com/problems/count-triplets-with-even-xor-set-bits-i/) | Easy | Premium only |
| 3204 | [Bitwise User Permissions Analysis](https://leetcode.com/problems/bitwise-user-permissions-analysis/) | Medium | Premium only |
| 3205 | [Maximum Array Hopping Score I](https://leetcode.com/problems/maximum-array-hopping-score-i/) | Medium | Premium only |
| 3214 | [Year on Year Growth Rate](https://leetcode.com/problems/year-on-year-growth-rate/) | Hard | Premium only |
| 3215 | [Count Triplets with Even XOR Set Bits II](https://leetcode.com/problems/count-triplets-with-even-xor-set-bits-ii/) | Medium | Premium only |
| 3220 | [Odd and Even Transactions](https://leetcode.com/problems/odd-and-even-transactions/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 3221 | [Maximum Array Hopping Score II](https://leetcode.com/problems/maximum-array-hopping-score-ii/) | Medium | Premium only |
| 3230 | [Customer Purchasing Behavior Analysis](https://leetcode.com/problems/customer-purchasing-behavior-analysis/) | Medium | Premium only |
| 3231 | [Minimum Number of Increasing Subsequence to Be Removed](https://leetcode.com/problems/minimum-number-of-increasing-subsequence-to-be-removed/) | Hard | Premium only |
| 3236 | [CEO Subordinate Hierarchy](https://leetcode.com/problems/ceo-subordinate-hierarchy/) | Hard | Premium only |
| 3237 | [Alt and Tab Simulation](https://leetcode.com/problems/alt-and-tab-simulation/) | Medium | Premium only |
| 3246 | [Premier League Table Ranking](https://leetcode.com/problems/premier-league-table-ranking/) | Easy | Premium only |
| 3247 | [Number of Subsequences with Odd Sum](https://leetcode.com/problems/number-of-subsequences-with-odd-sum/) | Medium | Premium only |
| 3252 | [Premier League Table Ranking II](https://leetcode.com/problems/premier-league-table-ranking-ii/) | Medium | Premium only |
| 3253 | [Construct String with Minimum Cost (Easy)](https://leetcode.com/problems/construct-string-with-minimum-cost-easy/) | Medium | Premium only |
| 3262 | [Find Overlapping Shifts](https://leetcode.com/problems/find-overlapping-shifts/) | Medium | Premium only |
| 3263 | [Convert Doubly Linked List to Array I](https://leetcode.com/problems/convert-doubly-linked-list-to-array-i/) | Easy | Premium only |
| 3268 | [Find Overlapping Shifts II](https://leetcode.com/problems/find-overlapping-shifts-ii/) | Hard | Premium only |
| 3269 | [Constructing Two Increasing Arrays](https://leetcode.com/problems/constructing-two-increasing-arrays/) | Hard | Premium only |
| 3278 | [Find Candidates for Data Scientist Position II](https://leetcode.com/problems/find-candidates-for-data-scientist-position-ii/) | Medium | Premium only |
| 3279 | [Maximum Total Area Occupied by Pistons](https://leetcode.com/problems/maximum-total-area-occupied-by-pistons/) | Hard | Premium only |
| 3284 | [Sum of Consecutive Subarrays](https://leetcode.com/problems/sum-of-consecutive-subarrays/) | Medium | Premium only |
| 3293 | [Calculate Product Final Price](https://leetcode.com/problems/calculate-product-final-price/) | Medium | Premium only |
| 3294 | [Convert Doubly Linked List to Array II](https://leetcode.com/problems/convert-doubly-linked-list-to-array-ii/) | Medium | Premium only |
| 3299 | [Sum of Consecutive Subsequences](https://leetcode.com/problems/sum-of-consecutive-subsequences/) | Hard | Premium only |
| 3308 | [Find Top Performing Driver](https://leetcode.com/problems/find-top-performing-driver/) | Medium | Premium only |
| 3313 | [Find the Last Marked Nodes in Tree](https://leetcode.com/problems/find-the-last-marked-nodes-in-tree/) | Hard | Premium only |
| 3322 | [Premier League Table Ranking III](https://leetcode.com/problems/premier-league-table-ranking-iii/) | Medium | Premium only |
| 3323 | [Minimize Connected Groups by Inserting Interval](https://leetcode.com/problems/minimize-connected-groups-by-inserting-interval/) | Medium | Premium only |
| 3328 | [Find Cities in Each State II](https://leetcode.com/problems/find-cities-in-each-state-ii/) | Medium | Premium only |
| 3329 | [Count Substrings With K-Frequency Characters II](https://leetcode.com/problems/count-substrings-with-k-frequency-characters-ii/) | Hard | Premium only |
| 3338 | [Second Highest Salary II](https://leetcode.com/problems/second-highest-salary-ii/) | Medium | Premium only |
| 3339 | [Find the Number of K-Even Arrays](https://leetcode.com/problems/find-the-number-of-k-even-arrays/) | Medium | Premium only |
| 3344 | [Maximum Sized Array](https://leetcode.com/problems/maximum-sized-array/) | Medium | Premium only |
| 3353 | [Minimum Total Operations](https://leetcode.com/problems/minimum-total-operations/) | Easy | Premium only |
| 3358 | [Books with NULL Ratings](https://leetcode.com/problems/books-with-null-ratings/) | Easy | Premium only |
| 3359 | [Find Sorted Submatrices With Maximum Element at Most K](https://leetcode.com/problems/find-sorted-submatrices-with-maximum-element-at-most-k/) | Hard | Premium only |
| 3368 | [First Letter Capitalization](https://leetcode.com/problems/first-letter-capitalization/) | Hard | Premium only |
| 3369 | [Design an Array Statistics Tracker](https://leetcode.com/problems/design-an-array-statistics-tracker/) | Hard | Premium only |
| 3374 | [First Letter Capitalization II](https://leetcode.com/problems/first-letter-capitalization-ii/) | Hard | SQL only (no Python/JS/TS/C# version) |
| 3383 | [Minimum Runes to Add to Cast Spell](https://leetcode.com/problems/minimum-runes-to-add-to-cast-spell/) | Hard | Premium only |
| 3384 | [Team Dominance by Pass Success](https://leetcode.com/problems/team-dominance-by-pass-success/) | Hard | Premium only |
| 3385 | [Minimum Time to Break Locks II](https://leetcode.com/problems/minimum-time-to-break-locks-ii/) | Hard | Premium only |
| 3390 | [Longest Team Pass Streak](https://leetcode.com/problems/longest-team-pass-streak/) | Hard | Premium only |
| 3391 | [Design a 3D Binary Matrix with Efficient Layer Tracking](https://leetcode.com/problems/design-a-3d-binary-matrix-with-efficient-layer-tracking/) | Medium | Premium only |
| 3400 | [Maximum Number of Matching Indices After Right Shifts](https://leetcode.com/problems/maximum-number-of-matching-indices-after-right-shifts/) | Medium | Premium only |
| 3401 | [Find Circular Gift Exchange Chains](https://leetcode.com/problems/find-circular-gift-exchange-chains/) | Hard | Premium only |
| 3406 | [Find the Lexicographically Largest String From the Box II](https://leetcode.com/problems/find-the-lexicographically-largest-string-from-the-box-ii/) | Hard | Premium only |
| 3415 | [Find Products with Three Consecutive Digits](https://leetcode.com/problems/find-products-with-three-consecutive-digits/) | Easy | Premium only |
| 3416 | [Subsequences with a Unique Middle Mode II](https://leetcode.com/problems/subsequences-with-a-unique-middle-mode-ii/) | Hard | Premium only |
| 3421 | [Find Students Who Improved](https://leetcode.com/problems/find-students-who-improved/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 3422 | [Minimum Operations to Make Subarray Elements Equal](https://leetcode.com/problems/minimum-operations-to-make-subarray-elements-equal/) | Medium | Premium only |
| 3431 | [Minimum Unlocked Indices to Sort Nums](https://leetcode.com/problems/minimum-unlocked-indices-to-sort-nums/) | Medium | Premium only |
| 3436 | [Find Valid Emails](https://leetcode.com/problems/find-valid-emails/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 3437 | [Permutations III](https://leetcode.com/problems/permutations-iii/) | Medium | Premium only |
| 3450 | [Maximum Students on a Single Bench](https://leetcode.com/problems/maximum-students-on-a-single-bench/) | Easy | Premium only |
| 3451 | [Find Invalid IP Addresses](https://leetcode.com/problems/find-invalid-ip-addresses/) | Hard | SQL only (no Python/JS/TS/C# version) |
| 3460 | [Longest Common Prefix After at Most One Removal](https://leetcode.com/problems/longest-common-prefix-after-at-most-one-removal/) | Medium | Premium only |
| 3465 | [Find Products with Valid Serial Numbers](https://leetcode.com/problems/find-products-with-valid-serial-numbers/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 3466 | [Maximum Coin Collection](https://leetcode.com/problems/maximum-coin-collection/) | Medium | Premium only |
| 3475 | [DNA Pattern Recognition](https://leetcode.com/problems/dna-pattern-recognition/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 3476 | [Maximize Profit from Task Assignment](https://leetcode.com/problems/maximize-profit-from-task-assignment/) | Medium | Premium only |
| 3481 | [Apply Substitutions](https://leetcode.com/problems/apply-substitutions/) | Medium | Premium only |
| 3482 | [Analyze Organization Hierarchy](https://leetcode.com/problems/analyze-organization-hierarchy/) | Hard | SQL only (no Python/JS/TS/C# version) |
| 3491 | [Phone Number Prefix](https://leetcode.com/problems/phone-number-prefix/) | Easy | Premium only |
| 3496 | [Maximize Score After Pair Deletions](https://leetcode.com/problems/maximize-score-after-pair-deletions/) | Medium | Premium only |
| 3497 | [Analyze Subscription Conversion](https://leetcode.com/problems/analyze-subscription-conversion/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 3506 | [Find Time Required to Eliminate Bacterial Strains](https://leetcode.com/problems/find-time-required-to-eliminate-bacterial-strains/) | Hard | Premium only |
| 3511 | [Make a Positive Array](https://leetcode.com/problems/make-a-positive-array/) | Medium | Premium only |
| 3520 | [Minimum Threshold for Inversion Pairs Count](https://leetcode.com/problems/minimum-threshold-for-inversion-pairs-count/) | Medium | Premium only |
| 3521 | [Find Product Recommendation Pairs](https://leetcode.com/problems/find-product-recommendation-pairs/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 3526 | [Range XOR Queries with Subarray Reversals](https://leetcode.com/problems/range-xor-queries-with-subarray-reversals/) | Hard | Premium only |
| 3535 | [Unit Conversion II](https://leetcode.com/problems/unit-conversion-ii/) | Medium | Premium only |
| 3540 | [Minimum Time to Visit All Houses](https://leetcode.com/problems/minimum-time-to-visit-all-houses/) | Medium | Premium only |
| 3549 | [Multiply Two Polynomials](https://leetcode.com/problems/multiply-two-polynomials/) | Hard | Premium only |
| 3554 | [Find Category Recommendation Pairs](https://leetcode.com/problems/find-category-recommendation-pairs/) | Hard | SQL only (no Python/JS/TS/C# version) |
| 3555 | [Smallest Subarray to Sort in Every Sliding Window](https://leetcode.com/problems/smallest-subarray-to-sort-in-every-sliding-window/) | Medium | Premium only |
| 3564 | [Seasonal Sales Analysis](https://leetcode.com/problems/seasonal-sales-analysis/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 3565 | [Sequential Grid Path Cover](https://leetcode.com/problems/sequential-grid-path-cover/) | Medium | Premium only |
| 3570 | [Find Books with No Available Copies](https://leetcode.com/problems/find-books-with-no-available-copies/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 3571 | [Find the Shortest Superstring II](https://leetcode.com/problems/find-the-shortest-superstring-ii/) | Easy | Premium only |
| 3580 | [Find Consistently Improving Employees](https://leetcode.com/problems/find-consistently-improving-employees/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 3581 | [Count Odd Letters from Number](https://leetcode.com/problems/count-odd-letters-from-number/) | Easy | Premium only |
| 3586 | [Find COVID Recovery Patients](https://leetcode.com/problems/find-covid-recovery-patients/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 3595 | [Once Twice](https://leetcode.com/problems/once-twice/) | Medium | Premium only |
| 3596 | [Minimum Cost Path with Alternating Directions I](https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-i/) | Medium | Premium only |
| 3601 | [Find Drivers with Improved Fuel Efficiency](https://leetcode.com/problems/find-drivers-with-improved-fuel-efficiency/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 3610 | [Minimum Number of Primes to Sum to Target](https://leetcode.com/problems/minimum-number-of-primes-to-sum-to-target/) | Medium | Premium only |
| 3611 | [Find Overbooked Employees](https://leetcode.com/problems/find-overbooked-employees/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 3616 | [Number of Student Replacements](https://leetcode.com/problems/number-of-student-replacements/) | Medium | Premium only |
| 3617 | [Find Students with Study Spiral Pattern](https://leetcode.com/problems/find-students-with-study-spiral-pattern/) | Hard | SQL only (no Python/JS/TS/C# version) |
| 3626 | [Find Stores with Inventory Imbalance](https://leetcode.com/problems/find-stores-with-inventory-imbalance/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 3631 | [Sort Threats by Severity and Exploitability](https://leetcode.com/problems/sort-threats-by-severity-and-exploitability/) | Medium | Premium only |
| 3632 | [Subarrays with XOR at Least K](https://leetcode.com/problems/subarrays-with-xor-at-least-k/) | Hard | Premium only |
| 3641 | [Longest Semi-Repeating Subarray](https://leetcode.com/problems/longest-semi-repeating-subarray/) | Medium | Premium only |
| 3642 | [Find Books with Polarized Opinions](https://leetcode.com/problems/find-books-with-polarized-opinions/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 3647 | [Maximum Weight in Two Bags](https://leetcode.com/problems/maximum-weight-in-two-bags/) | Medium | Premium only |
| 3656 | [Determine if a Simple Graph Exists](https://leetcode.com/problems/determine-if-a-simple-graph-exists/) | Medium | Premium only |
| 3657 | [Find Loyal Customers](https://leetcode.com/problems/find-loyal-customers/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 3662 | [Filter Characters by Frequency](https://leetcode.com/problems/filter-characters-by-frequency/) | Easy | Premium only |
| 3667 | [Sort Array By Absolute Value](https://leetcode.com/problems/sort-array-by-absolute-value/) | Easy | Premium only |
| 3672 | [Sum of Weighted Modes in Subarrays](https://leetcode.com/problems/sum-of-weighted-modes-in-subarrays/) | Medium | Premium only |
| 3673 | [Find Zombie Sessions](https://leetcode.com/problems/find-zombie-sessions/) | Hard | SQL only (no Python/JS/TS/C# version) |
| 3682 | [Minimum Index Sum of Common Elements](https://leetcode.com/problems/minimum-index-sum-of-common-elements/) | Medium | Premium only |
| 3687 | [Library Late Fee Calculator](https://leetcode.com/problems/library-late-fee-calculator/) | Easy | Premium only |
| 3696 | [Maximum Distance Between Unequal Words in Array I](https://leetcode.com/problems/maximum-distance-between-unequal-words-in-array-i/) | Easy | Premium only |
| 3705 | [Find Golden Hour Customers](https://leetcode.com/problems/find-golden-hour-customers/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 3706 | [Maximum Distance Between Unequal Words in Array II](https://leetcode.com/problems/maximum-distance-between-unequal-words-in-array-ii/) | Medium | Premium only |
| 3711 | [Maximum Transactions Without Negative Balance](https://leetcode.com/problems/maximum-transactions-without-negative-balance/) | Medium | Premium only |
| 3716 | [Find Churn Risk Customers](https://leetcode.com/problems/find-churn-risk-customers/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 3717 | [Minimum Operations to Make the Array Beautiful](https://leetcode.com/problems/minimum-operations-to-make-the-array-beautiful/) | Medium | Premium only |
| 3730 | [Maximum Calories Burnt from Jumps](https://leetcode.com/problems/maximum-calories-burnt-from-jumps/) | Medium | Premium only |
| 3735 | [Lexicographically Smallest String After Reverse II](https://leetcode.com/problems/lexicographically-smallest-string-after-reverse-ii/) | Hard | Premium only |
| 3744 | [Find Kth Character in Expanded String](https://leetcode.com/problems/find-kth-character-in-expanded-string/) | Medium | Premium only |
| 3749 | [Evaluate Valid Expressions](https://leetcode.com/problems/evaluate-valid-expressions/) | Hard | Premium only |
| 3758 | [Convert Number Words to Digits](https://leetcode.com/problems/convert-number-words-to-digits/) | Medium | Premium only |
| 3763 | [Maximum Total Sum with Threshold Constraints](https://leetcode.com/problems/maximum-total-sum-with-threshold-constraints/) | Medium | Premium only |
| 3764 | [Most Common Course Pairs](https://leetcode.com/problems/most-common-course-pairs/) | Hard | SQL only (no Python/JS/TS/C# version) |
| 3773 | [Maximum Number of Equal Length Runs](https://leetcode.com/problems/maximum-number-of-equal-length-runs/) | Medium | Premium only |
| 3778 | [Minimum Distance Excluding One Maximum Weighted Edge](https://leetcode.com/problems/minimum-distance-excluding-one-maximum-weighted-edge/) | Medium | Premium only |
| 3787 | [Find Diameter Endpoints of a Tree](https://leetcode.com/problems/find-diameter-endpoints-of-a-tree/) | Medium | Premium only |
| 3792 | [Sum of Increasing Product Blocks](https://leetcode.com/problems/sum-of-increasing-product-blocks/) | Medium | Premium only |
| 3793 | [Find Users with High Token Usage](https://leetcode.com/problems/find-users-with-high-token-usage/) | Easy | SQL only (no Python/JS/TS/C# version) |
| 3802 | [Number of Ways to Paint Sheets](https://leetcode.com/problems/number-of-ways-to-paint-sheets/) | Hard | Premium only |
| 3807 | [Minimum Cost to Repair Edges to Traverse a Graph](https://leetcode.com/problems/minimum-cost-to-repair-edges-to-traverse-a-graph/) | Medium | Premium only |
| 3808 | [Find Emotionally Consistent Users](https://leetcode.com/problems/find-emotionally-consistent-users/) | Medium | SQL only (no Python/JS/TS/C# version) |
| 3817 | [Good Indices in a Digit String](https://leetcode.com/problems/good-indices-in-a-digit-string/) | Medium | Premium only |
| 3822 | [Design Order Management System](https://leetcode.com/problems/design-order-management-system/) | Medium | Premium only |
| 3831 | [Median of a Binary Search Tree Level](https://leetcode.com/problems/median-of-a-binary-search-tree-level/) | Medium | Premium only |
| 3832 | [Find Users with Persistent Behavior Patterns](https://leetcode.com/problems/find-users-with-persistent-behavior-patterns/) | Hard | SQL only (no Python/JS/TS/C# version) |
| 3837 | [Delayed Count of Equal Elements](https://leetcode.com/problems/delayed-count-of-equal-elements/) | Medium | Premium only |
| 3846 | [Total Distance to Type a String Using One Finger](https://leetcode.com/problems/total-distance-to-type-a-string-using-one-finger/) | Medium | Premium only |
| 3851 | [Maximum Requests Without Violating the Limit](https://leetcode.com/problems/maximum-requests-without-violating-the-limit/) | Medium | Premium only |
| 3860 | [Unique Email Groups](https://leetcode.com/problems/unique-email-groups/) | Medium | Premium only |
| 3865 | [Reverse K Subarrays](https://leetcode.com/problems/reverse-k-subarrays/) | Medium | Premium only |
| 3874 | [Valid Subarrays With Exactly One Peak](https://leetcode.com/problems/valid-subarrays-with-exactly-one-peak/) | Medium | Premium only |
| 3879 | [Maximum Distinct Path Sum in a Binary Tree](https://leetcode.com/problems/maximum-distinct-path-sum-in-a-binary-tree/) | Medium | Premium only |
| 3888 | [Minimum Operations to Make All Grid Elements Equal](https://leetcode.com/problems/minimum-operations-to-make-all-grid-elements-equal/) | Hard | Premium only |
| 3893 | [Maximum Team Size with Overlapping Intervals](https://leetcode.com/problems/maximum-team-size-with-overlapping-intervals/) | Medium | Premium only |
| 3902 | [Zigzag Level Sum of Binary Tree](https://leetcode.com/problems/zigzag-level-sum-of-binary-tree/) | Medium | Premium only |
| 3907 | [Count Smaller Elements With Opposite Parity](https://leetcode.com/problems/count-smaller-elements-with-opposite-parity/) | Medium | Premium only |
| 3916 | [Number of ZigZag Arrays III](https://leetcode.com/problems/number-of-zigzag-arrays-iii/) | Hard | Premium only |
| 3929 | [Minimum Partition Score II](https://leetcode.com/problems/minimum-partition-score-ii/) | Hard | Premium only |
| 3930 | [Power Update After K-th Largest Insertion II](https://leetcode.com/problems/power-update-after-k-th-largest-insertion-ii/) | Hard | Premium only |
| 3935 | [Power Update After K-th Largest Insertion I](https://leetcode.com/problems/power-update-after-k-th-largest-insertion-i/) | Medium | Premium only |
| 3944 | [Minimum Operations to Make Array Modulo Alternating II](https://leetcode.com/problems/minimum-operations-to-make-array-modulo-alternating-ii/) | Hard | Premium only |
| 3949 | [Subtree Inversion Sum II](https://leetcode.com/problems/subtree-inversion-sum-ii/) | Hard | Premium only |
| 3958 | [Minimum Cost to Split into Ones II](https://leetcode.com/problems/minimum-cost-to-split-into-ones-ii/) | Medium | Premium only |
| 3967 | [Finish Time of Tasks II](https://leetcode.com/problems/finish-time-of-tasks-ii/) | Hard | Premium only |
| 3972 | [Valid Subarrays With Matching Sum Digits II](https://leetcode.com/problems/valid-subarrays-with-matching-sum-digits-ii/) | Hard | Premium only |
| 3973 | [Distinct Gate Paths to LCA](https://leetcode.com/problems/distinct-gate-paths-to-lca/) | Hard | Premium only |
| 3990 | [Create Grid With Exactly K Paths II](https://leetcode.com/problems/create-grid-with-exactly-k-paths-ii/) | Hard | Premium only |
| 3991 | [Sort Array Using Prefix Reversals](https://leetcode.com/problems/sort-array-using-prefix-reversals/) | Medium | Premium only |
| 4004 | [Minimum Moves to Balance Circular Array II](https://leetcode.com/problems/minimum-moves-to-balance-circular-array-ii/) | Hard | Premium only |
| 4005 | [Minimum Operations to Make Array Equal III](https://leetcode.com/problems/minimum-operations-to-make-array-equal-iii/) | Hard | Premium only |
| 4018 | [Total Sum of Interaction Cost in Tree Groups II](https://leetcode.com/problems/total-sum-of-interaction-cost-in-tree-groups-ii/) | Hard | Premium only |
| 4019 | [Merge Close Characters II](https://leetcode.com/problems/merge-close-characters-ii/) | Medium | Premium only |
| 4028 | [Minimum Operations to Make a Rotated Palindrome II](https://leetcode.com/problems/minimum-operations-to-make-a-rotated-palindrome-ii/) | Hard | Premium only |
| 4029 | [Elevator Requests IV](https://leetcode.com/problems/elevator-requests-iv/) | Hard | Premium only |
| 4042 | [Valid K-Unique Subarrays II](https://leetcode.com/problems/valid-k-unique-subarrays-ii/) | Hard | Premium only |
| 4047 | [Minimum Operations to Make XOR of All Elements Zero](https://leetcode.com/problems/minimum-operations-to-make-xor-of-all-elements-zero/) | Hard | Premium only |
| 4060 | [Count Evenly Good Integers](https://leetcode.com/problems/count-evenly-good-integers/) | Hard | Premium only |
| 4069 | [Best Time to Buy and Sell Stock with Cooldown II](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown-ii/) | Medium | Premium only |
| 4082 | [Minimum Operations to Stabilize a Binary Tree](https://leetcode.com/problems/minimum-operations-to-stabilize-a-binary-tree/) | Hard | Premium only |
| 4087 | [Maximum Subarray Sum of Fixed Length After at Most K Swaps](https://leetcode.com/problems/maximum-subarray-sum-of-fixed-length-after-at-most-k-swaps/) | Medium | Premium only |
| 4096 | [Simulate Bomb Explosions and Falling Boxes](https://leetcode.com/problems/simulate-bomb-explosions-and-falling-boxes/) | Medium | Premium only |
| 4101 | [Find All Numbers Disappeared in an Array III](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-iii/) | Medium | Premium only |
| 4110 | [Find the Maximum Length of Valid Subsequence III](https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-iii/) | Medium | Premium only |
| 4115 | [Sum of Compatible Numbers in Range II](https://leetcode.com/problems/sum-of-compatible-numbers-in-range-ii/) | Hard | Premium only |
| 4124 | [Minimum Operations to Make Mountain Array II](https://leetcode.com/problems/minimum-operations-to-make-mountain-array-ii/) | Hard | Premium only |
| 4129 | [Count K-Products in Range](https://leetcode.com/problems/count-k-products-in-range/) | Hard | Premium only |
| 4138 | [Minimum Operations to Achieve at Least K Peaks II](https://leetcode.com/problems/minimum-operations-to-achieve-at-least-k-peaks-ii/) | Hard | Premium only |
| 4143 | [Minimum Moves to Reach Target With a Pawn](https://leetcode.com/problems/minimum-moves-to-reach-target-with-a-pawn/) | Hard | Premium only |
