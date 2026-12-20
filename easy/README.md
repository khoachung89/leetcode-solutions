# Easy problems

18 solved. Back to the [main index](../README.md).

| # | Title | Difficulty | Tags | Technique |
|---:|---|---|---|---|
| 1 | [Two Sum](0001-two-sum/solution.md) | Easy | Array, Hash Table | One pass with a hash map from value to index |
| 9 | [Palindrome Number](0009-palindrome-number/solution.md) | Easy | Math | Reverse the second half of the digits and compare |
| 13 | [Roman to Integer](0013-roman-to-integer/solution.md) | Easy | Hash Table, Math, String | Add each symbol, subtract it when a larger symbol follows |
| 14 | [Longest Common Prefix](0014-longest-common-prefix/solution.md) | Easy | Array, String, Trie | Vertical scan, column by column against the first word |
| 20 | [Valid Parentheses](0020-valid-parentheses/solution.md) | Easy | String, Stack, Bracket Sequences | Stack of open brackets, matched against each closer |
| 21 | [Merge Two Sorted Lists](0021-merge-two-sorted-lists/solution.md) | Easy | Linked List, Recursion | Splice the smaller head onto a dummy-headed tail, then attach the rest |
| 26 | [Remove Duplicates from Sorted Array](0026-remove-duplicates-from-sorted-array/solution.md) | Easy | Array, Two Pointers | Read/write pointers: copy each new value to the write position |
| 27 | [Remove Element](0027-remove-element/solution.md) | Easy | Array, Two Pointers | Read/write two pointers, compacting kept values to the front |
| 28 | [Find the Index of the First Occurrence in a String](0028-find-the-index-of-the-first-occurrence-in-a-string/solution.md) | Easy | Two Pointers, String, String Matching, Z Algorithm, Knuth–Morris–Pratt Algorithm, Boyer–Moore String-Search Algorithm | Knuth–Morris–Pratt with a prefix-function (LPS) table |
| 35 | [Search Insert Position](0035-search-insert-position/solution.md) | Easy | Array, Binary Search | Lower-bound binary search for the first value >= target |
| 58 | [Length of Last Word](0058-length-of-last-word/solution.md) | Easy | String | Scan from the end: skip trailing spaces, then count letters |
| 66 | [Plus One](0066-plus-one/solution.md) | Easy | Array, Math | Carry from the last digit; all nines grow by one digit |
| 69 | [Sqrt(x)](0069-sqrtx/solution.md) | Easy | Math, Binary Search, Newton's Method | Binary search for the largest r with r * r <= x |
| 70 | [Climbing Stairs](0070-climbing-stairs/solution.md) | Easy | Math, Dynamic Programming, Memoization | Fibonacci recurrence with two rolling variables |
| 83 | [Remove Duplicates from Sorted List](0083-remove-duplicates-from-sorted-list/solution.md) | Easy | Linked List | Single pass, unlinking a node when it repeats its predecessor |
| 88 | [Merge Sorted Array](0088-merge-sorted-array/solution.md) | Easy | Array, Two Pointers, Sorting | Three pointers filling nums1 from the back |
| 94 | [Binary Tree Inorder Traversal](0094-binary-tree-inorder-traversal/solution.md) | Easy | Stack, Tree, Depth-First Search, Binary Tree | Iterative in-order walk with an explicit stack of left spines |
| 100 | [Same Tree](0100-same-tree/solution.md) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Walk both trees in lockstep, comparing paired nodes |
