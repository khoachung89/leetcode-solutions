# Hard problems

19 solved. Back to the [main index](../README.md).

| # | Title | Difficulty | Tags | Technique |
|---:|---|---|---|---|
| 4 | [Median of Two Sorted Arrays](0004-median-of-two-sorted-arrays/solution.md) | Hard | Array, Binary Search, Divide and Conquer | Binary search for the partition point on the shorter array |
| 10 | [Regular Expression Matching](0010-regular-expression-matching/solution.md) | Hard | String, Dynamic Programming, Recursion | Bottom-up DP over suffixes of the string and the pattern |
| 23 | [Merge k Sorted Lists](0023-merge-k-sorted-lists/solution.md) | Hard | Linked List, Divide and Conquer, Heap (Priority Queue), Merge Sort, Tournament Sort | Divide and conquer: merge lists in pairs, doubling the gap each round |
| 25 | [Reverse Nodes in k-Group](0025-reverse-nodes-in-k-group/solution.md) | Hard | Linked List, Recursion | Check k nodes ahead, reverse that group in place, reconnect, repeat |
| 30 | [Substring with Concatenation of All Words](0030-substring-with-concatenation-of-all-words/solution.md) | Hard | Hash Table, String, Sliding Window | Word-sized sliding window with count maps, one pass per offset |
| 32 | [Longest Valid Parentheses](0032-longest-valid-parentheses/solution.md) | Hard | String, Dynamic Programming, Stack, Bracket Sequences | Stack of indices with a sentinel marking the last unmatched position |
| 37 | [Sudoku Solver](0037-sudoku-solver/solution.md) | Hard | Array, Hash Table, Backtracking, Matrix, Algorithm X, Dancing Links | Backtracking with bitmask candidates, filling the most constrained cell first |
| 41 | [First Missing Positive](0041-first-missing-positive/solution.md) | Hard | Array, Hash Table | In-place cyclic placement: value v goes to index v - 1 |
| 42 | [Trapping Rain Water](0042-trapping-rain-water/solution.md) | Hard | Array, Two Pointers, Dynamic Programming, Stack, Monotonic Stack | Two pointers moving in from the lower wall, tracking running maxima |
| 44 | [Wildcard Matching](0044-wildcard-matching/solution.md) | Hard | String, Dynamic Programming, Greedy, Recursion | Greedy two pointers, backtracking only to the most recent '*' |
| 51 | [N-Queens](0051-n-queens/solution.md) | Hard | Array, Backtracking, Algorithm X | Row-by-row backtracking with column and diagonal occupancy sets |
| 52 | [N-Queens II](0052-n-queens-ii/solution.md) | Hard | Backtracking, Algorithm X | Row-by-row backtracking with bitmasks for attacked columns and diagonals |
| 60 | [Permutation Sequence](0060-permutation-sequence/solution.md) | Hard | Math, Recursion | Factorial number system: pick each digit by dividing the rank by (n-1)! |
| 65 | [Valid Number](0065-valid-number/solution.md) | Hard | String | Single scan with flags for digit, dot and exponent |
| 68 | [Text Justification](0068-text-justification/solution.md) | Hard | Array, String, Simulation | Greedy line packing, then spread spaces with divmod (extra to the left) |
| 76 | [Minimum Window Substring](0076-minimum-window-substring/solution.md) | Hard | Hash Table, String, Sliding Window | Sliding window with a need-count table and a missing counter |
| 84 | [Largest Rectangle in Histogram](0084-largest-rectangle-in-histogram/solution.md) | Hard | Array, Stack, Monotonic Stack, Range Minimum/Maximum Query | Increasing monotonic stack; each popped bar's width runs between its smaller neighbours |
| 85 | [Maximal Rectangle](0085-maximal-rectangle/solution.md) | Hard | Array, Dynamic Programming, Stack, Matrix, Monotonic Stack | Row-by-row column heights, then largest rectangle in a histogram per row |
| 87 | [Scramble String](0087-scramble-string/solution.md) | Hard | String, Dynamic Programming | Interval DP over (length, start in s1, start in s2), trying every split kept or swapped |
