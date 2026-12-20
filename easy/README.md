# Easy problems

44 solved. Back to the [main index](../README.md).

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
| 101 | [Symmetric Tree](0101-symmetric-tree/solution.md) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Walk mirrored pairs of nodes with a stack |
| 104 | [Maximum Depth of Binary Tree](0104-maximum-depth-of-binary-tree/solution.md) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | BFS counting levels |
| 108 | [Convert Sorted Array to Binary Search Tree](0108-convert-sorted-array-to-binary-search-tree/solution.md) | Easy | Array, Divide and Conquer, Tree, Binary Search Tree, Binary Tree | Divide and conquer: middle element as root |
| 110 | [Balanced Binary Tree](0110-balanced-binary-tree/solution.md) | Easy | Tree, Depth-First Search, Binary Tree | Post-order DFS computing heights bottom-up, stopping at the first imbalance |
| 111 | [Minimum Depth of Binary Tree](0111-minimum-depth-of-binary-tree/solution.md) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Level-order BFS that stops at the first leaf |
| 112 | [Path Sum](0112-path-sum/solution.md) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | DFS carrying the remaining sum down to each leaf |
| 118 | [Pascal's Triangle](0118-pascals-triangle/solution.md) | Easy | Array, Dynamic Programming | Build each row from the previous one |
| 119 | [Pascal's Triangle II](0119-pascals-triangle-ii/solution.md) | Easy | Array, Dynamic Programming | One array updated in place from right to left |
| 121 | [Best Time to Buy and Sell Stock](0121-best-time-to-buy-and-sell-stock/solution.md) | Easy | Array, Dynamic Programming | One pass tracking the running minimum price |
| 125 | [Valid Palindrome](0125-valid-palindrome/solution.md) | Easy | Two Pointers, String | Two pointers skipping non-alphanumeric characters |
| 136 | [Single Number](0136-single-number/solution.md) | Easy | Array, Bit Manipulation | XOR of all elements |
| 141 | [Linked List Cycle](0141-linked-list-cycle/solution.md) | Easy | Hash Table, Linked List, Two Pointers, Floyd's Cycle Finding Algorithm | Floyd's slow and fast pointers |
| 144 | [Binary Tree Preorder Traversal](0144-binary-tree-preorder-traversal/solution.md) | Easy | Stack, Tree, Depth-First Search, Binary Tree | Iterative DFS with an explicit stack (push right, then left) |
| 145 | [Binary Tree Postorder Traversal](0145-binary-tree-postorder-traversal/solution.md) | Easy | Stack, Tree, Depth-First Search, Binary Tree | Iterative DFS with a stack and a last-visited pointer |
| 160 | [Intersection of Two Linked Lists](0160-intersection-of-two-linked-lists/solution.md) | Easy | Hash Table, Linked List, Two Pointers | Two pointers that switch lists to cancel the length difference |
| 168 | [Excel Sheet Column Title](0168-excel-sheet-column-title/solution.md) | Easy | Math, String | Bijective base-26 conversion (subtract 1 before each digit) |
| 169 | [Majority Element](0169-majority-element/solution.md) | Easy | Array, Hash Table, Divide and Conquer, Sorting, Counting, Boyer–Moore Majority Vote Algorithm | Boyer-Moore majority vote |
| 171 | [Excel Sheet Column Number](0171-excel-sheet-column-number/solution.md) | Easy | Math, String | Horner's rule in bijective base 26 |
| 190 | [Reverse Bits](0190-reverse-bits/solution.md) | Easy | Divide and Conquer, Bit Manipulation | Shift bits out of n and into the result, 32 times |
| 191 | [Number of 1 Bits](0191-number-of-1-bits/solution.md) | Easy | Divide and Conquer, Bit Manipulation | Clear the lowest set bit with n & (n - 1) until n is 0 |
| 202 | [Happy Number](0202-happy-number/solution.md) | Easy | Hash Table, Math, Two Pointers, Floyd's Cycle Finding Algorithm | Floyd's cycle detection on the digit-square sequence |
| 203 | [Remove Linked List Elements](0203-remove-linked-list-elements/solution.md) | Easy | Linked List, Recursion | Dummy head and a trailing pointer |
| 205 | [Isomorphic Strings](0205-isomorphic-strings/solution.md) | Easy | Hash Table, String | Two hash maps checking the character mapping in both directions |
| 206 | [Reverse Linked List](0206-reverse-linked-list/solution.md) | Easy | Linked List, Recursion | Iterative pointer reversal with prev/cur |
| 217 | [Contains Duplicate](0217-contains-duplicate/solution.md) | Easy | Array, Hash Table, Sorting | Hash set of values seen so far |
| 219 | [Contains Duplicate II](0219-contains-duplicate-ii/solution.md) | Easy | Array, Hash Table, Sliding Window | Hash map of each value's latest index |
