# Medium problems

63 solved. Back to the [main index](../README.md).

| # | Title | Difficulty | Tags | Technique |
|---:|---|---|---|---|
| 2 | [Add Two Numbers](0002-add-two-numbers/solution.md) | Medium | Linked List, Math, Recursion | Digit-by-digit addition with a carry, building a new list |
| 3 | [Longest Substring Without Repeating Characters](0003-longest-substring-without-repeating-characters/solution.md) | Medium | Hash Table, String, Sliding Window | Sliding window with a last-seen index map |
| 5 | [Longest Palindromic Substring](0005-longest-palindromic-substring/solution.md) | Medium | Two Pointers, String, Dynamic Programming, Manacher | Expand around every centre (odd and even) |
| 6 | [Zigzag Conversion](0006-zigzag-conversion/solution.md) | Medium | String | Simulate the row index bouncing between top and bottom |
| 7 | [Reverse Integer](0007-reverse-integer/solution.md) | Medium | Math | Pop and push digits with an overflow check before each push |
| 8 | [String to Integer (atoi)](0008-string-to-integer-atoi/solution.md) | Medium | String | Single left-to-right scan with an overflow clamp |
| 11 | [Container With Most Water](0011-container-with-most-water/solution.md) | Medium | Array, Two Pointers, Greedy | Two pointers from both ends, always moving the shorter wall |
| 12 | [Integer to Roman](0012-integer-to-roman/solution.md) | Medium | Hash Table, Math, String | Greedy over a value table that includes the subtractive pairs |
| 15 | [3Sum](0015-3sum/solution.md) | Medium | Array, Two Pointers, Sorting | Sort, then two pointers around each anchor, skipping duplicates |
| 16 | [3Sum Closest](0016-3sum-closest/solution.md) | Medium | Array, Two Pointers, Sorting | Sort, then two pointers per anchor while tracking the nearest sum |
| 17 | [Letter Combinations of a Phone Number](0017-letter-combinations-of-a-phone-number/solution.md) | Medium | Hash Table, String, Backtracking | Backtracking: pick one letter per digit, recurse, undo |
| 18 | [4Sum](0018-4sum/solution.md) | Medium | Array, Two Pointers, Sorting | Sort, fix two values, two pointers for the rest, skipping duplicates |
| 19 | [Remove Nth Node From End of List](0019-remove-nth-node-from-end-of-list/solution.md) | Medium | Linked List, Two Pointers | Fast and slow pointers n apart, with a dummy head |
| 22 | [Generate Parentheses](0022-generate-parentheses/solution.md) | Medium | String, Dynamic Programming, Backtracking, Bracket Sequences | Backtracking with open/close counters that only build valid prefixes |
| 24 | [Swap Nodes in Pairs](0024-swap-nodes-in-pairs/solution.md) | Medium | Linked List, Recursion | Iterative pointer rewiring of each pair behind a dummy head |
| 29 | [Divide Two Integers](0029-divide-two-integers/solution.md) | Medium | Math, Bit Manipulation | Repeated doubling of the divisor, computed in negative numbers to avoid overflow |
| 31 | [Next Permutation](0031-next-permutation/solution.md) | Medium | Array, Two Pointers | Find the rightmost ascent, swap with its successor, reverse the suffix |
| 33 | [Search in Rotated Sorted Array](0033-search-in-rotated-sorted-array/solution.md) | Medium | Array, Binary Search | Binary search that keeps the half which is still sorted |
| 34 | [Find First and Last Position of Element in Sorted Array](0034-find-first-and-last-position-of-element-in-sorted-array/solution.md) | Medium | Array, Binary Search | Two lower-bound binary searches (target and target + 1) |
| 36 | [Valid Sudoku](0036-valid-sudoku/solution.md) | Medium | Array, Hash Table, Matrix | One pass with seen-sets (bitmasks) per row, column and box |
| 38 | [Count and Say](0038-count-and-say/solution.md) | Medium | String | Iterative run-length encoding of the previous term |
| 39 | [Combination Sum](0039-combination-sum/solution.md) | Medium | Array, Backtracking | Backtracking over sorted candidates, reusing the current index |
| 40 | [Combination Sum II](0040-combination-sum-ii/solution.md) | Medium | Array, Backtracking | Backtracking over sorted input, skipping equal values at the same depth |
| 43 | [Multiply Strings](0043-multiply-strings/solution.md) | Medium | Math, String, Simulation | Grade-school multiplication into an array of m + n digit positions |
| 45 | [Jump Game II](0045-jump-game-ii/solution.md) | Medium | Array, Dynamic Programming, Greedy | Greedy level-by-level BFS over reachable index windows |
| 46 | [Permutations](0046-permutations/solution.md) | Medium | Array, Backtracking | Backtracking with a used[] flag per position |
| 47 | [Permutations II](0047-permutations-ii/solution.md) | Medium | Array, Backtracking, Sorting | Sort, then backtrack using equal values only in index order |
| 48 | [Rotate Image](0048-rotate-image/solution.md) | Medium | Array, Math, Matrix | Transpose, then reverse each row (in place) |
| 49 | [Group Anagrams](0049-group-anagrams/solution.md) | Medium | Array, Hash Table, String, Sorting | Hash map keyed by each word's sorted letters |
| 50 | [Pow(x, n)](0050-powx-n/solution.md) | Medium | Math, Recursion | Binary exponentiation (repeated squaring), negative n via 1/x |
| 53 | [Maximum Subarray](0053-maximum-subarray/solution.md) | Medium | Array, Divide and Conquer, Dynamic Programming | Kadane's algorithm: best sum of a run ending at each index |
| 54 | [Spiral Matrix](0054-spiral-matrix/solution.md) | Medium | Array, Matrix, Simulation | Walk the outer ring with four shrinking boundaries |
| 55 | [Jump Game](0055-jump-game/solution.md) | Medium | Array, Dynamic Programming, Greedy | Greedy scan tracking the farthest reachable index |
| 56 | [Merge Intervals](0056-merge-intervals/solution.md) | Medium | Array, Sorting, Quicksort | Sort by start, then extend or open a new interval in one sweep |
| 57 | [Insert Interval](0057-insert-interval/solution.md) | Medium | Array | Three-phase linear scan: copy before, absorb overlaps, copy after |
| 59 | [Spiral Matrix II](0059-spiral-matrix-ii/solution.md) | Medium | Array, Matrix, Simulation | Fill ring by ring with four shrinking boundaries |
| 61 | [Rotate List](0061-rotate-list/solution.md) | Medium | Linked List, Two Pointers | Measure length, reduce k mod length, cut at the new tail and relink |
| 62 | [Unique Paths](0062-unique-paths/solution.md) | Medium | Math, Dynamic Programming, Combinatorics | Grid DP with a single rolling row: paths = from above + from the left |
| 63 | [Unique Paths II](0063-unique-paths-ii/solution.md) | Medium | Array, Dynamic Programming, Matrix | Grid DP over one rolling row; blocked cells reset to zero |
| 64 | [Minimum Path Sum](0064-minimum-path-sum/solution.md) | Medium | Array, Dynamic Programming, Matrix | Grid DP over one rolling row: min of top and left plus the cell |
| 67 | [Add Binary](0067-add-binary/solution.md) | Medium | Math, String, Bit Manipulation, Simulation | Column addition from the right with a carry bit |
| 71 | [Simplify Path](0071-simplify-path/solution.md) | Medium | String, Stack | Split on slashes and keep a stack of directory names |
| 72 | [Edit Distance](0072-edit-distance/solution.md) | Medium | String, Dynamic Programming | Levenshtein DP over prefixes, one rolling row |
| 73 | [Set Matrix Zeroes](0073-set-matrix-zeroes/solution.md) | Medium | Array, Hash Table, Matrix | First row and column as zero markers (O(1) extra space) |
| 74 | [Search a 2D Matrix](0074-search-a-2d-matrix/solution.md) | Medium | Array, Binary Search, Matrix | Binary search over the matrix read as one flat sorted array |
| 75 | [Sort Colors](0075-sort-colors/solution.md) | Medium | Array, Two Pointers, Sorting, Quicksort, Bubble Sort | Dutch national flag: three-way partition in one pass |
| 77 | [Combinations](0077-combinations/solution.md) | Medium | Backtracking | Backtracking over increasing numbers, pruned when too few remain |
| 78 | [Subsets](0078-subsets/solution.md) | Medium | Array, Backtracking, Bit Manipulation | Iterative doubling: copy every subset so far and add the next number |
| 79 | [Word Search](0079-word-search/solution.md) | Medium | Array, String, Backtracking, Depth-First Search, Matrix | DFS backtracking from every cell, marking cells on the current path |
| 80 | [Remove Duplicates from Sorted Array II](0080-remove-duplicates-from-sorted-array-ii/solution.md) | Medium | Array, Two Pointers | Read/write pointers: keep a value unless it equals the one two slots back |
| 81 | [Search in Rotated Sorted Array II](0081-search-in-rotated-sorted-array-ii/solution.md) | Medium | Array, Binary Search | Binary search on the sorted half, shrinking both ends when duplicates hide it |
| 82 | [Remove Duplicates from Sorted List II](0082-remove-duplicates-from-sorted-list-ii/solution.md) | Medium | Linked List, Two Pointers | Dummy head; unlink whole runs of repeated values |
| 86 | [Partition List](0086-partition-list/solution.md) | Medium | Linked List, Two Pointers | Split into two dummy-headed lists (< x and >= x), then join them |
| 89 | [Gray Code](0089-gray-code/solution.md) | Medium | Math, Backtracking, Bit Manipulation | Reflected binary code: the i-th value is i XOR (i >> 1) |
| 90 | [Subsets II](0090-subsets-ii/solution.md) | Medium | Array, Backtracking, Bit Manipulation | Sort, then backtrack, skipping a repeated value at the same depth |
| 91 | [Decode Ways](0091-decode-ways/solution.md) | Medium | String, Dynamic Programming | Fibonacci-style DP over one- and two-digit endings |
| 92 | [Reverse Linked List II](0092-reverse-linked-list-ii/solution.md) | Medium | Linked List | Dummy head, then repeatedly move the next node to the front of the section |
| 93 | [Restore IP Addresses](0093-restore-ip-addresses/solution.md) | Medium | String, Backtracking | Backtrack over four 1-3 digit parts, pruning by remaining length |
| 95 | [Unique Binary Search Trees II](0095-unique-binary-search-trees-ii/solution.md) | Medium | Dynamic Programming, Backtracking, Tree, Binary Search Tree, Binary Tree | Pick each root, combine all left and right subtrees of each value range (memoized) |
| 96 | [Unique Binary Search Trees](0096-unique-binary-search-trees/solution.md) | Medium | Math, Dynamic Programming, Tree, Binary Search Tree, Binary Tree | Catalan-number DP: sum over the root of left count times right count |
| 97 | [Interleaving String](0097-interleaving-string/solution.md) | Medium | String, Dynamic Programming | 2D prefix DP (rolled into one row): last char of s3 comes from s1 or s2 |
| 98 | [Validate Binary Search Tree](0098-validate-binary-search-tree/solution.md) | Medium | Tree, Depth-First Search, Binary Search Tree, Binary Tree | DFS passing down the open (low, high) interval each node must fit in |
| 99 | [Recover Binary Search Tree](0099-recover-binary-search-tree/solution.md) | Medium | Tree, Depth-First Search, Binary Search Tree, Binary Tree | Morris in-order walk finds the two inversions, then swap the values |
