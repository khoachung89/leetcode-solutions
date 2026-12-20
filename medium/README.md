# Medium problems

30 solved. Back to the [main index](../README.md).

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
