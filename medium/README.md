# Medium problems

1640 solved. Back to the [main index](../README.md).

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
| 102 | [Binary Tree Level Order Traversal](0102-binary-tree-level-order-traversal/solution.md) | Medium | Tree, Breadth-First Search, Binary Tree | BFS one level at a time |
| 103 | [Binary Tree Zigzag Level Order Traversal](0103-binary-tree-zigzag-level-order-traversal/solution.md) | Medium | Tree, Breadth-First Search, Binary Tree | BFS by levels, reversing every other level's values |
| 105 | [Construct Binary Tree from Preorder and Inorder Traversal](0105-construct-binary-tree-from-preorder-and-inorder-traversal/solution.md) | Medium | Array, Hash Table, Divide and Conquer, Tree, Binary Tree | Divide and conquer on index ranges with a value-to-inorder-index map |
| 106 | [Construct Binary Tree from Inorder and Postorder Traversal](0106-construct-binary-tree-from-inorder-and-postorder-traversal/solution.md) | Medium | Array, Hash Table, Divide and Conquer, Tree, Binary Tree | Divide and conquer on index ranges with a value-to-inorder-index map |
| 107 | [Binary Tree Level Order Traversal II](0107-binary-tree-level-order-traversal-ii/solution.md) | Medium | Tree, Breadth-First Search, Binary Tree | BFS by levels, then reverse the list of levels |
| 109 | [Convert Sorted List to Binary Search Tree](0109-convert-sorted-list-to-binary-search-tree/solution.md) | Medium | Linked List, Divide and Conquer, Tree, Binary Search Tree, Binary Tree | Inorder simulation: build the tree by position while walking the list once |
| 113 | [Path Sum II](0113-path-sum-ii/solution.md) | Medium | Backtracking, Tree, Depth-First Search, Binary Tree | DFS backtracking with one shared path list |
| 114 | [Flatten Binary Tree to Linked List](0114-flatten-binary-tree-to-linked-list/solution.md) | Medium | Linked List, Stack, Tree, Depth-First Search, Binary Tree | Morris-style rewiring: splice the left subtree in before the right one |
| 116 | [Populating Next Right Pointers in Each Node](0116-populating-next-right-pointers-in-each-node/solution.md) | Medium | Linked List, Tree, Depth-First Search, Breadth-First Search, Binary Tree | Level walk over next pointers already set, O(1) space |
| 117 | [Populating Next Right Pointers in Each Node II](0117-populating-next-right-pointers-in-each-node-ii/solution.md) | Medium | Linked List, Tree, Depth-First Search, Breadth-First Search, Binary Tree | Level walk over next pointers, building the next level behind a dummy head |
| 120 | [Triangle](0120-triangle/solution.md) | Medium | Array, Dynamic Programming | Bottom-up DP from the last row, one row of memory |
| 122 | [Best Time to Buy and Sell Stock II](0122-best-time-to-buy-and-sell-stock-ii/solution.md) | Medium | Array, Dynamic Programming, Greedy | Greedy: sum every positive day-to-day difference |
| 128 | [Longest Consecutive Sequence](0128-longest-consecutive-sequence/solution.md) | Medium | Array, Hash Table, Union-Find | Hash set, counting runs only from their smallest value |
| 129 | [Sum Root to Leaf Numbers](0129-sum-root-to-leaf-numbers/solution.md) | Medium | Tree, Depth-First Search, Binary Tree | DFS carrying the number built so far (value * 10 + digit) |
| 130 | [Surrounded Regions](0130-surrounded-regions/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix | Flood fill from the border, then flip what was not reached |
| 131 | [Palindrome Partitioning](0131-palindrome-partitioning/solution.md) | Medium | String, Dynamic Programming, Backtracking | Backtracking over cut points with a precomputed palindrome table |
| 133 | [Clone Graph](0133-clone-graph/solution.md) | Medium | Hash Table, Depth-First Search, Breadth-First Search, Graph Theory | BFS with an original-to-copy hash map |
| 134 | [Gas Station](0134-gas-station/solution.md) | Medium | Array, Greedy | Greedy single pass: reset the start when the tank goes negative |
| 137 | [Single Number II](0137-single-number-ii/solution.md) | Medium | Array, Bit Manipulation | Per-bit counting modulo 3 with two bit masks |
| 138 | [Copy List with Random Pointer](0138-copy-list-with-random-pointer/solution.md) | Medium | Hash Table, Linked List | Interleave copies with originals, then split (O(1) extra space) |
| 139 | [Word Break](0139-word-break/solution.md) | Medium | Array, Hash Table, String, Dynamic Programming, Trie, Memoization, Brute-Force Search | Prefix DP over end positions, trying each word length |
| 142 | [Linked List Cycle II](0142-linked-list-cycle-ii/solution.md) | Medium | Hash Table, Linked List, Two Pointers, Floyd's Cycle Finding Algorithm | Floyd's cycle detection, then a second walk from the head to the entry |
| 143 | [Reorder List](0143-reorder-list/solution.md) | Medium | Linked List, Two Pointers, Stack, Recursion | Find the middle, reverse the second half, merge alternately |
| 146 | [LRU Cache](0146-lru-cache/solution.md) | Medium | Hash Table, Linked List, Design, Doubly-Linked List | Hash map plus doubly linked list ordered by recency |
| 147 | [Insertion Sort List](0147-insertion-sort-list/solution.md) | Medium | Linked List, Sorting | Insertion sort with a dummy head and a sorted-tail shortcut |
| 148 | [Sort List](0148-sort-list/solution.md) | Medium | Linked List, Two Pointers, Divide and Conquer, Sorting, Merge Sort | Bottom-up merge sort on the list (O(1) extra space) |
| 150 | [Evaluate Reverse Polish Notation](0150-evaluate-reverse-polish-notation/solution.md) | Medium | Array, Math, Stack | Operand stack: pop two on each operator |
| 151 | [Reverse Words in a String](0151-reverse-words-in-a-string/solution.md) | Medium | Two Pointers, String | Scan from the right, cutting out each word with two pointers |
| 152 | [Maximum Product Subarray](0152-maximum-product-subarray/solution.md) | Medium | Array, Dynamic Programming | DP tracking both the largest and smallest product ending here |
| 153 | [Find Minimum in Rotated Sorted Array](0153-find-minimum-in-rotated-sorted-array/solution.md) | Medium | Array, Binary Search | Binary search comparing the middle with the right end |
| 155 | [Min Stack](0155-min-stack/solution.md) | Medium | Stack, Design | Stack of (value, running minimum) pairs |
| 162 | [Find Peak Element](0162-find-peak-element/solution.md) | Medium | Array, Binary Search | Binary search on the slope (compare mid with mid + 1) |
| 164 | [Maximum Gap](0164-maximum-gap/solution.md) | Medium | Array, Sorting, Bucket Sort, Radix Sort, Pigeonhole Principle | Pigeonhole buckets keeping only each bucket's min and max |
| 165 | [Compare Version Numbers](0165-compare-version-numbers/solution.md) | Medium | Two Pointers, String | Two pointers parsing one revision at a time |
| 166 | [Fraction to Recurring Decimal](0166-fraction-to-recurring-decimal/solution.md) | Medium | Hash Table, Math, String | Long division, remembering where each remainder first appeared |
| 167 | [Two Sum II - Input Array Is Sorted](0167-two-sum-ii-input-array-is-sorted/solution.md) | Medium | Array, Two Pointers, Binary Search | Two pointers moving inward from both ends |
| 172 | [Factorial Trailing Zeroes](0172-factorial-trailing-zeroes/solution.md) | Medium | Math | Count factors of 5 (Legendre's formula) |
| 173 | [Binary Search Tree Iterator](0173-binary-search-tree-iterator/solution.md) | Medium | Stack, Tree, Design, Binary Search Tree, Binary Tree, Iterator | Controlled in-order traversal with an explicit stack |
| 179 | [Largest Number](0179-largest-number/solution.md) | Medium | Array, String, Greedy, Sorting | Sort by the concatenation comparator a+b vs b+a |
| 187 | [Repeated DNA Sequences](0187-repeated-dna-sequences/solution.md) | Medium | Hash Table, String, Bit Manipulation, Sliding Window, Rolling Hash, Hash Function, Z Algorithm, Boyer–Moore String-Search Algorithm | Sliding window with a 2-bit rolling encoding and hash sets |
| 189 | [Rotate Array](0189-rotate-array/solution.md) | Medium | Array, Math, Two Pointers | Three reversals in place |
| 198 | [House Robber](0198-house-robber/solution.md) | Medium | Array, Dynamic Programming | Bottom-up DP keeping only the last two best totals |
| 199 | [Binary Tree Right Side View](0199-binary-tree-right-side-view/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Binary Tree | BFS by level, keeping the last node of each level |
| 200 | [Number of Islands](0200-number-of-islands/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix | Flood fill (iterative DFS) that sinks each island when first found |
| 201 | [Bitwise AND of Numbers Range](0201-bitwise-and-of-numbers-range/solution.md) | Medium | Bit Manipulation | Common binary prefix of the two bounds |
| 204 | [Count Primes](0204-count-primes/solution.md) | Medium | Array, Math, Enumeration, Number Theory, Primality Test, Sieve Theory, Prime Number Sieve | Sieve of Eratosthenes starting each prime's sweep at its square |
| 207 | [Course Schedule](0207-course-schedule/solution.md) | Medium | Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Directed Acyclic Graph | Kahn's topological sort (BFS on in-degrees) |
| 208 | [Implement Trie (Prefix Tree)](0208-implement-trie-prefix-tree/solution.md) | Medium | Hash Table, String, Design, Trie | Trie of child links with an end-of-word flag |
| 209 | [Minimum Size Subarray Sum](0209-minimum-size-subarray-sum/solution.md) | Medium | Array, Binary Search, Sliding Window, Prefix Sum | Variable-size sliding window |
| 210 | [Course Schedule II](0210-course-schedule-ii/solution.md) | Medium | Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort | Kahn's topological sort (BFS on in-degrees) |
| 211 | [Design Add and Search Words Data Structure](0211-design-add-and-search-words-data-structure/solution.md) | Medium | String, Depth-First Search, Design, Trie | Trie with depth-first search branching on wildcards |
| 213 | [House Robber II](0213-house-robber-ii/solution.md) | Medium | Array, Dynamic Programming | Linear house-robber DP run twice, excluding the first or the last house |
| 215 | [Kth Largest Element in an Array](0215-kth-largest-element-in-an-array/solution.md) | Medium | Array, Divide and Conquer, Sorting, Heap (Priority Queue), Quickselect | Quickselect with a random pivot and three-way partition |
| 216 | [Combination Sum III](0216-combination-sum-iii/solution.md) | Medium | Array, Backtracking | Backtracking over increasing digits with sum pruning |
| 221 | [Maximal Square](0221-maximal-square/solution.md) | Medium | Array, Dynamic Programming, Matrix | Bottom-up DP on the square ending at each cell, one rolling row |
| 222 | [Count Complete Tree Nodes](0222-count-complete-tree-nodes/solution.md) | Medium | Binary Search, Bit Manipulation, Tree, Binary Tree | Compare subtree heights to skip a perfect half at each level |
| 223 | [Rectangle Area](0223-rectangle-area/solution.md) | Medium | Math, Geometry | Inclusion-exclusion with the clamped overlap rectangle |
| 227 | [Basic Calculator II](0227-basic-calculator-ii/solution.md) | Medium | Math, String, Stack | One pass keeping the pending term instead of a stack |
| 229 | [Majority Element II](0229-majority-element-ii/solution.md) | Medium | Array, Hash Table, Sorting, Counting, Boyer–Moore Majority Vote Algorithm | Boyer-Moore voting with two candidates, then a verification pass |
| 230 | [Kth Smallest Element in a BST](0230-kth-smallest-element-in-a-bst/solution.md) | Medium | Tree, Depth-First Search, Binary Search Tree, Binary Tree | Iterative in-order traversal stopping at the k-th node |
| 235 | [Lowest Common Ancestor of a Binary Search Tree](0235-lowest-common-ancestor-of-a-binary-search-tree/solution.md) | Medium | Tree, Depth-First Search, Binary Search Tree, Binary Tree, Binary Lifting, Lowest Common Ancestor | Walk down from the root until p and q fall on different sides |
| 236 | [Lowest Common Ancestor of a Binary Tree](0236-lowest-common-ancestor-of-a-binary-tree/solution.md) | Medium | Tree, Depth-First Search, Binary Tree, Binary Lifting, Lowest Common Ancestor | Parent map from an iterative DFS, then intersect the ancestor chains |
| 237 | [Delete Node in a Linked List](0237-delete-node-in-a-linked-list/solution.md) | Medium | Linked List | Copy the next node's value, then unlink the next node |
| 238 | [Product of Array Except Self](0238-product-of-array-except-self/solution.md) | Medium | Array, Prefix Sum | Prefix and suffix products in two passes, no division |
| 240 | [Search a 2D Matrix II](0240-search-a-2d-matrix-ii/solution.md) | Medium | Array, Binary Search, Divide and Conquer, Matrix | Staircase search from the top-right corner |
| 241 | [Different Ways to Add Parentheses](0241-different-ways-to-add-parentheses/solution.md) | Medium | Math, String, Dynamic Programming, Recursion, Memoization, Bracket Sequences | Divide at each operator as the last one applied, memoised on token ranges |
| 260 | [Single Number III](0260-single-number-iii/solution.md) | Medium | Array, Bit Manipulation | XOR, then split by the lowest differing bit |
| 264 | [Ugly Number II](0264-ugly-number-ii/solution.md) | Medium | Hash Table, Math, Dynamic Programming, Heap (Priority Queue) | DP with three pointers merging the x2, x3, x5 sequences |
| 274 | [H-Index](0274-h-index/solution.md) | Medium | Array, Sorting, Counting Sort | Counting sort with counts capped at n |
| 275 | [H-Index II](0275-h-index-ii/solution.md) | Medium | Array, Binary Search | Binary search for the first i with citations[i] >= n - i |
| 279 | [Perfect Squares](0279-perfect-squares/solution.md) | Medium | Math, Dynamic Programming, Breadth-First Search, Knapsack Problem, Complete Knapsack | Bottom-up DP (complete knapsack over square numbers) |
| 284 | [Peeking Iterator](0284-peeking-iterator/solution.md) | Medium | Array, Design, Iterator | Read one item ahead into a buffer |
| 287 | [Find the Duplicate Number](0287-find-the-duplicate-number/solution.md) | Medium | Array, Two Pointers, Binary Search, Bit Manipulation, Pigeonhole Principle, Floyd's Cycle Finding Algorithm | Floyd's cycle detection on index -> value links |
| 289 | [Game of Life](0289-game-of-life/solution.md) | Medium | Array, Matrix, Simulation | In-place simulation storing the next state in a second bit |
| 299 | [Bulls and Cows](0299-bulls-and-cows/solution.md) | Medium | Hash Table, String, Counting | One pass with a signed digit balance |
| 300 | [Longest Increasing Subsequence](0300-longest-increasing-subsequence/solution.md) | Medium | Array, Binary Search, Dynamic Programming, Longest Increasing Subsequence | Patience sorting: smallest tails plus binary search |
| 304 | [Range Sum Query 2D - Immutable](0304-range-sum-query-2d-immutable/solution.md) | Medium | Array, Design, Matrix, Prefix Sum | 2D prefix sums with inclusion-exclusion |
| 306 | [Additive Number](0306-additive-number/solution.md) | Medium | String, Backtracking | Try every length of the first two numbers, then the sequence is forced |
| 307 | [Range Sum Query - Mutable](0307-range-sum-query-mutable/solution.md) | Medium | Array, Divide and Conquer, Design, Binary Indexed Tree, Segment Tree, Sqrt Decomposition | Fenwick tree (binary indexed tree) for point update and prefix sum |
| 309 | [Best Time to Buy and Sell Stock with Cooldown](0309-best-time-to-buy-and-sell-stock-with-cooldown/solution.md) | Medium | Array, Dynamic Programming | State-machine DP (hold, sold, rest) |
| 310 | [Minimum Height Trees](0310-minimum-height-trees/solution.md) | Medium | Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort | Trim leaves layer by layer (topological peeling) to reach the centre |
| 313 | [Super Ugly Number](0313-super-ugly-number/solution.md) | Medium | Array, Math, Dynamic Programming | One pointer per prime merging the sorted multiples (k-way merge DP) |
| 316 | [Remove Duplicate Letters](0316-remove-duplicate-letters/solution.md) | Medium | String, Stack, Greedy, Monotonic Stack | Greedy monotonic stack using each letter's last occurrence |
| 318 | [Maximum Product of Word Lengths](0318-maximum-product-of-word-lengths/solution.md) | Medium | Array, String, Bit Manipulation | 26-bit letter masks; disjoint words have AND equal to 0 |
| 319 | [Bulb Switcher](0319-bulb-switcher/solution.md) | Medium | Math, Brainteaser | Count perfect squares: answer is the integer square root of n |
| 322 | [Coin Change](0322-coin-change/solution.md) | Medium | Array, Dynamic Programming, Breadth-First Search, Knapsack Problem, Complete Knapsack | Bottom-up DP over amounts (unbounded knapsack) |
| 324 | [Wiggle Sort II](0324-wiggle-sort-ii/solution.md) | Medium | Array, Divide and Conquer, Greedy, Sorting, Quickselect | Sort, then interleave both halves in reverse |
| 328 | [Odd Even Linked List](0328-odd-even-linked-list/solution.md) | Medium | Linked List | Two interleaved chains, then link odd tail to even head |
| 331 | [Verify Preorder Serialization of a Binary Tree](0331-verify-preorder-serialization-of-a-binary-tree/solution.md) | Medium | String, Stack, Tree, Binary Tree | Count open child slots |
| 334 | [Increasing Triplet Subsequence](0334-increasing-triplet-subsequence/solution.md) | Medium | Array, Greedy, Longest Increasing Subsequence | Greedy: track smallest first and second |
| 337 | [House Robber III](0337-house-robber-iii/solution.md) | Medium | Dynamic Programming, Tree, Depth-First Search, Binary Tree, DP on Trees | Post-order tree DP returning (take, skip) per node |
| 341 | [Flatten Nested List Iterator](0341-flatten-nested-list-iterator/solution.md) | Medium | Stack, Tree, Depth-First Search, Design, Queue, Iterator | Lazy DFS with an explicit stack of (list, index) frames |
| 343 | [Integer Break](0343-integer-break/solution.md) | Medium | Math, Dynamic Programming | Greedy split into as many 3s as possible (derived from the DP) |
| 347 | [Top K Frequent Elements](0347-top-k-frequent-elements/solution.md) | Medium | Array, Hash Table, Divide and Conquer, Sorting, Heap (Priority Queue), Bucket Sort, Counting, Quickselect | Count with a hash map, then bucket sort by frequency |
| 355 | [Design Twitter](0355-design-twitter/solution.md) | Medium | Hash Table, Linked List, Design, Heap (Priority Queue) | Per-user timestamped tweet lists merged with a max-heap (k-way merge) |
| 357 | [Count Numbers with Unique Digits](0357-count-numbers-with-unique-digits/solution.md) | Medium | Math, Dynamic Programming, Backtracking | Counting by length: 9 * 9 * 8 * ... per number of digits |
| 365 | [Water and Jug Problem](0365-water-and-jug-problem/solution.md) | Medium | Math, Depth-First Search, Breadth-First Search, Bézout's Lemma, Euclidean Algorithm, Greatest Common Divisor, Extended Euclidean Algorithm | Bézout's lemma: target must be a multiple of gcd and fit in both jugs |
| 368 | [Largest Divisible Subset](0368-largest-divisible-subset/solution.md) | Medium | Array, Math, Dynamic Programming, Sorting | Sort + LIS-style DP with parent pointers |
| 371 | [Sum of Two Integers](0371-sum-of-two-integers/solution.md) | Medium | Math, Bit Manipulation | XOR for the sum, AND-shift for the carry |
| 372 | [Super Pow](0372-super-pow/solution.md) | Medium | Math, Divide and Conquer, Euler's Totient Function, Euler's Theorem | Modular exponentiation digit by digit (Horner on the exponent) |
| 373 | [Find K Pairs with Smallest Sums](0373-find-k-pairs-with-smallest-sums/solution.md) | Medium | Array, Heap (Priority Queue) | K-way merge with a min-heap |
| 375 | [Guess Number Higher or Lower II](0375-guess-number-higher-or-lower-ii/solution.md) | Medium | Math, Dynamic Programming, Minimax, Game Theory | Interval DP with minimax |
| 376 | [Wiggle Subsequence](0376-wiggle-subsequence/solution.md) | Medium | Array, Dynamic Programming, Greedy | Two-state DP (last step up / down) in O(1) space |
| 377 | [Combination Sum IV](0377-combination-sum-iv/solution.md) | Medium | Array, Dynamic Programming | Bottom-up DP over the target, counting ordered sequences |
| 378 | [Kth Smallest Element in a Sorted Matrix](0378-kth-smallest-element-in-a-sorted-matrix/solution.md) | Medium | Array, Binary Search, Sorting, Heap (Priority Queue), Matrix | Binary search on the value + staircase count |
| 380 | [Insert Delete GetRandom O(1)](0380-insert-delete-getrandom-o1/solution.md) | Medium | Array, Hash Table, Math, Design, Randomized | Array plus value-to-index map, swap with last on delete |
| 382 | [Linked List Random Node](0382-linked-list-random-node/solution.md) | Medium | Linked List, Math, Reservoir Sampling, Randomized | Reservoir sampling (keep the k-th item with probability 1/k) |
| 384 | [Shuffle an Array](0384-shuffle-an-array/solution.md) | Medium | Array, Math, Design, Randomized | Fisher-Yates shuffle |
| 385 | [Mini Parser](0385-mini-parser/solution.md) | Medium | String, Stack, Depth-First Search | Stack of open lists while scanning the string |
| 386 | [Lexicographical Numbers](0386-lexicographical-numbers/solution.md) | Medium | Depth-First Search, Trie | Iterative pre-order walk of the implicit digit trie |
| 388 | [Longest Absolute File Path](0388-longest-absolute-file-path/solution.md) | Medium | String, Stack, Depth-First Search | Stack of path lengths indexed by depth |
| 390 | [Elimination Game](0390-elimination-game/solution.md) | Medium | Math, Recursion | Track the head of an arithmetic sequence |
| 393 | [UTF-8 Validation](0393-utf-8-validation/solution.md) | Medium | Array, Bit Manipulation | Count pending continuation bytes with bit masks |
| 394 | [Decode String](0394-decode-string/solution.md) | Medium | String, Stack, Recursion | Stack of (prefix, count) frames |
| 395 | [Longest Substring with At Least K Repeating Characters](0395-longest-substring-with-at-least-k-repeating-characters/solution.md) | Medium | Hash Table, String, Divide and Conquer, Sliding Window | Divide and conquer on letters that occur fewer than k times |
| 396 | [Rotate Function](0396-rotate-function/solution.md) | Medium | Array, Math, Dynamic Programming | Recurrence between consecutive rotations |
| 397 | [Integer Replacement](0397-integer-replacement/solution.md) | Medium | Dynamic Programming, Greedy, Bit Manipulation, Memoization | Greedy on the last two bits |
| 398 | [Random Pick Index](0398-random-pick-index/solution.md) | Medium | Hash Table, Math, Reservoir Sampling, Randomized | Value-to-indexes hash map (reservoir sampling as the O(1)-memory variant) |
| 399 | [Evaluate Division](0399-evaluate-division/solution.md) | Medium | Array, String, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Shortest Path, Bellman–Ford Algorithm, Floyd–Warshall Algorithm | Weighted union-find (ratio to root) |
| 400 | [Nth Digit](0400-nth-digit/solution.md) | Medium | Math, Binary Search | Skip blocks of equal-length numbers |
| 402 | [Remove K Digits](0402-remove-k-digits/solution.md) | Medium | String, Stack, Greedy, Monotonic Stack | Greedy monotonic increasing stack |
| 406 | [Queue Reconstruction by Height](0406-queue-reconstruction-by-height/solution.md) | Medium | Array, Binary Indexed Tree, Segment Tree, Sorting | Sort tallest first, insert at index k |
| 413 | [Arithmetic Slices](0413-arithmetic-slices/solution.md) | Medium | Array, Dynamic Programming, Sliding Window | DP on slices ending at each index |
| 416 | [Partition Equal Subset Sum](0416-partition-equal-subset-sum/solution.md) | Medium | Array, Dynamic Programming, Knapsack Problem, 0-1 Knapsack | 0/1 knapsack subset-sum DP on one array |
| 417 | [Pacific Atlantic Water Flow](0417-pacific-atlantic-water-flow/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Matrix | Reverse DFS uphill from each ocean, then intersect |
| 419 | [Battleships in a Board](0419-battleships-in-a-board/solution.md) | Medium | Array, Depth-First Search, Matrix | Count ship heads in one pass |
| 421 | [Maximum XOR of Two Numbers in an Array](0421-maximum-xor-of-two-numbers-in-an-array/solution.md) | Medium | Array, Hash Table, Bit Manipulation, Trie | Greedy bit by bit with a hash set of prefixes |
| 423 | [Reconstruct Original Digits from English](0423-reconstruct-original-digits-from-english/solution.md) | Medium | Hash Table, Math, String | Letter counting with letters unique to each digit word |
| 424 | [Longest Repeating Character Replacement](0424-longest-repeating-character-replacement/solution.md) | Medium | Hash Table, String, Sliding Window | Sliding window that never shrinks, tracking the top letter count |
| 427 | [Construct Quad Tree](0427-construct-quad-tree/solution.md) | Medium | Array, Divide and Conquer, Tree, Matrix | Divide and conquer, merging four equal leaves bottom-up |
| 429 | [N-ary Tree Level Order Traversal](0429-n-ary-tree-level-order-traversal/solution.md) | Medium | Tree, Breadth-First Search | BFS one level at a time |
| 430 | [Flatten a Multilevel Doubly Linked List](0430-flatten-a-multilevel-doubly-linked-list/solution.md) | Medium | Linked List, Depth-First Search, Doubly-Linked List | Splice each child level in place while walking (O(1) extra space) |
| 433 | [Minimum Genetic Mutation](0433-minimum-genetic-mutation/solution.md) | Medium | Hash Table, String, Breadth-First Search, Bidirectional Search | Level-by-level BFS over one-letter changes |
| 435 | [Non-overlapping Intervals](0435-non-overlapping-intervals/solution.md) | Medium | Array, Dynamic Programming, Greedy, Sorting | Greedy: sort by end, keep the earliest-ending compatible interval |
| 436 | [Find Right Interval](0436-find-right-interval/solution.md) | Medium | Array, Binary Search, Sorting | Sort starts with indices, binary search each end |
| 437 | [Path Sum III](0437-path-sum-iii/solution.md) | Medium | Tree, Depth-First Search, Binary Tree | DFS with a hash map of prefix sums on the current path |
| 438 | [Find All Anagrams in a String](0438-find-all-anagrams-in-a-string/solution.md) | Medium | Hash Table, String, Sliding Window | Fixed-size sliding window with a count of matched letters |
| 442 | [Find All Duplicates in an Array](0442-find-all-duplicates-in-an-array/solution.md) | Medium | Array, Hash Table, Sorting | Mark seen values by flipping the sign at index value - 1 |
| 443 | [String Compression](0443-string-compression/solution.md) | Medium | Two Pointers, String | Read and write pointers over runs, in place |
| 445 | [Add Two Numbers II](0445-add-two-numbers-ii/solution.md) | Medium | Linked List, Math, Stack | Stacks to add from the least significant digit, prepend result nodes |
| 447 | [Number of Boomerangs](0447-number-of-boomerangs/solution.md) | Medium | Array, Hash Table, Math | Hash map of squared distances per anchor point |
| 449 | [Serialize and Deserialize BST](0449-serialize-and-deserialize-bst/solution.md) | Medium | String, Tree, Depth-First Search, Breadth-First Search, Design, Binary Search Tree, Binary Tree | Preorder encoding rebuilt with value bounds |
| 450 | [Delete Node in a BST](0450-delete-node-in-a-bst/solution.md) | Medium | Tree, Binary Search Tree, Binary Tree | Iterative BST search, replace with in-order successor |
| 451 | [Sort Characters By Frequency](0451-sort-characters-by-frequency/solution.md) | Medium | Hash Table, String, Sorting, Heap (Priority Queue), Bucket Sort, Counting | Counting and bucket sort by frequency |
| 452 | [Minimum Number of Arrows to Burst Balloons](0452-minimum-number-of-arrows-to-burst-balloons/solution.md) | Medium | Array, Greedy, Sorting | Greedy by earliest end after sorting |
| 453 | [Minimum Moves to Equal Array Elements](0453-minimum-moves-to-equal-array-elements/solution.md) | Medium | Array, Math | Math: raise n-1 equals lower one |
| 454 | [4Sum II](0454-4sum-ii/solution.md) | Medium | Array, Hash Table | Hash map of pair sums (meet in the middle) |
| 456 | [132 Pattern](0456-132-pattern/solution.md) | Medium | Array, Binary Search, Stack, Monotonic Stack, Ordered Set | Monotonic stack from the right |
| 457 | [Circular Array Loop](0457-circular-array-loop/solution.md) | Medium | Array, Hash Table, Two Pointers, Floyd's Cycle Finding Algorithm | Floyd cycle detection with direction check |
| 462 | [Minimum Moves to Equal Array Elements II](0462-minimum-moves-to-equal-array-elements-ii/solution.md) | Medium | Array, Math, Sorting | Sort and move everything to the median |
| 464 | [Can I Win](0464-can-i-win/solution.md) | Medium | Math, Dynamic Programming, Bit Manipulation, Memoization, Game Theory, Bitmask | Minimax over a bitmask of used numbers with memoization |
| 467 | [Unique Substrings in Wraparound String](0467-unique-substrings-in-wraparound-string/solution.md) | Medium | String, Dynamic Programming | Longest consecutive run ending at each letter |
| 468 | [Validate IP Address](0468-validate-ip-address/solution.md) | Medium | String | Split on the separator and check each part |
| 470 | [Implement Rand10() Using Rand7()](0470-implement-rand10-using-rand7/solution.md) | Medium | Math, Rejection Sampling, Randomized, Probability and Statistics | Rejection sampling on a 7 x 7 grid, reusing the rejected remainder |
| 473 | [Matchsticks to Square](0473-matchsticks-to-square/solution.md) | Medium | Array, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask | Backtracking into four sides, longest sticks first, skipping equal sides |
| 474 | [Ones and Zeroes](0474-ones-and-zeroes/solution.md) | Medium | Array, String, Dynamic Programming, Knapsack Problem, 0-1 Knapsack | 0/1 knapsack with two capacities |
| 475 | [Heaters](0475-heaters/solution.md) | Medium | Array, Two Pointers, Binary Search, Sorting | Sort both lists, two pointers to the nearest heater |
| 477 | [Total Hamming Distance](0477-total-hamming-distance/solution.md) | Medium | Array, Math, Bit Manipulation | Count ones per bit position |
| 478 | [Generate Random Point in a Circle](0478-generate-random-point-in-a-circle/solution.md) | Medium | Math, Geometry, Rejection Sampling, Randomized | Polar sampling with distance r * sqrt(u) (inverse transform) |
| 481 | [Magical String](0481-magical-string/solution.md) | Medium | Two Pointers, String | Generate the string with a read pointer and a write end |
| 486 | [Predict the Winner](0486-predict-the-winner/solution.md) | Medium | Array, Math, Dynamic Programming, Recursion, Minimax, Game Theory, Zero-Sum Game | Interval DP on score difference |
| 491 | [Non-decreasing Subsequences](0491-non-decreasing-subsequences/solution.md) | Medium | Array, Hash Table, Backtracking, Bit Manipulation | Backtracking with a per-level used set |
| 494 | [Target Sum](0494-target-sum/solution.md) | Medium | Array, Dynamic Programming, Backtracking, Knapsack Problem, 0-1 Knapsack | Reduce to subset sum, 0/1 knapsack count |
| 497 | [Random Point in Non-overlapping Rectangles](0497-random-point-in-non-overlapping-rectangles/solution.md) | Medium | Array, Math, Binary Search, Reservoir Sampling, Prefix Sum, Ordered Set, Randomized | Prefix sums of point counts plus binary search on one random ticket |
| 498 | [Diagonal Traverse](0498-diagonal-traverse/solution.md) | Medium | Array, Matrix, Simulation | Walk diagonals by r + c, alternating direction |
| 503 | [Next Greater Element II](0503-next-greater-element-ii/solution.md) | Medium | Array, Stack, Monotonic Stack | Monotonic stack over two passes of the circular array |
| 508 | [Most Frequent Subtree Sum](0508-most-frequent-subtree-sum/solution.md) | Medium | Hash Table, Tree, Depth-First Search, Binary Tree, DP on Trees | Post-order subtree sums counted in a hash map |
| 513 | [Find Bottom Left Tree Value](0513-find-bottom-left-tree-value/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Right-to-left BFS, the last node dequeued |
| 515 | [Find Largest Value in Each Tree Row](0515-find-largest-value-in-each-tree-row/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Level-order BFS keeping each row's maximum |
| 516 | [Longest Palindromic Subsequence](0516-longest-palindromic-subsequence/solution.md) | Medium | String, Dynamic Programming | Interval DP with a rolling row |
| 518 | [Coin Change II](0518-coin-change-ii/solution.md) | Medium | Array, Dynamic Programming, Knapsack Problem, Complete Knapsack | Unbounded knapsack counting, coins in the outer loop |
| 519 | [Random Flip Matrix](0519-random-flip-matrix/solution.md) | Medium | Hash Table, Math, Reservoir Sampling, Randomized | Virtual Fisher-Yates shuffle with a hash map of moved slots |
| 522 | [Longest Uncommon Subsequence II](0522-longest-uncommon-subsequence-ii/solution.md) | Medium | Array, Hash Table, Two Pointers, String, Sorting | Check each whole string with a two-pointer subsequence test |
| 523 | [Continuous Subarray Sum](0523-continuous-subarray-sum/solution.md) | Medium | Array, Hash Table, Math, Prefix Sum, Pigeonhole Principle | Prefix sums modulo k with the earliest index per remainder |
| 524 | [Longest Word in Dictionary through Deleting](0524-longest-word-in-dictionary-through-deleting/solution.md) | Medium | Array, Two Pointers, String, Sorting | Two-pointer subsequence check, keep the best candidate |
| 525 | [Contiguous Array](0525-contiguous-array/solution.md) | Medium | Array, Hash Table, Prefix Sum | Map 0 to -1, earliest index of each prefix sum |
| 526 | [Beautiful Arrangement](0526-beautiful-arrangement/solution.md) | Medium | Array, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask | Bitmask DP over the set of used numbers |
| 528 | [Random Pick with Weight](0528-random-pick-with-weight/solution.md) | Medium | Array, Math, Binary Search, Prefix Sum, Randomized | Prefix sums plus binary search on one random ticket |
| 529 | [Minesweeper](0529-minesweeper/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Matrix | BFS flood fill that stops at numbered squares |
| 532 | [K-diff Pairs in an Array](0532-k-diff-pairs-in-an-array/solution.md) | Medium | Array, Hash Table, Two Pointers, Binary Search, Sorting | Frequency map; look up x + k for each distinct value |
| 535 | [Encode and Decode TinyURL](0535-encode-and-decode-tinyurl/solution.md) | Medium | Hash Table, String, Design, Hash Function | Counter in base 62 with two hash maps |
| 537 | [Complex Number Multiplication](0537-complex-number-multiplication/solution.md) | Medium | Math, String, Simulation | Parse both parts, apply (ac - bd) + (ad + bc)i |
| 538 | [Convert BST to Greater Tree](0538-convert-bst-to-greater-tree/solution.md) | Medium | Tree, Depth-First Search, Binary Search Tree, Binary Tree | Reverse in-order traversal with a running sum |
| 539 | [Minimum Time Difference](0539-minimum-time-difference/solution.md) | Medium | Array, Math, String, Sorting | Bucket the 1440 minutes; compare neighbours and the wrap-around gap |
| 540 | [Single Element in a Sorted Array](0540-single-element-in-a-sorted-array/solution.md) | Medium | Array, Binary Search | Binary search on even indices by pair alignment |
| 542 | [01 Matrix](0542-01-matrix/solution.md) | Medium | Array, Dynamic Programming, Breadth-First Search, Matrix | Multi-source BFS starting from every 0 |
| 547 | [Number of Provinces](0547-number-of-provinces/solution.md) | Medium | Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Union-Find; count successful unions |
| 553 | [Optimal Division](0553-optimal-division/solution.md) | Medium | Array, Math, Dynamic Programming | Math observation: divide by the smallest denominator |
| 554 | [Brick Wall](0554-brick-wall/solution.md) | Medium | Array, Hash Table | Hash map counting brick-edge positions |
| 556 | [Next Greater Element III](0556-next-greater-element-iii/solution.md) | Medium | Math, Two Pointers, String | Next permutation of the digits |
| 558 | [Logical OR of Two Binary Grids Represented as Quad-Trees](0558-logical-or-of-two-binary-grids-represented-as-quad-trees/solution.md) | Medium | Divide and Conquer, Tree | Recursion on both trees, leaf shortcuts, merge four equal leaves |
| 560 | [Subarray Sum Equals K](0560-subarray-sum-equals-k/solution.md) | Medium | Array, Hash Table, Prefix Sum | Prefix sum with a hash map of counts |
| 565 | [Array Nesting](0565-array-nesting/solution.md) | Medium | Array, Depth-First Search | Cycle decomposition of a permutation |
| 567 | [Permutation in String](0567-permutation-in-string/solution.md) | Medium | Hash Table, Two Pointers, String, Sliding Window | Fixed-size sliding window with letter counts |
| 576 | [Out of Boundary Paths](0576-out-of-boundary-paths/solution.md) | Medium | Dynamic Programming | DP over moves: count ways per cell, layer by layer |
| 581 | [Shortest Unsorted Continuous Subarray](0581-shortest-unsorted-continuous-subarray/solution.md) | Medium | Array, Two Pointers, Stack, Greedy, Sorting, Monotonic Stack | Two passes with running max and running min |
| 583 | [Delete Operation for Two Strings](0583-delete-operation-for-two-strings/solution.md) | Medium | String, Dynamic Programming, Longest Common Subsequence | Longest common subsequence DP (one row) |
| 592 | [Fraction Addition and Subtraction](0592-fraction-addition-and-subtraction/solution.md) | Medium | Math, String, Simulation, Euclidean Algorithm, Greatest Common Divisor | Parse fractions and keep a reduced running sum with gcd |
| 593 | [Valid Square](0593-valid-square/solution.md) | Medium | Math, Geometry | Sort the six squared pairwise distances |
| 606 | [Construct String from Binary Tree](0606-construct-string-from-binary-tree/solution.md) | Medium | String, Tree, Depth-First Search, Binary Tree | Preorder DFS that keeps empty () only before a right child |
| 609 | [Find Duplicate File in System](0609-find-duplicate-file-in-system/solution.md) | Medium | Array, Hash Table, String | Parse each entry and group full paths in a hash map keyed by content |
| 611 | [Valid Triangle Number](0611-valid-triangle-number/solution.md) | Medium | Array, Two Pointers, Binary Search, Greedy, Sorting | Sort, fix the largest side, count pairs with two pointers |
| 621 | [Task Scheduler](0621-task-scheduler/solution.md) | Medium | Array, Hash Table, Greedy, Sorting, Heap (Priority Queue), Counting | Counting formula: frames built around the most frequent task |
| 622 | [Design Circular Queue](0622-design-circular-queue/solution.md) | Medium | Array, Linked List, Design, Queue | Ring buffer with head index and count |
| 623 | [Add One Row to Tree](0623-add-one-row-to-tree/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Level-order walk to depth - 1, then splice new nodes between parents and children |
| 624 | [Maximum Distance in Arrays](0624-maximum-distance-in-arrays/solution.md) | Medium | Array, Greedy | One pass pairing each array's ends with the running min and max of earlier arrays |
| 633 | [Sum of Square Numbers](0633-sum-of-square-numbers/solution.md) | Medium | Math, Two Pointers, Binary Search | Two pointers over square roots |
| 636 | [Exclusive Time of Functions](0636-exclusive-time-of-functions/solution.md) | Medium | Array, Stack | Call stack simulation with a running timestamp |
| 638 | [Shopping Offers](0638-shopping-offers/solution.md) | Medium | Array, Dynamic Programming, Backtracking, Bit Manipulation, Memoization, Bitmask, Knapsack Problem, Complete Knapsack | DFS with memoization over remaining needs |
| 640 | [Solve the Equation](0640-solve-the-equation/solution.md) | Medium | Math, String, Simulation, Linear Algebra | Parse each side into (x coefficient, constant) |
| 641 | [Design Circular Deque](0641-design-circular-deque/solution.md) | Medium | Array, Linked List, Design, Queue | Ring buffer with head index and count |
| 646 | [Maximum Length of Pair Chain](0646-maximum-length-of-pair-chain/solution.md) | Medium | Array, Dynamic Programming, Greedy, Sorting, Longest Increasing Subsequence | Greedy by earliest right end (interval scheduling) |
| 647 | [Palindromic Substrings](0647-palindromic-substrings/solution.md) | Medium | Two Pointers, String, Dynamic Programming | Expand around every center |
| 648 | [Replace Words](0648-replace-words/solution.md) | Medium | Array, Hash Table, String, Trie | Trie lookup of the shortest prefix |
| 649 | [Dota2 Senate](0649-dota2-senate/solution.md) | Medium | String, Greedy, Queue | Two queues of turn indices (greedy ban of the next opponent) |
| 650 | [2 Keys Keyboard](0650-2-keys-keyboard/solution.md) | Medium | Math, Dynamic Programming | Sum of prime factors |
| 652 | [Find Duplicate Subtrees](0652-find-duplicate-subtrees/solution.md) | Medium | Hash Table, Tree, Depth-First Search, Binary Tree | Post-order hashing: give each subtree shape an id from (left id, value, right id) |
| 654 | [Maximum Binary Tree](0654-maximum-binary-tree/solution.md) | Medium | Array, Divide and Conquer, Stack, Tree, Monotonic Stack, Binary Tree, Cartesian Tree | Monotonic decreasing stack building a Cartesian tree in one pass |
| 655 | [Print Binary Tree](0655-print-binary-tree/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Compute the height, then place each node at the middle of its column range |
| 658 | [Find K Closest Elements](0658-find-k-closest-elements/solution.md) | Medium | Array, Two Pointers, Binary Search, Sliding Window, Sorting, Heap (Priority Queue) | Binary search on the left edge of the k-wide window |
| 659 | [Split Array into Consecutive Subsequences](0659-split-array-into-consecutive-subsequences/solution.md) | Medium | Array, Hash Table, Greedy, Heap (Priority Queue) | Greedy with counts of unused values and of runs ending at each value |
| 662 | [Maximum Width of Binary Tree](0662-maximum-width-of-binary-tree/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Binary Tree | BFS with heap positions re-based on every level |
| 665 | [Non-decreasing Array](0665-non-decreasing-array/solution.md) | Medium | Array | Greedy single pass: at the one drop, lower the left value if possible, else raise the right |
| 667 | [Beautiful Arrangement II](0667-beautiful-arrangement-ii/solution.md) | Medium | Array, Math | Constructive: ascending prefix, then a low-high zigzag for k distinct gaps |
| 669 | [Trim a Binary Search Tree](0669-trim-a-binary-search-tree/solution.md) | Medium | Tree, Depth-First Search, Binary Search Tree, Binary Tree | Use the BST order to drop whole subtrees that fall outside the range |
| 670 | [Maximum Swap](0670-maximum-swap/solution.md) | Medium | Math, Greedy | Greedy: first digit that has a bigger digit later, swapped with that digit's last copy |
| 672 | [Bulb Switcher II](0672-bulb-switcher-ii/solution.md) | Medium | Math, Bit Manipulation, Depth-First Search, Breadth-First Search | Only button parities matter; enumerate the 16 parity choices on the first 6 bulbs |
| 673 | [Number of Longest Increasing Subsequence](0673-number-of-longest-increasing-subsequence/solution.md) | Medium | Array, Dynamic Programming, Binary Indexed Tree, Segment Tree, Longest Increasing Subsequence | O(n^2) DP keeping both the best length and its count for each end index |
| 676 | [Implement Magic Dictionary](0676-implement-magic-dictionary/solution.md) | Medium | Hash Table, String, Depth-First Search, Design, Trie | Wildcard pattern counts in a hash map |
| 677 | [Map Sum Pairs](0677-map-sum-pairs/solution.md) | Medium | Hash Table, String, Design, Trie | Trie with prefix sums updated by the change in value |
| 678 | [Valid Parenthesis String](0678-valid-parenthesis-string/solution.md) | Medium | String, Dynamic Programming, Stack, Greedy, Bracket Sequences | Greedy: track the range [lo, hi] of possible open-bracket counts |
| 684 | [Redundant Connection](0684-redundant-connection/solution.md) | Medium | Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Union-Find: the first edge joining two already connected nodes |
| 686 | [Repeated String Match](0686-repeated-string-match/solution.md) | Medium | String, String Matching, Z Algorithm, Knuth–Morris–Pratt Algorithm, Boyer–Moore String-Search Algorithm | KMP over the virtually repeated string |
| 687 | [Longest Univalue Path](0687-longest-univalue-path/solution.md) | Medium | Tree, Depth-First Search, Binary Tree, DP on Trees | Post-order DFS returning one-sided arm length |
| 688 | [Knight Probability in Chessboard](0688-knight-probability-in-chessboard/solution.md) | Medium | Dynamic Programming | Probability DP over moves, one board layer per step |
| 690 | [Employee Importance](0690-employee-importance/solution.md) | Medium | Array, Hash Table, Tree, Depth-First Search, Breadth-First Search | Hash map by id + DFS over subordinates |
| 692 | [Top K Frequent Words](0692-top-k-frequent-words/solution.md) | Medium | Array, Hash Table, String, Trie, Sorting, Heap (Priority Queue), Bucket Sort, Counting | Count with a hash map, order by (count desc, word asc) |
| 695 | [Max Area of Island](0695-max-area-of-island/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix | Flood fill with an explicit stack |
| 698 | [Partition to K Equal Sum Subsets](0698-partition-to-k-equal-sum-subsets/solution.md) | Medium | Array, Dynamic Programming, Backtracking, Bit Manipulation, Memoization, Bitmask | Bitmask DP filling buckets one at a time |
| 701 | [Insert into a Binary Search Tree](0701-insert-into-a-binary-search-tree/solution.md) | Medium | Tree, Binary Search Tree, Binary Tree | Walk down the BST and attach a new leaf at the empty spot |
| 707 | [Design Linked List](0707-design-linked-list/solution.md) | Medium | Linked List, Design | Singly linked list with a sentinel head and a size counter |
| 712 | [Minimum ASCII Delete Sum for Two Strings](0712-minimum-ascii-delete-sum-for-two-strings/solution.md) | Medium | String, Dynamic Programming, Longest Common Subsequence | LCS-style 2D DP on prefixes, kept in one row |
| 713 | [Subarray Product Less Than K](0713-subarray-product-less-than-k/solution.md) | Medium | Array, Binary Search, Sliding Window, Prefix Sum | Variable-size sliding window on the product |
| 714 | [Best Time to Buy and Sell Stock with Transaction Fee](0714-best-time-to-buy-and-sell-stock-with-transaction-fee/solution.md) | Medium | Array, Dynamic Programming, Greedy | Two-state DP (cash / hold) in O(1) space |
| 718 | [Maximum Length of Repeated Subarray](0718-maximum-length-of-repeated-subarray/solution.md) | Medium | Array, Binary Search, Dynamic Programming, Sliding Window, Rolling Hash, Hash Function | Longest common substring DP, one row filled right to left |
| 720 | [Longest Word in Dictionary](0720-longest-word-in-dictionary/solution.md) | Medium | Array, Hash Table, String, Trie, Sorting | Sorting with a set of buildable prefixes |
| 721 | [Accounts Merge](0721-accounts-merge/solution.md) | Medium | Array, Hash Table, String, Depth-First Search, Breadth-First Search, Union-Find, Sorting | Union-find over emails |
| 722 | [Remove Comments](0722-remove-comments/solution.md) | Medium | Array, String | Character scan with a block-comment state |
| 725 | [Split Linked List in Parts](0725-split-linked-list-in-parts/solution.md) | Medium | Linked List | Count the length, then cut into sized parts |
| 729 | [My Calendar I](0729-my-calendar-i/solution.md) | Medium | Array, Binary Search, Design, Segment Tree, Ordered Set | Sorted disjoint intervals, binary search for the neighbours |
| 731 | [My Calendar II](0731-my-calendar-ii/solution.md) | Medium | Array, Binary Search, Design, Segment Tree, Prefix Sum, Ordered Set | Keep bookings and their pairwise overlaps; reject anything touching an overlap |
| 735 | [Asteroid Collision](0735-asteroid-collision/solution.md) | Medium | Array, Stack, Simulation | Stack simulation |
| 738 | [Monotone Increasing Digits](0738-monotone-increasing-digits/solution.md) | Medium | Math, Greedy | Greedy digit scan from the right |
| 739 | [Daily Temperatures](0739-daily-temperatures/solution.md) | Medium | Array, Stack, Monotonic Stack | Monotonic decreasing stack of indices |
| 740 | [Delete and Earn](0740-delete-and-earn/solution.md) | Medium | Array, Hash Table, Dynamic Programming | Value buckets plus House Robber DP |
| 743 | [Network Delay Time](0743-network-delay-time/solution.md) | Medium | Depth-First Search, Breadth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path, Dijkstra's Algorithm | Dijkstra's shortest paths (dense version) |
| 752 | [Open the Lock](0752-open-the-lock/solution.md) | Medium | Array, Hash Table, String, Breadth-First Search, Bidirectional Search | Breadth-first search over lock states |
| 754 | [Reach a Number](0754-reach-a-number/solution.md) | Medium | Math, Binary Search | Grow the sum 1+2+...+k until it reaches the target with even excess |
| 756 | [Pyramid Transition Matrix](0756-pyramid-transition-matrix/solution.md) | Medium | Hash Table, String, Backtracking, Bit Manipulation | DFS building each row from allowed blocks, memoizing failed rows |
| 763 | [Partition Labels](0763-partition-labels/solution.md) | Medium | Hash Table, Two Pointers, String, Greedy | Greedy scan using each letter's last occurrence |
| 764 | [Largest Plus Sign](0764-largest-plus-sign/solution.md) | Medium | Array, Dynamic Programming | Four-direction DP of consecutive ones arm lengths |
| 767 | [Reorganize String](0767-reorganize-string/solution.md) | Medium | Hash Table, String, Greedy, Sorting, Heap (Priority Queue), Counting | Count letters, fill even slots then odd slots starting with the commonest |
| 769 | [Max Chunks To Make Sorted](0769-max-chunks-to-make-sorted/solution.md) | Medium | Array, Stack, Greedy, Sorting, Monotonic Stack | Prefix maximum equals index |
| 775 | [Global and Local Inversions](0775-global-and-local-inversions/solution.md) | Medium | Array, Math | Distance of each value from its index |
| 777 | [Swap Adjacent in LR String](0777-swap-adjacent-in-lr-string/solution.md) | Medium | Two Pointers, String | Two pointers over the non-X characters |
| 779 | [K-th Symbol in Grammar](0779-k-th-symbol-in-grammar/solution.md) | Medium | Math, Bit Manipulation, Recursion | Parity of set bits in k - 1 |
| 781 | [Rabbits in Forest](0781-rabbits-in-forest/solution.md) | Medium | Array, Hash Table, Math, Greedy | Greedy grouping by answer value |
| 784 | [Letter Case Permutation](0784-letter-case-permutation/solution.md) | Medium | String, Backtracking, Bit Manipulation | Iterative expansion of prefixes |
| 785 | [Is Graph Bipartite?](0785-is-graph-bipartite/solution.md) | Medium | Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Graph Coloring, Bipartite Graph | BFS two-colouring |
| 786 | [K-th Smallest Prime Fraction](0786-k-th-smallest-prime-fraction/solution.md) | Medium | Array, Two Pointers, Binary Search, Sorting, Heap (Priority Queue) | Binary search on the fraction value with a two-pointer count |
| 787 | [Cheapest Flights Within K Stops](0787-cheapest-flights-within-k-stops/solution.md) | Medium | Dynamic Programming, Depth-First Search, Breadth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path | Bellman-Ford limited to k + 1 rounds |
| 788 | [Rotated Digits](0788-rotated-digits/solution.md) | Medium | Math, Dynamic Programming | DP on numbers: classify x from x / 10 and its last digit |
| 789 | [Escape The Ghosts](0789-escape-the-ghosts/solution.md) | Medium | Array, Math | Compare Manhattan distances to the target |
| 790 | [Domino and Tromino Tiling](0790-domino-and-tromino-tiling/solution.md) | Medium | Dynamic Programming | Linear DP with the recurrence f(n) = 2 f(n-1) + f(n-3) |
| 791 | [Custom Sort String](0791-custom-sort-string/solution.md) | Medium | Hash Table, String, Sorting | Counting sort over a custom alphabet |
| 792 | [Number of Matching Subsequences](0792-number-of-matching-subsequences/solution.md) | Medium | Array, Hash Table, String, Binary Search, Dynamic Programming, Trie, Sorting | One scan of s with words waiting in buckets by their next letter |
| 794 | [Valid Tic-Tac-Toe State](0794-valid-tic-tac-toe-state/solution.md) | Medium | Array, Matrix | Check move counts against who has a winning line |
| 795 | [Number of Subarrays with Bounded Maximum](0795-number-of-subarrays-with-bounded-maximum/solution.md) | Medium | Array, Two Pointers | One pass tracking the last too-big and last in-range index |
| 797 | [All Paths From Source to Target](0797-all-paths-from-source-to-target/solution.md) | Medium | Backtracking, Depth-First Search, Breadth-First Search, Graph Theory, Directed Acyclic Graph | Backtracking DFS on a DAG |
| 799 | [Champagne Tower](0799-champagne-tower/solution.md) | Medium | Dynamic Programming | Row-by-row simulation of the overflow (Pascal-triangle DP) |
| 802 | [Find Eventual Safe States](0802-find-eventual-safe-states/solution.md) | Medium | Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Kosaraju's Algorithm, Tarjan's SCC Algorithm | Reverse-graph topological peeling (Kahn's algorithm) |
| 807 | [Max Increase to Keep City Skyline](0807-max-increase-to-keep-city-skyline/solution.md) | Medium | Array, Greedy, Matrix | Row and column maxima |
| 808 | [Soup Servings](0808-soup-servings/solution.md) | Medium | Math, Dynamic Programming, Probability and Statistics | Probability DP in 25 ml units with a large-n cutoff |
| 809 | [Expressive Words](0809-expressive-words/solution.md) | Medium | Array, Two Pointers, String | Run-length comparison with two pointers |
| 811 | [Subdomain Visit Count](0811-subdomain-visit-count/solution.md) | Medium | Array, Hash Table, String, Counting | Hash map counting over domain suffixes |
| 813 | [Largest Sum of Averages](0813-largest-sum-of-averages/solution.md) | Medium | Array, Dynamic Programming, Prefix Sum | Interval-partition DP over suffixes with prefix sums |
| 814 | [Binary Tree Pruning](0814-binary-tree-pruning/solution.md) | Medium | Tree, Depth-First Search, Binary Tree | Post-order DFS that drops 0-leaves bottom-up |
| 816 | [Ambiguous Coordinates](0816-ambiguous-coordinates/solution.md) | Medium | String, Backtracking, Enumeration | Enumerate the comma split, then the valid decimal forms of each side |
| 817 | [Linked List Components](0817-linked-list-components/solution.md) | Medium | Array, Hash Table, Linked List | Hash set plus counting where a run of wanted nodes ends |
| 820 | [Short Encoding of Words](0820-short-encoding-of-words/solution.md) | Medium | Array, Hash Table, String, Trie | Hash set: drop every word that is a proper suffix of another |
| 822 | [Card Flipping Game](0822-card-flipping-game/solution.md) | Medium | Array, Hash Table | Hash set of numbers on both sides of a card; smallest other number |
| 823 | [Binary Trees With Factors](0823-binary-trees-with-factors/solution.md) | Medium | Array, Hash Table, Dynamic Programming, Sorting | DP over sorted values: trees(root) = 1 + sum trees(a) * trees(root / a) |
| 825 | [Friends Of Appropriate Ages](0825-friends-of-appropriate-ages/solution.md) | Medium | Array, Two Pointers, Binary Search, Sorting | Counting sort by age plus prefix sums over the allowed age window |
| 826 | [Most Profit Assigning Work](0826-most-profit-assigning-work/solution.md) | Medium | Array, Two Pointers, Binary Search, Greedy, Sorting | Sort jobs and workers, sweep with a running best profit |
| 831 | [Masking Personal Information](0831-masking-personal-information/solution.md) | Medium | String | Case analysis and string building |
| 833 | [Find And Replace in String](0833-find-and-replace-in-string/solution.md) | Medium | Array, Hash Table, String, Sorting | Mark matches by position, then rebuild in one scan |
| 835 | [Image Overlap](0835-image-overlap/solution.md) | Medium | Array, Matrix | Count shift vectors between pairs of ones |
| 837 | [New 21 Game](0837-new-21-game/solution.md) | Medium | Math, Dynamic Programming, Sliding Window, Probability and Statistics | Probability DP with a sliding window sum |
| 838 | [Push Dominoes](0838-push-dominoes/solution.md) | Medium | Two Pointers, String, Dynamic Programming | Segments between pushed dominoes with virtual ends |
| 840 | [Magic Squares In Grid](0840-magic-squares-in-grid/solution.md) | Medium | Array, Hash Table, Math, Matrix | Check every 3x3 window, filtering on the centre 5 |
| 841 | [Keys and Rooms](0841-keys-and-rooms/solution.md) | Medium | Depth-First Search, Breadth-First Search, Graph Theory | Graph reachability with an iterative DFS |
| 842 | [Split Array into Fibonacci Sequence](0842-split-array-into-fibonacci-sequence/solution.md) | Medium | String, Backtracking | Backtracking where the first two numbers fix the rest |
| 845 | [Longest Mountain in Array](0845-longest-mountain-in-array/solution.md) | Medium | Array, Two Pointers, Dynamic Programming, Enumeration | One pass: climb up, then down, from each left foot |
| 846 | [Hand of Straights](0846-hand-of-straights/solution.md) | Medium | Array, Hash Table, Greedy, Sorting | Greedy: the smallest card left must start a group |
| 848 | [Shifting Letters](0848-shifting-letters/solution.md) | Medium | Array, String, Prefix Sum | Suffix sum of shifts, kept modulo 26 |
| 849 | [Maximize Distance to Closest Person](0849-maximize-distance-to-closest-person/solution.md) | Medium | Array | One pass over gaps between occupied seats, with the two walls as special cases |
| 851 | [Loud and Rich](0851-loud-and-rich/solution.md) | Medium | Array, Depth-First Search, Graph Theory, Topological Sort, Directed Acyclic Graph | Topological order (Kahn) from richest down, propagating the quietest candidate |
| 852 | [Peak Index in a Mountain Array](0852-peak-index-in-a-mountain-array/solution.md) | Medium | Array, Binary Search, Ternary Search | Binary search on the slope: compare arr[mid] with arr[mid + 1] |
| 853 | [Car Fleet](0853-car-fleet/solution.md) | Medium | Array, Stack, Sorting, Monotonic Stack | Sort by position from the target back, count strictly slower arrival times |
| 855 | [Exam Room](0855-exam-room/solution.md) | Medium | Design, Heap (Priority Queue), Ordered Set | Sorted list of taken seats; scan the gaps and the two ends on each seat |
| 856 | [Score of Parentheses](0856-score-of-parentheses/solution.md) | Medium | String, Stack, Bracket Sequences | Count depth: each innermost "()" adds 2^depth |
| 858 | [Mirror Reflection](0858-mirror-reflection/solution.md) | Medium | Math, Geometry, Number Theory, Least Common Multiple, Greatest Common Divisor | Unfold the reflections: reduce p and q by their gcd and check parities |
| 861 | [Score After Flipping Matrix](0861-score-after-flipping-matrix/solution.md) | Medium | Array, Greedy, Bit Manipulation, Matrix | Greedy: make every row start with 1, then flip columns to a majority of 1s |
| 863 | [All Nodes Distance K in Binary Tree](0863-all-nodes-distance-k-in-binary-tree/solution.md) | Medium | Hash Table, Tree, Depth-First Search, Breadth-First Search, Binary Tree | Parent map turns the tree into a graph, then BFS k steps from the target |
| 865 | [Smallest Subtree with all the Deepest Nodes](0865-smallest-subtree-with-all-the-deepest-nodes/solution.md) | Medium | Hash Table, Tree, Depth-First Search, Breadth-First Search, Binary Tree, Binary Lifting, Lowest Common Ancestor, DP on Trees | Post-order DFS returning (depth, answer subtree) for each node |
| 866 | [Prime Palindrome](0866-prime-palindrome/solution.md) | Medium | Math, Number Theory, Primality Test | Generate odd-length palindromes in increasing order and test primality |
| 869 | [Reordered Power of 2](0869-reordered-power-of-2/solution.md) | Medium | Hash Table, Math, Sorting, Counting, Enumeration | Compare the sorted digit signature with every power of two |
| 870 | [Advantage Shuffle](0870-advantage-shuffle/solution.md) | Medium | Array, Two Pointers, Greedy, Sorting | Greedy: strongest beats strongest it can, else sacrifice the weakest |
| 873 | [Length of Longest Fibonacci Subsequence](0873-length-of-longest-fibonacci-subsequence/solution.md) | Medium | Array, Hash Table, Dynamic Programming | DP on the last two elements with a value index |
| 874 | [Walking Robot Simulation](0874-walking-robot-simulation/solution.md) | Medium | Array, Hash Table, Simulation | Direction-vector simulation with a hash set of obstacles |
| 875 | [Koko Eating Bananas](0875-koko-eating-bananas/solution.md) | Medium | Array, Binary Search | Binary search on the answer |
| 877 | [Stone Game](0877-stone-game/solution.md) | Medium | Array, Math, Dynamic Programming, Minimax, Game Theory, Zero-Sum Game | Interval DP on score difference |
| 880 | [Decoded String at Index](0880-decoded-string-at-index/solution.md) | Medium | String, Stack | Track decoded length, then unwind backwards with modulo |
| 881 | [Boats to Save People](0881-boats-to-save-people/solution.md) | Medium | Array, Two Pointers, Greedy, Sorting, Timsort | Sort and greedy two pointers |
| 885 | [Spiral Matrix III](0885-spiral-matrix-iii/solution.md) | Medium | Array, Matrix, Simulation | Simulate the spiral with run lengths 1,1,2,2,3,3,... and keep only in-grid cells |
| 886 | [Possible Bipartition](0886-possible-bipartition/solution.md) | Medium | Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Graph Coloring, Bipartite Graph | BFS two-coloring of the dislike graph |
| 889 | [Construct Binary Tree from Preorder and Postorder Traversal](0889-construct-binary-tree-from-preorder-and-postorder-traversal/solution.md) | Medium | Array, Hash Table, Divide and Conquer, Tree, Binary Tree | Divide and conquer: the left child's postorder index gives the subtree size |
| 890 | [Find and Replace Pattern](0890-find-and-replace-pattern/solution.md) | Medium | Array, Hash Table, String | Two hash maps to check a letter bijection |
| 893 | [Groups of Special-Equivalent Strings](0893-groups-of-special-equivalent-strings/solution.md) | Medium | Array, Hash Table, String, Sorting | Canonical key: sorted even-index letters plus sorted odd-index letters |
| 894 | [All Possible Full Binary Trees](0894-all-possible-full-binary-trees/solution.md) | Medium | Dynamic Programming, Tree, Recursion, Memoization, Binary Tree | Memoized recursion over odd left-subtree sizes |
| 898 | [Bitwise ORs of Subarrays](0898-bitwise-ors-of-subarrays/solution.md) | Medium | Array, Dynamic Programming, Bit Manipulation | Set of ORs of subarrays ending here (at most ~30 values), rolled forward |
| 900 | [RLE Iterator](0900-rle-iterator/solution.md) | Medium | Array, Design, Counting, Iterator | Pointer into the run-length pairs, consuming counts in place |
| 901 | [Online Stock Span](0901-online-stock-span/solution.md) | Medium | Stack, Design, Monotonic Stack, Data Stream | Monotonic decreasing stack of (price, span) pairs |
| 904 | [Fruit Into Baskets](0904-fruit-into-baskets/solution.md) | Medium | Array, Hash Table, Sliding Window | Sliding window holding at most two fruit types |
| 907 | [Sum of Subarray Minimums](0907-sum-of-subarray-minimums/solution.md) | Medium | Array, Dynamic Programming, Stack, Monotonic Stack | Monotonic stack: count subarrays where each element is the minimum |
| 909 | [Snakes and Ladders](0909-snakes-and-ladders/solution.md) | Medium | Array, Breadth-First Search, Matrix | BFS over squares with boustrophedon index mapping |
| 910 | [Smallest Range II](0910-smallest-range-ii/solution.md) | Medium | Array, Math, Greedy, Sorting | Sort, then try every split point between raised and lowered parts |
| 911 | [Online Election](0911-online-election/solution.md) | Medium | Array, Hash Table, Binary Search, Design | Precompute the leader at each vote time, binary search per query |
| 912 | [Sort an Array](0912-sort-an-array/solution.md) | Medium | Array, Divide and Conquer, Sorting, Heap (Priority Queue), Merge Sort, Bucket Sort, Radix Sort, Counting Sort | Merge sort with a reusable buffer |
| 915 | [Partition Array into Disjoint Intervals](0915-partition-array-into-disjoint-intervals/solution.md) | Medium | Array | One pass tracking left-part max and running max |
| 916 | [Word Subsets](0916-word-subsets/solution.md) | Medium | Array, Hash Table, String | Merge requirements into per-letter max counts |
| 918 | [Maximum Sum Circular Subarray](0918-maximum-sum-circular-subarray/solution.md) | Medium | Array, Divide and Conquer, Dynamic Programming, Queue, Monotonic Queue | Kadane for max and min, wrap = total - min |
| 919 | [Complete Binary Tree Inserter](0919-complete-binary-tree-inserter/solution.md) | Medium | Tree, Breadth-First Search, Design, Binary Tree | Level-order array of nodes; parent of index i is (i - 1) / 2 |
| 921 | [Minimum Add to Make Parentheses Valid](0921-minimum-add-to-make-parentheses-valid/solution.md) | Medium | String, Stack, Greedy, Bracket Sequences | Greedy balance counter |
| 923 | [3Sum With Multiplicity](0923-3sum-with-multiplicity/solution.md) | Medium | Array, Hash Table, Two Pointers, Sorting, Counting | Count values, enumerate value triples, combinatorics |
| 926 | [Flip String to Monotone Increasing](0926-flip-string-to-monotone-increasing/solution.md) | Medium | String, Dynamic Programming | One-pass DP with count of ones |
| 930 | [Binary Subarrays With Sum](0930-binary-subarrays-with-sum/solution.md) | Medium | Array, Hash Table, Sliding Window, Prefix Sum | Prefix sums with a count of earlier prefixes |
| 931 | [Minimum Falling Path Sum](0931-minimum-falling-path-sum/solution.md) | Medium | Array, Dynamic Programming, Matrix | Row-by-row DP over the three cells above |
| 932 | [Beautiful Array](0932-beautiful-array/solution.md) | Medium | Array, Math, Divide and Conquer | Divide and conquer: odd half then even half, built by the maps 2x - 1 and 2x |
| 934 | [Shortest Bridge](0934-shortest-bridge/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Matrix | DFS to mark one island, then multi-source BFS |
| 935 | [Knight Dialer](0935-knight-dialer/solution.md) | Medium | Dynamic Programming | DP over the last digit, one layer per length |
| 937 | [Reorder Data in Log Files](0937-reorder-data-in-log-files/solution.md) | Medium | Array, String, Sorting | Partition, then sort with a composite key |
| 939 | [Minimum Area Rectangle](0939-minimum-area-rectangle/solution.md) | Medium | Array, Hash Table, Math, Geometry, Sorting | Diagonal pairs with a hash set of points |
| 945 | [Minimum Increment to Make Array Unique](0945-minimum-increment-to-make-array-unique/solution.md) | Medium | Array, Greedy, Sorting, Counting | Sort, then greedy next free value |
| 946 | [Validate Stack Sequences](0946-validate-stack-sequences/solution.md) | Medium | Array, Stack, Simulation | Stack simulation with greedy pops |
| 947 | [Most Stones Removed with Same Row or Column](0947-most-stones-removed-with-same-row-or-column/solution.md) | Medium | Hash Table, Depth-First Search, Union-Find, Graph Theory, Bipartite Graph | Union-find on rows and columns |
| 948 | [Bag of Tokens](0948-bag-of-tokens/solution.md) | Medium | Array, Two Pointers, Greedy, Sorting | Greedy two pointers on sorted tokens |
| 949 | [Largest Time for Given Digits](0949-largest-time-for-given-digits/solution.md) | Medium | Array, String, Backtracking, Enumeration | Enumerate all digit permutations |
| 950 | [Reveal Cards In Increasing Order](0950-reveal-cards-in-increasing-order/solution.md) | Medium | Array, Queue, Sorting, Simulation | Queue simulation of positions |
| 951 | [Flip Equivalent Binary Trees](0951-flip-equivalent-binary-trees/solution.md) | Medium | Tree, Depth-First Search, Binary Tree | Recursive pairing of subtrees (iterative stack) |
| 954 | [Array of Doubled Pairs](0954-array-of-doubled-pairs/solution.md) | Medium | Array, Hash Table, Greedy, Sorting | Greedy pairing by absolute value with counts |
| 955 | [Delete Columns to Make Sorted II](0955-delete-columns-to-make-sorted-ii/solution.md) | Medium | Array, String, Greedy | Greedy columns with settled-pair flags |
| 957 | [Prison Cells After N Days](0957-prison-cells-after-n-days/solution.md) | Medium | Array, Hash Table, Math, Bit Manipulation, Floyd's Cycle Finding Algorithm | Bitmask simulation with cycle detection |
| 958 | [Check Completeness of a Binary Tree](0958-check-completeness-of-a-binary-tree/solution.md) | Medium | Tree, Breadth-First Search, Binary Tree | BFS that stops trusting nodes after the first gap |
| 959 | [Regions Cut By Slashes](0959-regions-cut-by-slashes/solution.md) | Medium | Array, Hash Table, Depth-First Search, Breadth-First Search, Union-Find, Matrix, Planar Graph | Union-find over four triangles per cell |
| 962 | [Maximum Width Ramp](0962-maximum-width-ramp/solution.md) | Medium | Array, Two Pointers, Stack, Monotonic Stack | Decreasing stack of start candidates, scan ends from the right |
| 963 | [Minimum Area Rectangle II](0963-minimum-area-rectangle-ii/solution.md) | Medium | Array, Hash Table, Math, Geometry | Group point pairs as diagonals by midpoint and length |
| 966 | [Vowel Spellchecker](0966-vowel-spellchecker/solution.md) | Medium | Array, Hash Table, String | Three hash lookups: exact, lowercase, vowel-masked |
| 967 | [Numbers With Same Consecutive Differences](0967-numbers-with-same-consecutive-differences/solution.md) | Medium | Backtracking, Breadth-First Search | BFS that appends one digit per level |
| 969 | [Pancake Sorting](0969-pancake-sorting/solution.md) | Medium | Array, Two Pointers, Greedy, Sorting | Two flips per size bring the largest unsorted value to its place |
| 970 | [Powerful Integers](0970-powerful-integers/solution.md) | Medium | Hash Table, Math, Enumeration | Enumerate the few powers of each base into a set |
| 971 | [Flip Binary Tree To Match Preorder Traversal](0971-flip-binary-tree-to-match-preorder-traversal/solution.md) | Medium | Tree, Depth-First Search, Binary Tree | Preorder DFS that flips exactly when the right child is next in voyage |
| 973 | [K Closest Points to Origin](0973-k-closest-points-to-origin/solution.md) | Medium | Array, Math, Divide and Conquer, Geometry, Sorting, Heap (Priority Queue), Quickselect, K-D Tree | Quickselect on squared distance |
| 974 | [Subarray Sums Divisible by K](0974-subarray-sums-divisible-by-k/solution.md) | Medium | Array, Hash Table, Prefix Sum | Prefix sums counted by remainder mod k |
| 978 | [Longest Turbulent Subarray](0978-longest-turbulent-subarray/solution.md) | Medium | Array, Dynamic Programming, Sliding Window | DP with two states: last step up or last step down |
| 979 | [Distribute Coins in Binary Tree](0979-distribute-coins-in-binary-tree/solution.md) | Medium | Tree, Depth-First Search, Binary Tree, DP on Trees | Post-order DFS returning each subtree's coin surplus |
| 981 | [Time Based Key-Value Store](0981-time-based-key-value-store/solution.md) | Medium | Hash Table, String, Binary Search, Design | Hash map of append-only timestamp lists with binary search |
| 983 | [Minimum Cost For Tickets](0983-minimum-cost-for-tickets/solution.md) | Medium | Array, Dynamic Programming | Bottom-up DP over calendar days, last pass ending today |
| 984 | [String Without AAA or BBB](0984-string-without-aaa-or-bbb/solution.md) | Medium | String, Greedy | Greedy: write the more plentiful letter unless it would make three in a row |
| 985 | [Sum of Even Numbers After Queries](0985-sum-of-even-numbers-after-queries/solution.md) | Medium | Array, Simulation | Maintain the running even sum, adjusting only the changed element |
| 986 | [Interval List Intersections](0986-interval-list-intersections/solution.md) | Medium | Array, Two Pointers, Sweep Line | Two pointers, advancing the interval that ends first |
| 988 | [Smallest String Starting From Leaf](0988-smallest-string-starting-from-leaf/solution.md) | Medium | String, Backtracking, Tree, Depth-First Search, Binary Tree | DFS carrying the leaf-to-root string, compare full strings at leaves |
| 990 | [Satisfiability of Equality Equations](0990-satisfiability-of-equality-equations/solution.md) | Medium | Array, String, Union-Find, Graph Theory | Union-find: merge on ==, then check every != |
| 991 | [Broken Calculator](0991-broken-calculator/solution.md) | Medium | Math, Greedy | Greedy in reverse: halve the target when even, else add 1 |
| 994 | [Rotting Oranges](0994-rotting-oranges/solution.md) | Medium | Array, Breadth-First Search, Matrix | Multi-source BFS, one level per minute |
| 998 | [Maximum Binary Tree II](0998-maximum-binary-tree-ii/solution.md) | Medium | Tree, Binary Tree | Walk the right spine and splice in the new node |
| 1003 | [Check If Word Is Valid After Substitutions](1003-check-if-word-is-valid-after-substitutions/solution.md) | Medium | String, Stack | Stack that removes each completed "abc" |
| 1004 | [Max Consecutive Ones III](1004-max-consecutive-ones-iii/solution.md) | Medium | Array, Binary Search, Sliding Window, Prefix Sum | Sliding window with at most k zeros |
| 1006 | [Clumsy Factorial](1006-clumsy-factorial/solution.md) | Medium | Math, Stack, Simulation | Simulation in groups of four terms |
| 1007 | [Minimum Domino Rotations For Equal Row](1007-minimum-domino-rotations-for-equal-row/solution.md) | Medium | Array, Greedy | Try the two values of the first domino |
| 1008 | [Construct Binary Search Tree from Preorder Traversal](1008-construct-binary-search-tree-from-preorder-traversal/solution.md) | Medium | Array, Stack, Tree, Binary Search Tree, Monotonic Stack, Binary Tree | Monotonic stack of nodes awaiting a right child |
| 1010 | [Pairs of Songs With Total Durations Divisible by 60](1010-pairs-of-songs-with-total-durations-divisible-by-60/solution.md) | Medium | Array, Hash Table, Counting | Count remainders mod 60 and pair complements |
| 1011 | [Capacity To Ship Packages Within D Days](1011-capacity-to-ship-packages-within-d-days/solution.md) | Medium | Array, Binary Search | Binary search on the answer (capacity) with a greedy check |
| 1014 | [Best Sightseeing Pair](1014-best-sightseeing-pair/solution.md) | Medium | Array, Dynamic Programming | One pass keeping the best values[i] + i seen so far |
| 1015 | [Smallest Integer Divisible by K](1015-smallest-integer-divisible-by-k/solution.md) | Medium | Hash Table, Math, Pigeonhole Principle | Remainder iteration with the pigeonhole principle |
| 1016 | [Binary String With Substrings Representing 1 To N](1016-binary-string-with-substrings-representing-1-to-n/solution.md) | Medium | Hash Table, String, Bit Manipulation, Sliding Window | Collect all substring values up to 30 bits in a set |
| 1017 | [Convert to Base -2](1017-convert-to-base-2/solution.md) | Medium | Math | Repeated division by -2 with non-negative remainders |
| 1019 | [Next Greater Node In Linked List](1019-next-greater-node-in-linked-list/solution.md) | Medium | Array, Linked List, Stack, Monotonic Stack | Copy to array, then a decreasing monotonic stack of indices |
| 1020 | [Number of Enclaves](1020-number-of-enclaves/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix | Flood fill from the border, count the land left unvisited |
| 1023 | [Camelcase Matching](1023-camelcase-matching/solution.md) | Medium | Array, Two Pointers, String, Trie, String Matching | Two pointers: subsequence check that rejects extra uppercase |
| 1024 | [Video Stitching](1024-video-stitching/solution.md) | Medium | Array, Dynamic Programming, Greedy | Greedy interval cover (Jump Game II style) |
| 1026 | [Maximum Difference Between Node and Ancestor](1026-maximum-difference-between-node-and-ancestor/solution.md) | Medium | Tree, Depth-First Search, Binary Tree | DFS carrying the path's min and max |
| 1027 | [Longest Arithmetic Subsequence](1027-longest-arithmetic-subsequence/solution.md) | Medium | Array, Hash Table, Binary Search, Dynamic Programming | DP over (end index, difference) with a hash map per index |
| 1029 | [Two City Scheduling](1029-two-city-scheduling/solution.md) | Medium | Array, Greedy, Sorting, Hungarian Algorithm, Successive Shortest Path Algorithm | Greedy: sort by cost difference |
| 1031 | [Maximum Sum of Two Non-Overlapping Subarrays](1031-maximum-sum-of-two-non-overlapping-subarrays/solution.md) | Medium | Array, Dynamic Programming, Sliding Window | Prefix sums with best-window-so-far, both orders |
| 1033 | [Moving Stones Until Consecutive](1033-moving-stones-until-consecutive/solution.md) | Medium | Math, Brainteaser | Case analysis on the two gaps |
| 1034 | [Coloring A Border](1034-coloring-a-border/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Matrix | Flood fill, collect border cells, paint afterwards |
| 1035 | [Uncrossed Lines](1035-uncrossed-lines/solution.md) | Medium | Array, Dynamic Programming, Longest Common Subsequence | Longest common subsequence DP (one row) |
| 1038 | [Binary Search Tree to Greater Sum Tree](1038-binary-search-tree-to-greater-sum-tree/solution.md) | Medium | Tree, Depth-First Search, Binary Search Tree, Binary Tree | Reverse in-order traversal with a running sum |
| 1039 | [Minimum Score Triangulation of Polygon](1039-minimum-score-triangulation-of-polygon/solution.md) | Medium | Array, Dynamic Programming, Triangulation, Polygons | Interval DP over the triangle on edge (i, j) |
| 1040 | [Moving Stones Until Consecutive II](1040-moving-stones-until-consecutive-ii/solution.md) | Medium | Array, Math, Sliding Window, Sorting | Sort, sliding window of width n for the minimum, gap counting for the maximum |
| 1041 | [Robot Bounded In Circle](1041-robot-bounded-in-circle/solution.md) | Medium | Math, String, Simulation | Simulate one pass, then check position and heading |
| 1042 | [Flower Planting With No Adjacent](1042-flower-planting-with-no-adjacent/solution.md) | Medium | Depth-First Search, Breadth-First Search, Graph Theory, Graph Coloring | Greedy graph coloring |
| 1043 | [Partition Array for Maximum Sum](1043-partition-array-for-maximum-sum/solution.md) | Medium | Array, Dynamic Programming | Prefix DP over the length of the last block |
| 1048 | [Longest String Chain](1048-longest-string-chain/solution.md) | Medium | Array, Hash Table, Two Pointers, String, Dynamic Programming, Sorting | Sort by length, DP over words with a hash map of predecessors |
| 1049 | [Last Stone Weight II](1049-last-stone-weight-ii/solution.md) | Medium | Array, Dynamic Programming, Knapsack Problem, 0-1 Knapsack | 0/1 knapsack subset-sum up to half the total |
| 1052 | [Grumpy Bookstore Owner](1052-grumpy-bookstore-owner/solution.md) | Medium | Array, Sliding Window | Fixed-size sliding window over the customers lost to grumpiness |
| 1053 | [Previous Permutation With One Swap](1053-previous-permutation-with-one-swap/solution.md) | Medium | Array, Greedy | Greedy: rightmost descent, swap with the leftmost copy of the largest smaller value |
| 1054 | [Distant Barcodes](1054-distant-barcodes/solution.md) | Medium | Array, Hash Table, Greedy, Sorting, Heap (Priority Queue), Counting | Fill even then odd slots by frequency |
| 1061 | [Lexicographically Smallest Equivalent String](1061-lexicographically-smallest-equivalent-string/solution.md) | Medium | String, Union-Find | Union-find on 26 letters, rooted at the smallest letter |
| 1072 | [Flip Columns For Maximum Number of Equal Rows](1072-flip-columns-for-maximum-number-of-equal-rows/solution.md) | Medium | Array, Hash Table, Matrix | Normalise each row (row or its complement) and count patterns in a hash map |
| 1073 | [Adding Two Negabinary Numbers](1073-adding-two-negabinary-numbers/solution.md) | Medium | Array, Math | Column addition in base -2 with a carry of -(sum >> 1) |
| 1079 | [Letter Tile Possibilities](1079-letter-tile-possibilities/solution.md) | Medium | Hash Table, String, Backtracking, Counting | Backtracking over letter counts |
| 1080 | [Insufficient Nodes in Root to Leaf Paths](1080-insufficient-nodes-in-root-to-leaf-paths/solution.md) | Medium | Tree, Depth-First Search, Binary Tree | Post-order DFS that prunes children with no sufficient path |
| 1081 | [Smallest Subsequence of Distinct Characters](1081-smallest-subsequence-of-distinct-characters/solution.md) | Medium | String, Stack, Greedy, Monotonic Stack | Greedy monotonic stack with last-occurrence indexes |
| 1090 | [Largest Values From Labels](1090-largest-values-from-labels/solution.md) | Medium | Array, Hash Table, Greedy, Sorting, Counting | Sort by value, greedily take items whose label still has room |
| 1091 | [Shortest Path in Binary Matrix](1091-shortest-path-in-binary-matrix/solution.md) | Medium | Array, Breadth-First Search, Matrix | BFS over the 8-connected grid |
| 1093 | [Statistics from a Large Sample](1093-statistics-from-a-large-sample/solution.md) | Medium | Array, Math, Probability and Statistics | Statistics straight from the frequency table, median by cumulative counts |
| 1094 | [Car Pooling](1094-car-pooling/solution.md) | Medium | Array, Sorting, Heap (Priority Queue), Simulation, Prefix Sum | Difference array over positions, then a running prefix sum |
| 1104 | [Path In Zigzag Labelled Binary Tree](1104-path-in-zigzag-labelled-binary-tree/solution.md) | Medium | Math, Tree, Binary Tree | Mirror the label inside its row, then halve to climb |
| 1105 | [Filling Bookcase Shelves](1105-filling-bookcase-shelves/solution.md) | Medium | Array, Dynamic Programming | Prefix DP: try every group of books for the last shelf |
| 1109 | [Corporate Flight Bookings](1109-corporate-flight-bookings/solution.md) | Medium | Array, Prefix Sum | Difference array, then a running prefix sum |
| 1110 | [Delete Nodes And Return Forest](1110-delete-nodes-and-return-forest/solution.md) | Medium | Array, Hash Table, Tree, Depth-First Search, Binary Tree | DFS that detaches deleted nodes and collects new roots |
| 1111 | [Maximum Nesting Depth of Two Valid Parentheses Strings](1111-maximum-nesting-depth-of-two-valid-parentheses-strings/solution.md) | Medium | String, Stack, Bracket Sequences | Split by parity of nesting level |
| 1123 | [Lowest Common Ancestor of Deepest Leaves](1123-lowest-common-ancestor-of-deepest-leaves/solution.md) | Medium | Hash Table, Tree, Depth-First Search, Breadth-First Search, Binary Tree, Binary Lifting, Lowest Common Ancestor, DP on Trees | Post-order DFS returning (subtree height, LCA of its deepest leaves) |
| 1124 | [Longest Well-Performing Interval](1124-longest-well-performing-interval/solution.md) | Medium | Array, Hash Table, Stack, Monotonic Stack, Prefix Sum | +1/-1 prefix sums with a map of first occurrences |
| 1129 | [Shortest Path with Alternating Colors](1129-shortest-path-with-alternating-colors/solution.md) | Medium | Breadth-First Search, Graph Theory | BFS over (node, color of last edge) states |
| 1130 | [Minimum Cost Tree From Leaf Values](1130-minimum-cost-tree-from-leaf-values/solution.md) | Medium | Array, Dynamic Programming, Stack, Greedy, Monotonic Stack, Cartesian Tree | Greedy: remove the smallest leaf first, with a decreasing monotonic stack |
| 1131 | [Maximum of Absolute Value Expression](1131-maximum-of-absolute-value-expression/solution.md) | Medium | Array, Math | Expand absolute values into 4 sign cases, max minus min |
| 1138 | [Alphabet Board Path](1138-alphabet-board-path/solution.md) | Medium | Hash Table, String | Grid coordinates with a safe move order |
| 1139 | [Largest 1-Bordered Square](1139-largest-1-bordered-square/solution.md) | Medium | Array, Dynamic Programming, Matrix | Prefix runs of 1s (left and up) per cell |
| 1140 | [Stone Game II](1140-stone-game-ii/solution.md) | Medium | Array, Math, Dynamic Programming, Minimax, Prefix Sum, Game Theory, Zero-Sum Game | Minimax DP over (start index, M) with suffix sums |
| 1143 | [Longest Common Subsequence](1143-longest-common-subsequence/solution.md) | Medium | String, Dynamic Programming, Longest Common Subsequence | 2D prefix DP compressed to one row |
| 1144 | [Decrease Elements To Make Array Zigzag](1144-decrease-elements-to-make-array-zigzag/solution.md) | Medium | Array, Greedy | Greedy: try both parities, lower each valley below its neighbours |
| 1145 | [Binary Tree Coloring Game](1145-binary-tree-coloring-game/solution.md) | Medium | Tree, Depth-First Search, Binary Tree | Count the three regions around x and check if one holds a majority |
| 1146 | [Snapshot Array](1146-snapshot-array/solution.md) | Medium | Array, Hash Table, Binary Search, Design, Persistent Data Structure | Per-index change history with binary search by snap id |
| 1155 | [Number of Dice Rolls With Target Sum](1155-number-of-dice-rolls-with-target-sum/solution.md) | Medium | Dynamic Programming | DP over sums, one die at a time, with a sliding window sum |
| 1156 | [Swap For Longest Repeated Character Substring](1156-swap-for-longest-repeated-character-substring/solution.md) | Medium | Hash Table, String, Sliding Window | Group runs, then extend one run or join two runs split by one character |
| 1161 | [Maximum Level Sum of a Binary Tree](1161-maximum-level-sum-of-a-binary-tree/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Level-order BFS |
| 1162 | [As Far from Land as Possible](1162-as-far-from-land-as-possible/solution.md) | Medium | Array, Dynamic Programming, Breadth-First Search, Matrix | Multi-source BFS from all land cells |
| 1169 | [Invalid Transactions](1169-invalid-transactions/solution.md) | Medium | Array, Hash Table, String, Sorting | Group by name, pairwise check within each group |
| 1170 | [Compare Strings by Frequency of the Smallest Character](1170-compare-strings-by-frequency-of-the-smallest-character/solution.md) | Medium | Array, Hash Table, String, Binary Search, Sorting | Bucket counts of f(word) with suffix sums |
| 1171 | [Remove Zero Sum Consecutive Nodes from Linked List](1171-remove-zero-sum-consecutive-nodes-from-linked-list/solution.md) | Medium | Hash Table, Linked List | Prefix sums with a last-occurrence map, two passes |
| 1177 | [Can Make Palindrome from Substring](1177-can-make-palindrome-from-substring/solution.md) | Medium | Array, Hash Table, String, Bit Manipulation, Prefix Sum | Prefix XOR of letter-parity bitmasks |
| 1186 | [Maximum Subarray Sum with One Deletion](1186-maximum-subarray-sum-with-one-deletion/solution.md) | Medium | Array, Dynamic Programming | Two-state Kadane DP (kept / one deleted) |
| 1190 | [Reverse Substrings Between Each Pair of Parentheses](1190-reverse-substrings-between-each-pair-of-parentheses/solution.md) | Medium | String, Stack, Bracket Sequences | Stack-matched pairs, then a wormhole walk that flips direction |
| 1191 | [K-Concatenation Maximum Sum](1191-k-concatenation-maximum-sum/solution.md) | Medium | Array, Dynamic Programming | Kadane on two copies plus (k - 2) times a positive total |
| 1201 | [Ugly Number III](1201-ugly-number-iii/solution.md) | Medium | Math, Binary Search, Combinatorics, Number Theory, Least Common Multiple, Euclidean Algorithm, Greatest Common Divisor, Inclusion-Exclusion Principle | Binary search on the answer with inclusion-exclusion counting |
| 1202 | [Smallest String With Swaps](1202-smallest-string-with-swaps/solution.md) | Medium | Array, Hash Table, String, Depth-First Search, Breadth-First Search, Union-Find, Sorting | Union-find components, then sort each component's letters |
| 1208 | [Get Equal Substrings Within Budget](1208-get-equal-substrings-within-budget/solution.md) | Medium | String, Binary Search, Sliding Window, Prefix Sum | Sliding window over per-position costs |
| 1209 | [Remove All Adjacent Duplicates in String II](1209-remove-all-adjacent-duplicates-in-string-ii/solution.md) | Medium | String, Stack | Stack of (character, run length) pairs |
| 1218 | [Longest Arithmetic Subsequence of Given Difference](1218-longest-arithmetic-subsequence-of-given-difference/solution.md) | Medium | Array, Hash Table, Dynamic Programming | DP keyed by value in a hash map |
| 1219 | [Path with Maximum Gold](1219-path-with-maximum-gold/solution.md) | Medium | Array, Backtracking, Matrix | Backtracking DFS from every gold cell |
| 1222 | [Queens That Can Attack the King](1222-queens-that-can-attack-the-king/solution.md) | Medium | Array, Matrix, Simulation | Walk the 8 rays out from the king |
| 1227 | [Airplane Seat Assignment Probability](1227-airplane-seat-assignment-probability/solution.md) | Medium | Math, Dynamic Programming, Brainteaser, Probability and Statistics | Symmetry argument (closed form) |
| 1233 | [Remove Sub-Folders from the Filesystem](1233-remove-sub-folders-from-the-filesystem/solution.md) | Medium | Array, String, Depth-First Search, Trie | Sort, then compare with the last kept folder plus a slash |
| 1234 | [Replace the Substring for Balanced String](1234-replace-the-substring-for-balanced-string/solution.md) | Medium | String, Sliding Window | Shortest window whose outside stays within quota |
| 1237 | [Find Positive Integer Solution for a Given Equation](1237-find-positive-integer-solution-for-a-given-equation/solution.md) | Medium | Math, Two Pointers, Binary Search, Interactive | Two pointers on a monotone grid (staircase walk) |
| 1238 | [Circular Permutation in Binary Representation](1238-circular-permutation-in-binary-representation/solution.md) | Medium | Math, Backtracking, Bit Manipulation | Gray code shifted by XOR with start |
| 1239 | [Maximum Length of a Concatenated String with Unique Characters](1239-maximum-length-of-a-concatenated-string-with-unique-characters/solution.md) | Medium | Array, String, Backtracking, Bit Manipulation | Backtracking over subsets with letter bitmasks |
| 1247 | [Minimum Swaps to Make Strings Equal](1247-minimum-swaps-to-make-strings-equal/solution.md) | Medium | Math, String, Greedy | Count the two kinds of mismatch and pair them greedily |
| 1248 | [Count Number of Nice Subarrays](1248-count-number-of-nice-subarrays/solution.md) | Medium | Array, Hash Table, Math, Sliding Window, Prefix Sum | Prefix counts of odd numbers |
| 1249 | [Minimum Remove to Make Valid Parentheses](1249-minimum-remove-to-make-valid-parentheses/solution.md) | Medium | String, Stack | Stack of open-bracket indexes, drop unmatched brackets |
| 1253 | [Reconstruct a 2-Row Binary Matrix](1253-reconstruct-a-2-row-binary-matrix/solution.md) | Medium | Array, Greedy, Matrix | Greedy: place the forced 2-columns, then split the 1-columns |
| 1254 | [Number of Closed Islands](1254-number-of-closed-islands/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix | Flood fill: sink border islands, then count the rest |
| 1261 | [Find Elements in a Contaminated Binary Tree](1261-find-elements-in-a-contaminated-binary-tree/solution.md) | Medium | Hash Table, Tree, Depth-First Search, Breadth-First Search, Design, Binary Tree | DFS recovery of heap-style values into a hash set |
| 1262 | [Greatest Sum Divisible by Three](1262-greatest-sum-divisible-by-three/solution.md) | Medium | Array, Dynamic Programming, Greedy, Sorting | DP over the remainder mod 3 |
| 1267 | [Count Servers that Communicate](1267-count-servers-that-communicate/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix, Counting | Row and column counts, two passes |
| 1268 | [Search Suggestions System](1268-search-suggestions-system/solution.md) | Medium | Array, String, Binary Search, Trie, Sorting, Heap (Priority Queue) | Sort, then lower-bound binary search per prefix |
| 1276 | [Number of Burgers with No Waste of Ingredients](1276-number-of-burgers-with-no-waste-of-ingredients/solution.md) | Medium | Math | Solve a 2 x 2 linear system, check integrality and signs |
| 1277 | [Count Square Submatrices with All Ones](1277-count-square-submatrices-with-all-ones/solution.md) | Medium | Array, Dynamic Programming, Matrix | Largest-square DP; each cell's value counts the squares ending there |
| 1282 | [Group the People Given the Group Size They Belong To](1282-group-the-people-given-the-group-size-they-belong-to/solution.md) | Medium | Array, Hash Table, Greedy | Greedy bucketing by group size |
| 1283 | [Find the Smallest Divisor Given a Threshold](1283-find-the-smallest-divisor-given-a-threshold/solution.md) | Medium | Array, Binary Search | Binary search on the answer |
| 1286 | [Iterator for Combination](1286-iterator-for-combination/solution.md) | Medium | String, Backtracking, Design, Iterator | Next combination by advancing an index array |
| 1288 | [Remove Covered Intervals](1288-remove-covered-intervals/solution.md) | Medium | Array, Sorting | Sort by start, longest first, and track the furthest end |
| 1291 | [Sequential Digits](1291-sequential-digits/solution.md) | Medium | Enumeration | Enumerate windows of "123456789" by length |
| 1292 | [Maximum Side Length of a Square with Sum Less than or Equal to Threshold](1292-maximum-side-length-of-a-square-with-sum-less-than-or-equal-to-threshold/solution.md) | Medium | Array, Binary Search, Matrix, Prefix Sum | 2D prefix sums, grow the best side by one |
| 1296 | [Divide Array in Sets of K Consecutive Numbers](1296-divide-array-in-sets-of-k-consecutive-numbers/solution.md) | Medium | Array, Hash Table, Greedy, Sorting | Greedy from the smallest value with a count map |
| 1297 | [Maximum Number of Occurrences of a Substring](1297-maximum-number-of-occurrences-of-a-substring/solution.md) | Medium | Hash Table, String, Sliding Window | Fixed window of minSize plus a substring count map |
| 1300 | [Sum of Mutated Array Closest to Target](1300-sum-of-mutated-array-closest-to-target/solution.md) | Medium | Array, Binary Search, Sorting | Sort, then solve for the cap on the right segment |
| 1302 | [Deepest Leaves Sum](1302-deepest-leaves-sum/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Binary Tree | BFS level by level, keep the last level's sum |
| 1305 | [All Elements in Two Binary Search Trees](1305-all-elements-in-two-binary-search-trees/solution.md) | Medium | Tree, Depth-First Search, Binary Search Tree, Sorting, Binary Tree | In-order traversal of each BST, then merge two sorted lists |
| 1306 | [Jump Game III](1306-jump-game-iii/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search | BFS over indexes with a visited array |
| 1310 | [XOR Queries of a Subarray](1310-xor-queries-of-a-subarray/solution.md) | Medium | Array, Bit Manipulation, Prefix Sum | Prefix XOR: range XOR = prefix[r+1] ^ prefix[l] |
| 1311 | [Get Watched Videos by Your Friends](1311-get-watched-videos-by-your-friends/solution.md) | Medium | Array, Hash Table, Breadth-First Search, Graph Theory, Sorting | Level-by-level BFS, then count and sort by (frequency, name) |
| 1314 | [Matrix Block Sum](1314-matrix-block-sum/solution.md) | Medium | Array, Matrix, Prefix Sum | 2D prefix sums with clamped rectangle bounds |
| 1315 | [Sum of Nodes with Even-Valued Grandparent](1315-sum-of-nodes-with-even-valued-grandparent/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Binary Tree | DFS carrying parent and grandparent parity |
| 1318 | [Minimum Flips to Make a OR b Equal to c](1318-minimum-flips-to-make-a-or-b-equal-to-c/solution.md) | Medium | Bit Manipulation | Independent per-bit counting |
| 1319 | [Number of Operations to Make Network Connected](1319-number-of-operations-to-make-network-connected/solution.md) | Medium | Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Union-Find component count |
| 1324 | [Print Words Vertically](1324-print-words-vertically/solution.md) | Medium | Array, String, Simulation | Column-wise simulation with right trim |
| 1325 | [Delete Leaves With a Given Value](1325-delete-leaves-with-a-given-value/solution.md) | Medium | Tree, Depth-First Search, Binary Tree | Post-order pruning |
| 1328 | [Break a Palindrome](1328-break-a-palindrome/solution.md) | Medium | String, Greedy | Greedy: first non-'a' in the left half, else last char to 'b' |
| 1329 | [Sort the Matrix Diagonally](1329-sort-the-matrix-diagonally/solution.md) | Medium | Array, Sorting, Matrix | Collect, sort and write back each diagonal |
| 1333 | [Filter Restaurants by Vegan-Friendly, Price and Distance](1333-filter-restaurants-by-vegan-friendly-price-and-distance/solution.md) | Medium | Array, Sorting | Filter, then sort by a composite key |
| 1334 | [Find the City With the Smallest Number of Neighbors at a Threshold Distance](1334-find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/solution.md) | Medium | Dynamic Programming, Graph Theory, Shortest Path, Dijkstra's Algorithm, Bellman–Ford Algorithm, Floyd–Warshall Algorithm | Floyd–Warshall all-pairs shortest paths |
| 1338 | [Reduce Array Size to The Half](1338-reduce-array-size-to-the-half/solution.md) | Medium | Array, Hash Table, Greedy, Sorting, Heap (Priority Queue) | Greedy: remove the most frequent values first |
| 1339 | [Maximum Product of Splitted Binary Tree](1339-maximum-product-of-splitted-binary-tree/solution.md) | Medium | Tree, Depth-First Search, Binary Tree | Subtree sums in post-order, best split near half the total |
| 1343 | [Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold](1343-number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/solution.md) | Medium | Array, Sliding Window | Fixed-size sliding window sum |
| 1344 | [Angle Between Hands of a Clock](1344-angle-between-hands-of-a-clock/solution.md) | Medium | Math | Angular speed of each hand, take the smaller arc |
| 1347 | [Minimum Number of Steps to Make Two Strings Anagram](1347-minimum-number-of-steps-to-make-two-strings-anagram/solution.md) | Medium | Hash Table, String, Counting | Letter count difference, sum the positive part |
| 1348 | [Tweet Counts Per Frequency](1348-tweet-counts-per-frequency/solution.md) | Medium | Hash Table, String, Binary Search, Design, Sorting, Ordered Set | Sorted time lists per name, binary search and bucket by chunk |
| 1352 | [Product of the Last K Numbers](1352-product-of-the-last-k-numbers/solution.md) | Medium | Array, Math, Design, Data Stream, Prefix Sum | Prefix products reset at every zero |
| 1353 | [Maximum Number of Events That Can Be Attended](1353-maximum-number-of-events-that-can-be-attended/solution.md) | Medium | Array, Greedy, Sorting, Heap (Priority Queue) | Day sweep with a min-heap of end days (earliest deadline first) |
| 1357 | [Apply Discount Every n Orders](1357-apply-discount-every-n-orders/solution.md) | Medium | Array, Hash Table, Design | Price lookup table plus a customer counter |
| 1358 | [Number of Substrings Containing All Three Characters](1358-number-of-substrings-containing-all-three-characters/solution.md) | Medium | Hash Table, String, Sliding Window | Count by right end using the last position of each letter |
| 1361 | [Validate Binary Tree Nodes](1361-validate-binary-tree-nodes/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Binary Tree | In-degree check for a unique root, then BFS to confirm all nodes are reached |
| 1362 | [Closest Divisors](1362-closest-divisors/solution.md) | Medium | Math, Prime Factorization | Scan divisors downward from the square root |
| 1366 | [Rank Teams by Votes](1366-rank-teams-by-votes/solution.md) | Medium | Array, Hash Table, String, Sorting, Counting | Per-position vote counts as a sort key |
| 1367 | [Linked List in Binary Tree](1367-linked-list-in-binary-tree/solution.md) | Medium | Linked List, Tree, Depth-First Search, Binary Tree | KMP automaton carried down a tree DFS |
| 1371 | [Find the Longest Substring Containing Vowels in Even Counts](1371-find-the-longest-substring-containing-vowels-in-even-counts/solution.md) | Medium | Hash Table, String, Bit Manipulation, Prefix Sum | Prefix parity bitmask with first-occurrence table |
| 1372 | [Longest ZigZag Path in a Binary Tree](1372-longest-zigzag-path-in-a-binary-tree/solution.md) | Medium | Dynamic Programming, Tree, Depth-First Search, Binary Tree, DP on Trees | Top-down DFS carrying the zigzag length for each last direction |
| 1375 | [Number of Times Binary String Is Prefix-Aligned](1375-number-of-times-binary-string-is-prefix-aligned/solution.md) | Medium | Array | Running prefix maximum |
| 1376 | [Time Needed to Inform All Employees](1376-time-needed-to-inform-all-employees/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search | DFS over the management tree |
| 1381 | [Design a Stack With Increment Operation](1381-design-a-stack-with-increment-operation/solution.md) | Medium | Array, Stack, Design | Lazy increments on an array stack |
| 1382 | [Balance a Binary Search Tree](1382-balance-a-binary-search-tree/solution.md) | Medium | Divide and Conquer, Greedy, Tree, Depth-First Search, Binary Search Tree, Binary Tree | In-order to a sorted list, then rebuild from the middle out |
| 1386 | [Cinema Seat Allocation](1386-cinema-seat-allocation/solution.md) | Medium | Array, Hash Table, Greedy, Bit Manipulation | Per-row bitmask of reserved seats |
| 1387 | [Sort Integers by The Power Value](1387-sort-integers-by-the-power-value/solution.md) | Medium | Dynamic Programming, Memoization, Sorting | Memoized Collatz steps and custom sort |
| 1390 | [Four Divisors](1390-four-divisors/solution.md) | Medium | Array, Math, Prime Factorization, Sieve Theory | Divisor enumeration up to the square root |
| 1391 | [Check if There is a Valid Path in a Grid](1391-check-if-there-is-a-valid-path-in-a-grid/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix | DFS with two-way connection check |
| 1395 | [Count Number of Teams](1395-count-number-of-teams/solution.md) | Medium | Array, Dynamic Programming, Binary Indexed Tree, Segment Tree | Fix the middle element and count both sides |
| 1396 | [Design Underground System](1396-design-underground-system/solution.md) | Medium | Hash Table, String, Design | Two hash maps: open trips and running totals per route |
| 1400 | [Construct K Palindrome Strings](1400-construct-k-palindrome-strings/solution.md) | Medium | Hash Table, String, Greedy, Counting | Count letters with odd frequency |
| 1401 | [Circle and Rectangle Overlapping](1401-circle-and-rectangle-overlapping/solution.md) | Medium | Math, Geometry | Clamp the centre into the rectangle, compare squared distance |
| 1404 | [Number of Steps to Reduce a Number in Binary Representation to One](1404-number-of-steps-to-reduce-a-number-in-binary-representation-to-one/solution.md) | Medium | String, Bit Manipulation, Simulation | Right-to-left scan with a carry |
| 1405 | [Longest Happy String](1405-longest-happy-string/solution.md) | Medium | String, Greedy, Heap (Priority Queue) | Greedy: write the most plentiful letter that does not make a triple |
| 1409 | [Queries on a Permutation With Key](1409-queries-on-a-permutation-with-key/solution.md) | Medium | Array, Binary Indexed Tree, Simulation, Sqrt Decomposition | Fenwick tree over slots with free space reserved at the front |
| 1410 | [HTML Entity Parser](1410-html-entity-parser/solution.md) | Medium | Hash Table, String | Single left-to-right scan matching entities at each '&' |
| 1414 | [Find the Minimum Number of Fibonacci Numbers Whose Sum Is K](1414-find-the-minimum-number-of-fibonacci-numbers-whose-sum-is-k/solution.md) | Medium | Math, Greedy | Greedy: subtract the largest Fibonacci number that fits (Zeckendorf) |
| 1415 | [The k-th Lexicographical String of All Happy Strings of Length n](1415-the-k-th-lexicographical-string-of-all-happy-strings-of-length-n/solution.md) | Medium | String, Backtracking | Direct construction by counting block sizes (2^(n-1) per first letter) |
| 1418 | [Display Table of Food Orders in a Restaurant](1418-display-table-of-food-orders-in-a-restaurant/solution.md) | Medium | Array, Hash Table, String, Sorting, Ordered Set | Count per (table, food) in nested hash maps, then sort tables numerically and foods by name |
| 1419 | [Minimum Number of Frogs Croaking](1419-minimum-number-of-frogs-croaking/solution.md) | Medium | String, Counting | Count frogs waiting at each stage of 'croak'; answer is the peak number of unfinished croaks |
| 1423 | [Maximum Points You Can Obtain from Cards](1423-maximum-points-you-can-obtain-from-cards/solution.md) | Medium | Array, Sliding Window, Prefix Sum | Complement: minimum-sum sliding window of the n - k cards left behind |
| 1424 | [Diagonal Traverse II](1424-diagonal-traverse-ii/solution.md) | Medium | Array, Sorting, Heap (Priority Queue) | Bucket cells by row + col, filling rows from the bottom up |
| 1432 | [Max Difference You Can Get From Changing an Integer](1432-max-difference-you-can-get-from-changing-an-integer/solution.md) | Medium | Math, Greedy | Greedy digit replacement for the largest and smallest values |
| 1433 | [Check If a String Can Break Another String](1433-check-if-a-string-can-break-another-string/solution.md) | Medium | String, Greedy, Sorting | Sort both strings (counting sort) and compare position by position |
| 1438 | [Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](1438-longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/solution.md) | Medium | Array, Queue, Sliding Window, Heap (Priority Queue), Ordered Set, Monotonic Queue | Sliding window with monotonic max and min deques |
| 1441 | [Build an Array With Stack Operations](1441-build-an-array-with-stack-operations/solution.md) | Medium | Array, Stack, Simulation | Simulation: push every number up to the last target, pop the unwanted ones |
| 1442 | [Count Triplets That Can Form Two Arrays of Equal XOR](1442-count-triplets-that-can-form-two-arrays-of-equal-xor/solution.md) | Medium | Array, Hash Table, Math, Bit Manipulation, Prefix Sum | Prefix XOR with count and index sum per value |
| 1443 | [Minimum Time to Collect All Apples in a Tree](1443-minimum-time-to-collect-all-apples-in-a-tree/solution.md) | Medium | Hash Table, Tree, Depth-First Search, Breadth-First Search, DP on Trees | Count edges above subtrees that contain an apple |
| 1447 | [Simplified Fractions](1447-simplified-fractions/solution.md) | Medium | Math, String, Number Theory, Euclidean Algorithm, Greatest Common Divisor | Enumerate pairs and keep those with gcd 1 |
| 1448 | [Count Good Nodes in Binary Tree](1448-count-good-nodes-in-binary-tree/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Binary Tree | DFS passing down the path maximum |
| 1451 | [Rearrange Words in a Sentence](1451-rearrange-words-in-a-sentence/solution.md) | Medium | String, Sorting | Stable sort of words by length |
| 1452 | [People Whose List of Favorite Companies Is Not a Subset of Another List](1452-people-whose-list-of-favorite-companies-is-not-a-subset-of-another-list/solution.md) | Medium | Array, Hash Table, String | Hash sets with pairwise subset checks |
| 1456 | [Maximum Number of Vowels in a Substring of Given Length](1456-maximum-number-of-vowels-in-a-substring-of-given-length/solution.md) | Medium | String, Sliding Window | Fixed-size sliding window |
| 1457 | [Pseudo-Palindromic Paths in a Binary Tree](1457-pseudo-palindromic-paths-in-a-binary-tree/solution.md) | Medium | Bit Manipulation, Tree, Depth-First Search, Breadth-First Search, Binary Tree | DFS carrying a parity bitmask |
| 1461 | [Check If a String Contains All Binary Codes of Size K](1461-check-if-a-string-contains-all-binary-codes-of-size-k/solution.md) | Medium | Hash Table, String, Bit Manipulation, Rolling Hash, Hash Function, Directed Acyclic Graph | Rolling bitmask over fixed windows |
| 1462 | [Course Schedule IV](1462-course-schedule-iv/solution.md) | Medium | Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort | Topological order with propagated reachability |
| 1465 | [Maximum Area of a Piece of Cake After Horizontal and Vertical Cuts](1465-maximum-area-of-a-piece-of-cake-after-horizontal-and-vertical-cuts/solution.md) | Medium | Array, Greedy, Sorting | Sort cuts, multiply the widest gap in each direction |
| 1466 | [Reorder Routes to Make All Paths Lead to the City Zero](1466-reorder-routes-to-make-all-paths-lead-to-the-city-zero/solution.md) | Medium | Depth-First Search, Breadth-First Search, Graph Theory | BFS from city 0 counting edges that point away |
| 1471 | [The k Strongest Values in an Array](1471-the-k-strongest-values-in-an-array/solution.md) | Medium | Array, Two Pointers, Sorting | Sort, then two pointers from both ends |
| 1472 | [Design Browser History](1472-design-browser-history/solution.md) | Medium | Array, Linked List, Stack, Design, Doubly-Linked List, Data Stream | Array with a cursor and a live-end index |
| 1476 | [Subrectangle Queries](1476-subrectangle-queries/solution.md) | Medium | Array, Design, Matrix | Update log scanned newest first |
| 1477 | [Find Two Non-overlapping Sub-arrays Each With Target Sum](1477-find-two-non-overlapping-sub-arrays-each-with-target-sum/solution.md) | Medium | Array, Hash Table, Binary Search, Dynamic Programming, Sliding Window | Sliding window with best-length-so-far prefix array |
| 1481 | [Least Number of Unique Integers after K Removals](1481-least-number-of-unique-integers-after-k-removals/solution.md) | Medium | Array, Hash Table, Greedy, Sorting, Counting | Count frequencies, remove the rarest values first |
| 1482 | [Minimum Number of Days to Make m Bouquets](1482-minimum-number-of-days-to-make-m-bouquets/solution.md) | Medium | Array, Binary Search | Binary search on the answer (day) |
| 1487 | [Making File Names Unique](1487-making-file-names-unique/solution.md) | Medium | Array, Hash Table, String | Hash map remembering the next suffix to try for each name |
| 1488 | [Avoid Flood in The City](1488-avoid-flood-in-the-city/solution.md) | Medium | Array, Hash Table, Binary Search, Greedy, Heap (Priority Queue) | Greedy: earliest free dry day after the lake filled, found with union-find |
| 1492 | [The kth Factor of n](1492-the-kth-factor-of-n/solution.md) | Medium | Math, Number Theory, Prime Factorization | Divisor pairs up to sqrt(n), small ones forward then large ones backward |
| 1493 | [Longest Subarray of 1's After Deleting One Element](1493-longest-subarray-of-1s-after-deleting-one-element/solution.md) | Medium | Array, Dynamic Programming, Sliding Window | Sliding window holding at most one zero |
| 1497 | [Check If Array Pairs Are Divisible by k](1497-check-if-array-pairs-are-divisible-by-k/solution.md) | Medium | Array, Hash Table, Counting | Count remainders and match r with k - r |
| 1498 | [Number of Subsequences That Satisfy the Given Sum Condition](1498-number-of-subsequences-that-satisfy-the-given-sum-condition/solution.md) | Medium | Array, Two Pointers, Binary Search, Sorting | Sort, then two pointers counting 2^(right-left) subsets per minimum |
| 1503 | [Last Moment Before All Ants Fall Out of a Plank](1503-last-moment-before-all-ants-fall-out-of-a-plank/solution.md) | Medium | Array, Brainteaser, Simulation | Treat colliding ants as passing through each other |
| 1504 | [Count Submatrices With All Ones](1504-count-submatrices-with-all-ones/solution.md) | Medium | Array, Dynamic Programming, Stack, Matrix, Monotonic Stack | Column heights per row plus a monotonic stack counting submatrices per bottom-right corner |
| 1508 | [Range Sum of Sorted Subarray Sums](1508-range-sum-of-sorted-subarray-sums/solution.md) | Medium | Array, Two Pointers, Binary Search, Sorting, Prefix Sum | Binary search on the k-th sum with a sliding window over prefix sums |
| 1509 | [Minimum Difference Between Largest and Smallest Value in Three Moves](1509-minimum-difference-between-largest-and-smallest-value-in-three-moves/solution.md) | Medium | Array, Greedy, Sorting | Sort and try the four ways to drop three extremes |
| 1513 | [Number of Substrings With Only 1s](1513-number-of-substrings-with-only-1s/solution.md) | Medium | Math, String | Count substrings ending at each position from the current run length |
| 1514 | [Path with Maximum Probability](1514-path-with-maximum-probability/solution.md) | Medium | Array, Graph Theory, Heap (Priority Queue), Shortest Path, Dijkstra's Algorithm | Dijkstra with a max-heap on the product of probabilities |
| 1519 | [Number of Nodes in the Sub-Tree With the Same Label](1519-number-of-nodes-in-the-sub-tree-with-the-same-label/solution.md) | Medium | Hash Table, Tree, Depth-First Search, Breadth-First Search, Counting, DP on Trees | Iterative DFS: label counter before entering vs after leaving a node |
| 1524 | [Number of Sub-arrays With Odd Sum](1524-number-of-sub-arrays-with-odd-sum/solution.md) | Medium | Array, Math, Dynamic Programming, Prefix Sum | Count prefix sums by parity |
| 1525 | [Number of Good Ways to Split a String](1525-number-of-good-ways-to-split-a-string/solution.md) | Medium | Hash Table, String, Dynamic Programming, Bit Manipulation, Prefix Sum | Sweep the split point, tracking distinct letters on each side |
| 1529 | [Minimum Suffix Flips](1529-minimum-suffix-flips/solution.md) | Medium | String, Greedy | Count the changes between neighbours, starting from '0' |
| 1530 | [Number of Good Leaf Nodes Pairs](1530-number-of-good-leaf-nodes-pairs/solution.md) | Medium | Tree, Depth-First Search, Binary Tree, DP on Trees | Post-order DFS returning leaf counts per depth |
| 1535 | [Find the Winner of an Array Game](1535-find-the-winner-of-an-array-game/solution.md) | Medium | Array, Simulation | One-pass champion tracking with a win streak counter |
| 1536 | [Minimum Swaps to Arrange a Binary Grid](1536-minimum-swaps-to-arrange-a-binary-grid/solution.md) | Medium | Array, Greedy, Matrix | Greedy: trailing-zero counts, bubble the nearest fitting row up |
| 1540 | [Can Convert String in K Moves](1540-can-convert-string-in-k-moves/solution.md) | Medium | Hash Table, String | Count positions per shift amount; repeated shifts wait 26 moves each |
| 1541 | [Minimum Insertions to Balance a Parentheses String](1541-minimum-insertions-to-balance-a-parentheses-string/solution.md) | Medium | String, Stack, Greedy, Bracket Sequences | Greedy scan counting open brackets, reading ')' in pairs |
| 1545 | [Find Kth Bit in Nth Binary String](1545-find-kth-bit-in-nth-binary-string/solution.md) | Medium | String, Recursion, Simulation | Mirror k into the left half, tracking inversions |
| 1546 | [Maximum Number of Non-Overlapping Subarrays With Sum Equals Target](1546-maximum-number-of-non-overlapping-subarrays-with-sum-equals-target/solution.md) | Medium | Array, Hash Table, Greedy, Prefix Sum | Greedy earliest end with a resettable prefix-sum set |
| 1551 | [Minimum Operations to Make Array Equal](1551-minimum-operations-to-make-array-equal/solution.md) | Medium | Math | Closed form: sum of distances to the mean |
| 1552 | [Magnetic Force Between Two Balls](1552-magnetic-force-between-two-balls/solution.md) | Medium | Array, Binary Search, Sorting | Binary search on the answer with a greedy feasibility check |
| 1557 | [Minimum Number of Vertices to Reach All Nodes](1557-minimum-number-of-vertices-to-reach-all-nodes/solution.md) | Medium | Graph Theory, Directed Acyclic Graph | Collect the vertices with in-degree zero |
| 1558 | [Minimum Numbers of Function Calls to Make Target Array](1558-minimum-numbers-of-function-calls-to-make-target-array/solution.md) | Medium | Array, Greedy, Bit Manipulation | Count set bits, plus the shared doublings of the widest number |
| 1559 | [Detect Cycles in 2D Grid](1559-detect-cycles-in-2d-grid/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix | Union-find over same-letter neighbours; an edge inside one set closes a cycle |
| 1561 | [Maximum Number of Coins You Can Get](1561-maximum-number-of-coins-you-can-get/solution.md) | Medium | Array, Math, Greedy, Sorting, Game Theory | Sort; give Bob the smallest third and take every second pile of the rest |
| 1562 | [Find Latest Group of Size M](1562-find-latest-group-of-size-m/solution.md) | Medium | Array, Hash Table, Binary Search, Simulation | Track group lengths at the group ends and a count of size-m groups |
| 1567 | [Maximum Length of Subarray With Positive Product](1567-maximum-length-of-subarray-with-positive-product/solution.md) | Medium | Array, Dynamic Programming, Greedy | DP on positive and negative run lengths |
| 1573 | [Number of Ways to Split a String](1573-number-of-ways-to-split-a-string/solution.md) | Medium | Math, String | Count gaps between the boundary ones |
| 1574 | [Shortest Subarray to be Removed to Make Array Sorted](1574-shortest-subarray-to-be-removed-to-make-array-sorted/solution.md) | Medium | Array, Two Pointers, Binary Search, Stack, Monotonic Stack | Sorted prefix and suffix joined with two pointers |
| 1577 | [Number of Ways Where Square of Number Is Equal to Product of Two Numbers](1577-number-of-ways-where-square-of-number-is-equal-to-product-of-two-numbers/solution.md) | Medium | Array, Hash Table, Math, Two Pointers | Frequency map of the other array, pair counting |
| 1578 | [Minimum Time to Make Rope Colorful](1578-minimum-time-to-make-rope-colorful/solution.md) | Medium | Array, String, Dynamic Programming, Greedy | Greedy: keep the costliest balloon of each run |
| 1583 | [Count Unhappy Friends](1583-count-unhappy-friends/solution.md) | Medium | Array, Simulation | Preference rank table, check friends preferred over the partner |
| 1584 | [Min Cost to Connect All Points](1584-min-cost-to-connect-all-points/solution.md) | Medium | Array, Union-Find, Graph Theory, Minimum Spanning Tree, Prim's Algorithm, Kruskal's Algorithm, Borůvka's Algorithm | Dense Prim's MST in O(n^2) without a heap |
| 1589 | [Maximum Sum Obtained of Any Permutation](1589-maximum-sum-obtained-of-any-permutation/solution.md) | Medium | Array, Greedy, Sorting, Prefix Sum | Difference array for index frequencies, then pair sorted values with sorted frequencies |
| 1590 | [Make Sum Divisible by P](1590-make-sum-divisible-by-p/solution.md) | Medium | Array, Hash Table, Prefix Sum | Prefix remainders in a hash map (latest index per remainder) |
| 1593 | [Split a String Into the Max Number of Unique Substrings](1593-split-a-string-into-the-max-number-of-unique-substrings/solution.md) | Medium | Hash Table, String, Backtracking | Backtracking with a used set and pruning |
| 1594 | [Maximum Non Negative Product in a Matrix](1594-maximum-non-negative-product-in-a-matrix/solution.md) | Medium | Array, Dynamic Programming, Matrix | Grid DP tracking max and min products |
| 1599 | [Maximum Profit of Operating a Centennial Wheel](1599-maximum-profit-of-operating-a-centennial-wheel/solution.md) | Medium | Array, Simulation | Step-by-step simulation tracking the best prefix |
| 1600 | [Throne Inheritance](1600-throne-inheritance/solution.md) | Medium | Hash Table, Tree, Depth-First Search, Design | Family tree with lazy death marks, preorder DFS |
| 1604 | [Alert Using Same Key-Card Three or More Times in a One Hour Period](1604-alert-using-same-key-card-three-or-more-times-in-a-one-hour-period/solution.md) | Medium | Array, Hash Table, String, Sorting | Group times by name, sort, compare each time with the one two places back |
| 1605 | [Find Valid Matrix Given Row and Column Sums](1605-find-valid-matrix-given-row-and-column-sums/solution.md) | Medium | Array, Greedy, Matrix, Flow Network | Greedy min(row, column) fill, northwest-corner walk |
| 1609 | [Even Odd Tree](1609-even-odd-tree/solution.md) | Medium | Tree, Breadth-First Search, Binary Tree | Level-order BFS checking parity and strict order per level |
| 1615 | [Maximal Network Rank](1615-maximal-network-rank/solution.md) | Medium | Graph Theory | Degrees plus adjacency matrix, try every pair |
| 1616 | [Split Two Strings to Make Palindrome](1616-split-two-strings-to-make-palindrome/solution.md) | Medium | Two Pointers, String | Greedy two pointers across both strings, then check the middle |
| 1620 | [Coordinate With Maximum Network Quality](1620-coordinate-with-maximum-network-quality/solution.md) | Medium | Array, Enumeration | Brute-force scan of every grid point |
| 1621 | [Number of Sets of K Non-Overlapping Line Segments](1621-number-of-sets-of-k-non-overlapping-line-segments/solution.md) | Medium | Math, Dynamic Programming, Combinatorics, Prefix Sum | Stars and bars: binomial C(n + k - 1, 2k) |
| 1625 | [Lexicographically Smallest String After Applying Operations](1625-lexicographically-smallest-string-after-applying-operations/solution.md) | Medium | String, Depth-First Search, Breadth-First Search, Enumeration | BFS over every reachable string |
| 1626 | [Best Team With No Conflicts](1626-best-team-with-no-conflicts/solution.md) | Medium | Array, Dynamic Programming, Sorting, Longest Increasing Subsequence | Sort by age, then max-sum non-decreasing subsequence DP |
| 1630 | [Arithmetic Subarrays](1630-arithmetic-subarrays/solution.md) | Medium | Array, Hash Table, Sorting | Min, max and a set per query (no sorting) |
| 1631 | [Path With Minimum Effort](1631-path-with-minimum-effort/solution.md) | Medium | Array, Binary Search, Depth-First Search, Breadth-First Search, Union-Find, Heap (Priority Queue), Matrix, Dijkstra's Algorithm | Dijkstra with max-edge path cost |
| 1638 | [Count Substrings That Differ by One Character](1638-count-substrings-that-differ-by-one-character/solution.md) | Medium | Hash Table, String, Dynamic Programming, Enumeration | Fix the mismatch, multiply left and right match runs |
| 1641 | [Count Sorted Vowel Strings](1641-count-sorted-vowel-strings/solution.md) | Medium | Math, Dynamic Programming, Combinatorics | Stars and bars: C(n + 4, 4) |
| 1642 | [Furthest Building You Can Reach](1642-furthest-building-you-can-reach/solution.md) | Medium | Array, Greedy, Heap (Priority Queue) | Greedy: ladders on the largest climbs via a min-heap |
| 1647 | [Minimum Deletions to Make Character Frequencies Unique](1647-minimum-deletions-to-make-character-frequencies-unique/solution.md) | Medium | Hash Table, String, Greedy, Sorting | Greedy over sorted frequencies with a shrinking cap |
| 1648 | [Sell Diminishing-Valued Colored Balls](1648-sell-diminishing-valued-colored-balls/solution.md) | Medium | Array, Math, Binary Search, Greedy, Sorting, Heap (Priority Queue) | Binary search the price threshold, then sum arithmetic series |
| 1653 | [Minimum Deletions to Make String Balanced](1653-minimum-deletions-to-make-string-balanced/solution.md) | Medium | String, Dynamic Programming, Stack | One-pass DP: delete this 'a' or all earlier 'b's |
| 1654 | [Minimum Jumps to Reach Home](1654-minimum-jumps-to-reach-home/solution.md) | Medium | Array, Hash Table, Breadth-First Search | BFS over (position, last move was backward) with a bounded range |
| 1657 | [Determine if Two Strings Are Close](1657-determine-if-two-strings-are-close/solution.md) | Medium | Hash Table, String, Sorting, Counting | Compare letter sets and sorted frequency lists |
| 1658 | [Minimum Operations to Reduce X to Zero](1658-minimum-operations-to-reduce-x-to-zero/solution.md) | Medium | Array, Hash Table, Binary Search, Sliding Window, Prefix Sum | Longest middle window with sum total - x |
| 1663 | [Smallest String With A Given Numeric Value](1663-smallest-string-with-a-given-numeric-value/solution.md) | Medium | String, Greedy | Greedy: start with all 'a', pour the rest into the right end |
| 1664 | [Ways to Make a Fair Array](1664-ways-to-make-a-fair-array/solution.md) | Medium | Array, Prefix Sum | Prefix sums by index parity; suffix parity flips |
| 1669 | [Merge In Between Linked Lists](1669-merge-in-between-linked-lists/solution.md) | Medium | Linked List | Find the nodes around the cut and splice the second list in |
| 1670 | [Design Front Middle Back Queue](1670-design-front-middle-back-queue/solution.md) | Medium | Array, Linked List, Design, Queue, Doubly-Linked List, Data Stream | Two balanced deques split at the middle |
| 1673 | [Find the Most Competitive Subsequence](1673-find-the-most-competitive-subsequence/solution.md) | Medium | Array, Stack, Greedy, Monotonic Stack | Monotonic increasing stack with a length budget |
| 1674 | [Minimum Moves to Make Array Complementary](1674-minimum-moves-to-make-array-complementary/solution.md) | Medium | Array, Hash Table, Prefix Sum | Difference array over every possible target sum |
| 1679 | [Max Number of K-Sum Pairs](1679-max-number-of-k-sum-pairs/solution.md) | Medium | Array, Hash Table, Two Pointers, Sorting | Hash map of unmatched values (complement counting) |
| 1680 | [Concatenation of Consecutive Binary Numbers](1680-concatenation-of-consecutive-binary-numbers/solution.md) | Medium | Math, Bit Manipulation, Simulation | Shift-and-add with modulo, bit length grows at powers of two |
| 1685 | [Sum of Absolute Differences in a Sorted Array](1685-sum-of-absolute-differences-in-a-sorted-array/solution.md) | Medium | Array, Math, Prefix Sum | Prefix sums on a sorted array |
| 1686 | [Stone Game VI](1686-stone-game-vi/solution.md) | Medium | Array, Math, Greedy, Minimax, Sorting, Heap (Priority Queue), Game Theory, Zero-Sum Game | Greedy by combined value a + b |
| 1689 | [Partitioning Into Minimum Number Of Deci-Binary Numbers](1689-partitioning-into-minimum-number-of-deci-binary-numbers/solution.md) | Medium | String, Greedy | Greedy: the answer is the largest digit |
| 1690 | [Stone Game VII](1690-stone-game-vii/solution.md) | Medium | Array, Math, Dynamic Programming, Minimax, Game Theory, Zero-Sum Game | Interval DP on the score difference with prefix sums |
| 1695 | [Maximum Erasure Value](1695-maximum-erasure-value/solution.md) | Medium | Array, Hash Table, Sliding Window | Sliding window with a hash set and running sum |
| 1696 | [Jump Game VI](1696-jump-game-vi/solution.md) | Medium | Array, Dynamic Programming, Queue, Heap (Priority Queue), Monotonic Queue | DP with a monotonic deque over the last k states |
| 1701 | [Average Waiting Time](1701-average-waiting-time/solution.md) | Medium | Array, Simulation | Simulate the chef's clock in one pass |
| 1702 | [Maximum Binary String After Change](1702-maximum-binary-string-after-change/solution.md) | Medium | String, Greedy | Greedy: gather all zeros, keep exactly one |
| 1705 | [Maximum Number of Eaten Apples](1705-maximum-number-of-eaten-apples/solution.md) | Medium | Array, Greedy, Heap (Priority Queue) | Greedy: min-heap by rot day, eat the apple that rots first |
| 1706 | [Where Will the Ball Fall](1706-where-will-the-ball-fall/solution.md) | Medium | Array, Matrix, Simulation | Simulate each ball row by row, checking the neighbour board |
| 1711 | [Count Good Meals](1711-count-good-meals/solution.md) | Medium | Array, Hash Table | Hash map complement lookup over the 22 possible powers of two |
| 1712 | [Ways to Split Array Into Three Subarrays](1712-ways-to-split-array-into-three-subarrays/solution.md) | Medium | Array, Two Pointers, Binary Search, Prefix Sum | Prefix sums with two monotonic pointers bounding the second cut |
| 1717 | [Maximum Score From Removing Substrings](1717-maximum-score-from-removing-substrings/solution.md) | Medium | String, Stack, Greedy | Greedy: remove the higher-scoring pair first, counting like a stack |
| 1718 | [Construct the Lexicographically Largest Valid Sequence](1718-construct-the-lexicographically-largest-valid-sequence/solution.md) | Medium | Array, Backtracking | Backtracking left to right, trying the largest number first |
| 1721 | [Swapping Nodes in a Linked List](1721-swapping-nodes-in-a-linked-list/solution.md) | Medium | Linked List, Two Pointers | Two pointers k apart to find the k-th node from the end, then swap values |
| 1722 | [Minimize Hamming Distance After Swap Operations](1722-minimize-hamming-distance-after-swap-operations/solution.md) | Medium | Array, Depth-First Search, Union-Find | Union-Find components, then match value counts inside each component |
| 1726 | [Tuple with Same Product](1726-tuple-with-same-product/solution.md) | Medium | Array, Hash Table, Counting | Count pair products in a hash map, 8 tuples per matching pair of pairs |
| 1727 | [Largest Submatrix With Rearrangements](1727-largest-submatrix-with-rearrangements/solution.md) | Medium | Array, Greedy, Sorting, Matrix | Column heights per row, sorted descending |
| 1733 | [Minimum Number of People to Teach](1733-minimum-number-of-people-to-teach/solution.md) | Medium | Array, Hash Table, Greedy | Collect users in broken friendships, teach their most common language |
| 1734 | [Decode XORed Permutation](1734-decode-xored-permutation/solution.md) | Medium | Array, Bit Manipulation | XOR of 1..n against XOR of odd-indexed encoded values gives the first element |
| 1737 | [Change Minimum Characters to Satisfy One of Three Conditions](1737-change-minimum-characters-to-satisfy-one-of-three-conditions/solution.md) | Medium | Hash Table, String, Counting, Prefix Sum | Letter counts with prefix sums over every split letter |
| 1738 | [Find Kth Largest XOR Coordinate Value](1738-find-kth-largest-xor-coordinate-value/solution.md) | Medium | Array, Divide and Conquer, Bit Manipulation, Sorting, Heap (Priority Queue), Matrix, Prefix Sum, Quickselect | 2D prefix XOR, then sort the values |
| 1743 | [Restore the Array From Adjacent Pairs](1743-restore-the-array-from-adjacent-pairs/solution.md) | Medium | Array, Hash Table, Depth-First Search | Adjacency map, walk from an end |
| 1744 | [Can You Eat Your Favorite Candy on Your Favorite Day?](1744-can-you-eat-your-favorite-candy-on-your-favorite-day/solution.md) | Medium | Array, Prefix Sum | Prefix sums and interval overlap |
| 1749 | [Maximum Absolute Sum of Any Subarray](1749-maximum-absolute-sum-of-any-subarray/solution.md) | Medium | Array, Dynamic Programming | Prefix sums: largest prefix minus smallest prefix |
| 1750 | [Minimum Length of String After Deleting Similar Ends](1750-minimum-length-of-string-after-deleting-similar-ends/solution.md) | Medium | Two Pointers, String | Two pointers trimming equal runs from both ends |
| 1753 | [Maximum Score From Removing Stones](1753-maximum-score-from-removing-stones/solution.md) | Medium | Math, Greedy, Heap (Priority Queue) | Greedy math: largest pile versus the other two |
| 1754 | [Largest Merge Of Two Strings](1754-largest-merge-of-two-strings/solution.md) | Medium | Two Pointers, String, Greedy | Greedy: take from the lexicographically larger remaining suffix |
| 1759 | [Count Number of Homogenous Substrings](1759-count-number-of-homogenous-substrings/solution.md) | Medium | Math, String | Run lengths: add the current run length at each character |
| 1760 | [Minimum Limit of Balls in a Bag](1760-minimum-limit-of-balls-in-a-bag/solution.md) | Medium | Array, Binary Search | Binary search on the answer (bag size) |
| 1764 | [Form Array by Concatenating Subarrays of Another Array](1764-form-array-by-concatenating-subarrays-of-another-array/solution.md) | Medium | Array, Two Pointers, Greedy, String Matching, Knuth–Morris–Pratt Algorithm | Greedy earliest match of each group in order |
| 1765 | [Map of Highest Peak](1765-map-of-highest-peak/solution.md) | Medium | Array, Breadth-First Search, Matrix | Multi-source BFS from all water cells |
| 1769 | [Minimum Number of Operations to Move All Balls to Each Box](1769-minimum-number-of-operations-to-move-all-balls-to-each-box/solution.md) | Medium | Array, String, Prefix Sum | Two sweeps carrying ball count and running cost |
| 1774 | [Closest Dessert Cost](1774-closest-dessert-cost/solution.md) | Medium | Array, Dynamic Programming, Backtracking, Knapsack Problem, Mixed Knapsack | Backtracking over 0/1/2 of each topping with pruning |
| 1775 | [Equal Sum Arrays With Minimum Number of Operations](1775-equal-sum-arrays-with-minimum-number-of-operations/solution.md) | Medium | Array, Hash Table, Greedy, Counting | Greedy on counted gains, largest first |
| 1780 | [Check if Number is a Sum of Powers of Three](1780-check-if-number-is-a-sum-of-powers-of-three/solution.md) | Medium | Math | Base-3 digits must be 0 or 1 |
| 1781 | [Sum of Beauty of All Substrings](1781-sum-of-beauty-of-all-substrings/solution.md) | Medium | Hash Table, String, Counting | Extend each start, keep 26 running counts |
| 1785 | [Minimum Elements to Add to Form a Given Sum](1785-minimum-elements-to-add-to-form-a-given-sum/solution.md) | Medium | Array, Greedy | Ceiling division of the gap by the limit |
| 1786 | [Number of Restricted Paths From First to Last Node](1786-number-of-restricted-paths-from-first-to-last-node/solution.md) | Medium | Dynamic Programming, Graph Theory, Topological Sort, Heap (Priority Queue), Shortest Path, Dijkstra's Algorithm | Dijkstra from the last node, then DP in order of distance |
| 1792 | [Maximum Average Pass Ratio](1792-maximum-average-pass-ratio/solution.md) | Medium | Array, Greedy, Heap (Priority Queue) | Greedy with a max-heap on marginal gain |
| 1797 | [Design Authentication Manager](1797-design-authentication-manager/solution.md) | Medium | Hash Table, Linked List, Design, Doubly-Linked List | Hash map in expiry order with lazy eviction |
| 1798 | [Maximum Number of Consecutive Values You Can Make](1798-maximum-number-of-consecutive-values-you-can-make/solution.md) | Medium | Array, Greedy, Sorting | Sort and grow the reachable prefix |
| 1801 | [Number of Orders in the Backlog](1801-number-of-orders-in-the-backlog/solution.md) | Medium | Array, Heap (Priority Queue), Simulation | Order book with a max-heap of buys and a min-heap of sells |
| 1802 | [Maximum Value at a Given Index in a Bounded Array](1802-maximum-value-at-a-given-index-in-a-bounded-array/solution.md) | Medium | Math, Binary Search, Greedy | Binary search on the answer with arithmetic-series sums |
| 1806 | [Minimum Number of Operations to Reinitialize a Permutation](1806-minimum-number-of-operations-to-reinitialize-a-permutation/solution.md) | Medium | Array, Math, Simulation | Track one index through the inverse permutation |
| 1807 | [Evaluate the Bracket Pairs of a String](1807-evaluate-the-bracket-pairs-of-a-string/solution.md) | Medium | Array, Hash Table, String | Single scan with a hash map for bracket keys |
| 1813 | [Sentence Similarity III](1813-sentence-similarity-iii/solution.md) | Medium | Array, Two Pointers, String | Common prefix and suffix of word lists |
| 1814 | [Count Nice Pairs in an Array](1814-count-nice-pairs-in-an-array/solution.md) | Medium | Array, Hash Table, Math, Counting | Hash map counting of x - rev(x) |
| 1817 | [Finding the Users Active Minutes](1817-finding-the-users-active-minutes/solution.md) | Medium | Array, Hash Table | Hash map of sets, then count by set size |
| 1818 | [Minimum Absolute Sum Difference](1818-minimum-absolute-sum-difference/solution.md) | Medium | Array, Binary Search, Sorting, Ordered Set | Sorted copy and binary search for the best single replacement |
| 1823 | [Find the Winner of the Circular Game](1823-find-the-winner-of-the-circular-game/solution.md) | Medium | Array, Math, Recursion, Queue, Simulation | Josephus recurrence, iterative |
| 1824 | [Minimum Sideway Jumps](1824-minimum-sideway-jumps/solution.md) | Medium | Array, Dynamic Programming, Greedy | Rolling DP over three lanes |
| 1828 | [Queries on Number of Points Inside a Circle](1828-queries-on-number-of-points-inside-a-circle/solution.md) | Medium | Array, Math, Geometry | Squared-distance check per query |
| 1829 | [Maximum XOR for Each Query](1829-maximum-xor-for-each-query/solution.md) | Medium | Array, Bit Manipulation, Prefix Sum | Running XOR with a bit mask |
| 1833 | [Maximum Ice Cream Bars](1833-maximum-ice-cream-bars/solution.md) | Medium | Array, Greedy, Sorting, Counting Sort | Greedy cheapest-first with counting sort |
| 1834 | [Single-Threaded CPU](1834-single-threaded-cpu/solution.md) | Medium | Array, Sorting, Heap (Priority Queue) | Event simulation with a min-heap |
| 1838 | [Frequency of the Most Frequent Element](1838-frequency-of-the-most-frequent-element/solution.md) | Medium | Array, Binary Search, Greedy, Sliding Window, Sorting, Prefix Sum | Sort and sliding window on raise cost |
| 1839 | [Longest Substring Of All Vowels in Order](1839-longest-substring-of-all-vowels-in-order/solution.md) | Medium | String, Sliding Window | One pass over non-decreasing runs, counting vowel kinds |
| 1845 | [Seat Reservation Manager](1845-seat-reservation-manager/solution.md) | Medium | Design, Heap (Priority Queue) | Min-heap of returned seats plus a counter for untouched ones |
| 1846 | [Maximum Element After Decreasing and Rearranging](1846-maximum-element-after-decreasing-and-rearranging/solution.md) | Medium | Array, Greedy, Sorting | Sort, then greedily climb by at most one per element |
| 1849 | [Splitting a String Into Descending Consecutive Values](1849-splitting-a-string-into-descending-consecutive-values/solution.md) | Medium | String, Backtracking, Enumeration | Try every first piece, then backtrack with the next value forced |
| 1850 | [Minimum Adjacent Swaps to Reach the Kth Smallest Number](1850-minimum-adjacent-swaps-to-reach-the-kth-smallest-number/solution.md) | Medium | Two Pointers, String, Greedy | Next permutation k times, then greedy bubbling of the nearest matching digit |
| 1855 | [Maximum Distance Between a Pair of Values](1855-maximum-distance-between-a-pair-of-values/solution.md) | Medium | Array, Two Pointers, Binary Search | Two pointers |
| 1856 | [Maximum Subarray Min-Product](1856-maximum-subarray-min-product/solution.md) | Medium | Array, Stack, Monotonic Stack, Prefix Sum, Cartesian Tree | Monotonic stack with prefix sums |
| 1860 | [Incremental Memory Leak](1860-incremental-memory-leak/solution.md) | Medium | Math, Simulation | Simulation |
| 1861 | [Rotating the Box](1861-rotating-the-box/solution.md) | Medium | Array, Two Pointers, Matrix | Per-row gravity scan while rotating |
| 1864 | [Minimum Number of Swaps to Make the Binary String Alternating](1864-minimum-number-of-swaps-to-make-the-binary-string-alternating/solution.md) | Medium | String, Greedy | Count mismatches against both alternating patterns |
| 1865 | [Finding Pairs With a Certain Sum](1865-finding-pairs-with-a-certain-sum/solution.md) | Medium | Array, Hash Table, Design | Hash map of the long array's values, scan the short array |
| 1870 | [Minimum Speed to Arrive on Time](1870-minimum-speed-to-arrive-on-time/solution.md) | Medium | Array, Binary Search | Binary search on the answer |
| 1871 | [Jump Game VII](1871-jump-game-vii/solution.md) | Medium | String, Dynamic Programming, Sliding Window, Prefix Sum | Reachability DP with a sliding-window count |
| 1877 | [Minimize Maximum Pair Sum in Array](1877-minimize-maximum-pair-sum-in-array/solution.md) | Medium | Array, Two Pointers, Greedy, Sorting | Sort, then pair smallest with largest (two pointers) |
| 1878 | [Get Biggest Three Rhombus Sums in a Grid](1878-get-biggest-three-rhombus-sums-in-a-grid/solution.md) | Medium | Array, Math, Sorting, Heap (Priority Queue), Matrix, Prefix Sum | Enumerate every rhombus, keep the top three distinct sums |
| 1881 | [Maximum Value after Insertion](1881-maximum-value-after-insertion/solution.md) | Medium | String, Greedy | Greedy: insert at the first digit the new digit beats |
| 1882 | [Process Tasks Using Servers](1882-process-tasks-using-servers/solution.md) | Medium | Array, Heap (Priority Queue) | Two heaps (free and busy servers) with a time jump |
| 1884 | [Egg Drop With 2 Eggs and N Floors](1884-egg-drop-with-2-eggs-and-n-floors/solution.md) | Medium | Math, Dynamic Programming | Reverse question: floors covered by k drops is k(k+1)/2 |
| 1887 | [Reduction Operations to Make the Array Elements Equal](1887-reduction-operations-to-make-the-array-elements-equal/solution.md) | Medium | Array, Sorting | Sort, then count distinct values below each element |
| 1888 | [Minimum Number of Flips to Make the Binary String Alternating](1888-minimum-number-of-flips-to-make-the-binary-string-alternating/solution.md) | Medium | String, Dynamic Programming, Sliding Window | Sliding window of length n over s + s |
| 1894 | [Find the Student that Will Replace the Chalk](1894-find-the-student-that-will-replace-the-chalk/solution.md) | Medium | Array, Binary Search, Simulation, Prefix Sum | Skip full rounds with modulo, then one scan |
| 1895 | [Largest Magic Square](1895-largest-magic-square/solution.md) | Medium | Array, Matrix, Prefix Sum | Row and column prefix sums, sizes tried largest first |
| 1898 | [Maximum Number of Removable Characters](1898-maximum-number-of-removable-characters/solution.md) | Medium | Array, Two Pointers, String, Binary Search | Binary search on the answer with a two-pointer subsequence check |
| 1899 | [Merge Triplets to Form Target Triplet](1899-merge-triplets-to-form-target-triplet/solution.md) | Medium | Array, Greedy | Greedy: keep only triplets bounded by the target |
| 1901 | [Find a Peak Element II](1901-find-a-peak-element-ii/solution.md) | Medium | Array, Binary Search, Matrix | Binary search on rows, comparing each row's maximum with the cell below |
| 1904 | [The Number of Full Rounds You Have Played](1904-the-number-of-full-rounds-you-have-played/solution.md) | Medium | Math, String | Round login up and logout down to 15-minute marks |
| 1905 | [Count Sub Islands](1905-count-sub-islands/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix | Flood fill each island of grid2 and check it against grid1 |
| 1906 | [Minimum Absolute Difference Queries](1906-minimum-absolute-difference-queries/solution.md) | Medium | Array, Prefix Sum | Prefix counts per value over a small value range |
| 1910 | [Remove All Occurrences of a Substring](1910-remove-all-occurrences-of-a-substring/solution.md) | Medium | String, Stack, Simulation | Stack of characters, pop when the top spells the pattern |
| 1911 | [Maximum Alternating Subsequence Sum](1911-maximum-alternating-subsequence-sum/solution.md) | Medium | Array, Dynamic Programming | Two-state DP on the sign of the next pick |
| 1914 | [Cyclically Rotating a Grid](1914-cyclically-rotating-a-grid/solution.md) | Medium | Array, Matrix, Simulation | Flatten each layer and shift by k mod its length |
| 1915 | [Number of Wonderful Substrings](1915-number-of-wonderful-substrings/solution.md) | Medium | Hash Table, String, Bit Manipulation, Prefix Sum | Prefix parity bitmask with counts |
| 1921 | [Eliminate Maximum Number of Monsters](1921-eliminate-maximum-number-of-monsters/solution.md) | Medium | Array, Greedy, Sorting | Greedy by arrival time (counting sort) |
| 1922 | [Count Good Numbers](1922-count-good-numbers/solution.md) | Medium | Math, Recursion | Product rule with fast modular exponentiation |
| 1926 | [Nearest Exit from Entrance in Maze](1926-nearest-exit-from-entrance-in-maze/solution.md) | Medium | Array, Breadth-First Search, Matrix | BFS from the entrance, stop at the first border cell |
| 1927 | [Sum Game](1927-sum-game/solution.md) | Medium | Math, String, Greedy, Game Theory | Mirror-strategy argument: Bob wins only if 2 * diff == 9 * (extra '?' count) |
| 1930 | [Unique Length-3 Palindromic Subsequences](1930-unique-length-3-palindromic-subsequences/solution.md) | Medium | Hash Table, String, Bit Manipulation, Prefix Sum | First/last occurrence per letter, bitmask of distinct letters between |
| 1936 | [Add Minimum Number of Rungs](1936-add-minimum-number-of-rungs/solution.md) | Medium | Array, Greedy | Greedy per gap: (gap - 1) // dist extra rungs |
| 1937 | [Maximum Number of Points with Cost](1937-maximum-number-of-points-with-cost/solution.md) | Medium | Array, Dynamic Programming, Matrix | Row DP with left-to-right and right-to-left running maxima |
| 1942 | [The Number of the Smallest Unoccupied Chair](1942-the-number-of-the-smallest-unoccupied-chair/solution.md) | Medium | Array, Hash Table, Heap (Priority Queue) | Event sweep with two min-heaps (free chairs, leaving times) |
| 1943 | [Describe the Painting](1943-describe-the-painting/solution.md) | Medium | Array, Hash Table, Sorting, Prefix Sum | Sweep line over a difference map, keeping every endpoint as a boundary |
| 1946 | [Largest Number After Mutating Substring](1946-largest-number-after-mutating-substring/solution.md) | Medium | Array, String, Greedy | Greedy: start at the first improvable digit, stop at the first worse one |
| 1947 | [Maximum Compatibility Score Sum](1947-maximum-compatibility-score-sum/solution.md) | Medium | Array, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask, Hungarian Algorithm, Bipartite Graph, Successive Shortest Path Algorithm, Matching (Graph), Perfect Matching, Minimum-Cost Flow, Flow Network | Bitmask DP over the set of mentors already assigned |
| 1953 | [Maximum Number of Weeks for Which You Can Work](1953-maximum-number-of-weeks-for-which-you-can-work/solution.md) | Medium | Array, Greedy | Greedy: compare the largest count with the sum of the rest |
| 1954 | [Minimum Garden Perimeter to Collect Enough Apples](1954-minimum-garden-perimeter-to-collect-enough-apples/solution.md) | Medium | Math, Binary Search | Closed-form count plus binary search on the half side |
| 1958 | [Check if Move is Legal](1958-check-if-move-is-legal/solution.md) | Medium | Array, Matrix, Enumeration | Walk the eight directions from the move |
| 1959 | [Minimum Total Space Wasted With K Resizing Operations](1959-minimum-total-space-wasted-with-k-resizing-operations/solution.md) | Medium | Array, Dynamic Programming, Prefix Sum | Partition DP into at most k + 1 blocks |
| 1962 | [Remove Stones to Minimize the Total](1962-remove-stones-to-minimize-the-total/solution.md) | Medium | Array, Greedy, Heap (Priority Queue) | Greedy: always halve the largest pile (bucket counts as a max-heap) |
| 1963 | [Minimum Number of Swaps to Make the String Balanced](1963-minimum-number-of-swaps-to-make-the-string-balanced/solution.md) | Medium | Two Pointers, String, Stack, Greedy, Bracket Sequences | Greedy bracket matching: count unmatched closers |
| 1968 | [Array With Elements Not Equal to Average of Neighbors](1968-array-with-elements-not-equal-to-average-of-neighbors/solution.md) | Medium | Array, Greedy, Sorting | Sort, then swap neighbouring pairs to make a zigzag |
| 1969 | [Minimum Non-Zero Product of the Array Elements](1969-minimum-non-zero-product-of-the-array-elements/solution.md) | Medium | Math, Greedy, Recursion | Greedy bit swaps into (max-1, 1) pairs + fast modular exponentiation |
| 1975 | [Maximum Matrix Sum](1975-maximum-matrix-sum/solution.md) | Medium | Array, Greedy, Matrix | Greedy: parity of negatives, sacrifice the smallest magnitude |
| 1976 | [Number of Ways to Arrive at Destination](1976-number-of-ways-to-arrive-at-destination/solution.md) | Medium | Dynamic Programming, Graph Theory, Topological Sort, Shortest Path, Dijkstra's Algorithm | Dijkstra that also counts shortest paths per node |
| 1980 | [Find Unique Binary String](1980-find-unique-binary-string/solution.md) | Medium | Array, Hash Table, String, Backtracking | Cantor's diagonal argument: flip the i-th bit of the i-th string |
| 1981 | [Minimize the Difference Between Target and Chosen Elements](1981-minimize-the-difference-between-target-and-chosen-elements/solution.md) | Medium | Array, Dynamic Programming, Matrix | Reachable-sum DP capped at target plus the smallest sum above it |
| 1985 | [Find the Kth Largest Integer in the Array](1985-find-the-kth-largest-integer-in-the-array/solution.md) | Medium | Array, String, Divide and Conquer, Sorting, Heap (Priority Queue), Quickselect | Sort numeric strings by (length, text) descending |
| 1986 | [Minimum Number of Work Sessions to Finish the Tasks](1986-minimum-number-of-work-sessions-to-finish-the-tasks/solution.md) | Medium | Array, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask | Bitmask DP storing (sessions, time used in the last session) |
| 1992 | [Find All Groups of Farmland](1992-find-all-groups-of-farmland/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Matrix | Detect rectangle top-left corners, then extend |
| 1993 | [Operations on Tree](1993-operations-on-tree/solution.md) | Medium | Array, Hash Table, Tree, Depth-First Search, Breadth-First Search, Design | Lock owner array, ancestor walk and subtree DFS |
| 1996 | [The Number of Weak Characters in the Game](1996-the-number-of-weak-characters-in-the-game/solution.md) | Medium | Array, Stack, Greedy, Sorting, Monotonic Stack | Sort by attack desc / defense asc, track max defense |
| 1997 | [First Day Where You Have Been in All the Rooms](1997-first-day-where-you-have-been-in-all-the-rooms/solution.md) | Medium | Array, Dynamic Programming | DP on first-arrival day with prefix reset |
| 2001 | [Number of Pairs of Interchangeable Rectangles](2001-number-of-pairs-of-interchangeable-rectangles/solution.md) | Medium | Array, Hash Table, Math, Counting, Number Theory | Reduce each ratio by its gcd and count equal ratios |
| 2002 | [Maximum Product of the Length of Two Palindromic Subsequences](2002-maximum-product-of-the-length-of-two-palindromic-subsequences/solution.md) | Medium | String, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask | Bitmask enumeration with best-palindrome-in-submask DP |
| 2007 | [Find Original Array From Doubled Array](2007-find-original-array-from-doubled-array/solution.md) | Medium | Array, Hash Table, Greedy, Sorting | Greedy matching from the smallest value with a counter |
| 2008 | [Maximum Earnings From Taxi](2008-maximum-earnings-from-taxi/solution.md) | Medium | Array, Hash Table, Binary Search, Dynamic Programming, Sorting | DP over positions with rides grouped by end point |
| 2012 | [Sum of Beauty in the Array](2012-sum-of-beauty-in-the-array/solution.md) | Medium | Array | Prefix maximum and suffix minimum arrays |
| 2013 | [Detect Squares](2013-detect-squares/solution.md) | Medium | Array, Hash Table, Design, Counting, Data Stream | Point counts with diagonal enumeration |
| 2017 | [Grid Game](2017-grid-game/solution.md) | Medium | Array, Matrix, Prefix Sum | Try every turn column with prefix and suffix sums, minimize the max |
| 2018 | [Check if Word Can Be Placed In Crossword](2018-check-if-word-can-be-placed-in-crossword/solution.md) | Medium | Array, Matrix, Enumeration | Split rows and columns into '#'-bounded runs, match the word both ways |
| 2023 | [Number of Pairs of Strings With Concatenation Equal to Target](2023-number-of-pairs-of-strings-with-concatenation-equal-to-target/solution.md) | Medium | Array, Hash Table, String, Counting | Count strings, look up the suffix each prefix needs |
| 2024 | [Maximize the Confusion of an Exam](2024-maximize-the-confusion-of-an-exam/solution.md) | Medium | String, Binary Search, Sliding Window, Prefix Sum | Sliding window while the rarer letter count stays at most k |
| 2028 | [Find Missing Observations](2028-find-missing-observations/solution.md) | Medium | Array, Math, Simulation | Arithmetic: compute the missing total and spread it evenly |
| 2029 | [Stone Game IX](2029-stone-game-ix/solution.md) | Medium | Array, Math, Greedy, Minimax, Counting, Game Theory, Nim Game, Zero-Sum Game | Count residues mod 3 and case analysis |
| 2033 | [Minimum Operations to Make a Uni-Value Grid](2033-minimum-operations-to-make-a-uni-value-grid/solution.md) | Medium | Array, Math, Sorting, Matrix | Same remainder check, then move everything to the median |
| 2034 | [Stock Price Fluctuation](2034-stock-price-fluctuation/solution.md) | Medium | Hash Table, Design, Heap (Priority Queue), Data Stream, Ordered Set | Hash map plus two heaps with lazy deletion |
| 2038 | [Remove Colored Pieces if Both Neighbors are the Same Color](2038-remove-colored-pieces-if-both-neighbors-are-the-same-color/solution.md) | Medium | Math, String, Greedy, Game Theory | Count each player's independent moves |
| 2039 | [The Time When the Network Becomes Idle](2039-the-time-when-the-network-becomes-idle/solution.md) | Medium | Array, Breadth-First Search, Graph Theory | BFS distances, then a formula for the last resend |
| 2043 | [Simple Bank System](2043-simple-bank-system/solution.md) | Medium | Array, Hash Table, Design, Simulation | Array of balances with validity checks before each change |
| 2044 | [Count Number of Maximum Bitwise-OR Subsets](2044-count-number-of-maximum-bitwise-or-subsets/solution.md) | Medium | Array, Backtracking, Bit Manipulation, Enumeration | Include/exclude DFS with early count once the OR is full |
| 2048 | [Next Greater Numerically Balanced Number](2048-next-greater-numerically-balanced-number/solution.md) | Medium | Hash Table, Math, Backtracking, Counting, Enumeration | Enumerate candidates upward with a digit count check |
| 2049 | [Count Nodes With the Highest Score](2049-count-nodes-with-the-highest-score/solution.md) | Medium | Array, Tree, Depth-First Search, Binary Tree, DP on Trees | Subtree sizes, product of the remaining parts |
| 2054 | [Two Best Non-Overlapping Events](2054-two-best-non-overlapping-events/solution.md) | Medium | Array, Binary Search, Dynamic Programming, Sorting, Heap (Priority Queue) | Sort by start, suffix maximum and binary search |
| 2055 | [Plates Between Candles](2055-plates-between-candles/solution.md) | Medium | Array, String, Binary Search, Prefix Sum | Prefix sums plus nearest-candle arrays |
| 2058 | [Find the Minimum and Maximum Number of Nodes Between Critical Points](2058-find-the-minimum-and-maximum-number-of-nodes-between-critical-points/solution.md) | Medium | Linked List | One pass remembering the first and previous critical index |
| 2059 | [Minimum Operations to Convert Number](2059-minimum-operations-to-convert-number/solution.md) | Medium | Array, Breadth-First Search | BFS over the values 0..1000 |
| 2063 | [Vowels of All Substrings](2063-vowels-of-all-substrings/solution.md) | Medium | Math, String, Dynamic Programming, Combinatorics | Contribution counting: each vowel appears in (i + 1) * (n - i) substrings |
| 2064 | [Minimized Maximum of Products Distributed to Any Store](2064-minimized-maximum-of-products-distributed-to-any-store/solution.md) | Medium | Array, Binary Search, Greedy | Binary search on the answer with a ceiling-division count |
| 2069 | [Walking Robot Simulation II](2069-walking-robot-simulation-ii/solution.md) | Medium | Design, Simulation | Track the position as an offset along the perimeter, modulo its length |
| 2070 | [Most Beautiful Item for Each Query](2070-most-beautiful-item-for-each-query/solution.md) | Medium | Array, Binary Search, Sorting | Sort by price, prefix maximum of beauty, binary search each query |
| 2074 | [Reverse Nodes in Even Length Groups](2074-reverse-nodes-in-even-length-groups/solution.md) | Medium | Linked List | Count each group, then reverse it in place when its length is even |
| 2075 | [Decode the Slanted Ciphertext](2075-decode-the-slanted-ciphertext/solution.md) | Medium | String, Simulation | Read the matrix along diagonals, trim trailing spaces |
| 2079 | [Watering Plants](2079-watering-plants/solution.md) | Medium | Array, Simulation | Simulation, adding 2i steps for each refill |
| 2080 | [Range Frequency Queries](2080-range-frequency-queries/solution.md) | Medium | Array, Hash Table, Binary Search, Design, Segment Tree | Index lists per value plus binary search |
| 2086 | [Minimum Number of Food Buckets to Feed the Hamsters](2086-minimum-number-of-food-buckets-to-feed-the-hamsters/solution.md) | Medium | String, Dynamic Programming, Greedy | Greedy: prefer the empty cell to the right |
| 2087 | [Minimum Cost Homecoming of a Robot in a Grid](2087-minimum-cost-homecoming-of-a-robot-in-a-grid/solution.md) | Medium | Array, Greedy | Greedy: sum the rows and columns that must be entered |
| 2090 | [K Radius Subarray Averages](2090-k-radius-subarray-averages/solution.md) | Medium | Array, Sliding Window | Fixed-size sliding window sum |
| 2091 | [Removing Minimum and Maximum From Array](2091-removing-minimum-and-maximum-from-array/solution.md) | Medium | Array, Greedy | Compare the three ways to reach both positions |
| 2095 | [Delete the Middle Node of a Linked List](2095-delete-the-middle-node-of-a-linked-list/solution.md) | Medium | Linked List, Two Pointers | Slow and fast pointers with a head start |
| 2096 | [Step-By-Step Directions From a Binary Tree Node to Another](2096-step-by-step-directions-from-a-binary-tree-node-to-another/solution.md) | Medium | String, Tree, Depth-First Search, Binary Tree, Binary Lifting, Lowest Common Ancestor | Root-to-node paths, strip the common prefix (LCA) |
| 2100 | [Find Good Days to Rob the Bank](2100-find-good-days-to-rob-the-bank/solution.md) | Medium | Array, Dynamic Programming, Prefix Sum | Run lengths from both sides (prefix/suffix DP) |
| 2101 | [Detonate the Maximum Bombs](2101-detonate-the-maximum-bombs/solution.md) | Medium | Array, Math, Depth-First Search, Breadth-First Search, Graph Theory, Geometry | Directed reach graph, DFS from every bomb |
| 2104 | [Sum of Subarray Ranges](2104-sum-of-subarray-ranges/solution.md) | Medium | Array, Stack, Monotonic Stack | Monotonic stack: contribution of each element as max and as min |
| 2105 | [Watering Plants II](2105-watering-plants-ii/solution.md) | Medium | Array, Two Pointers, Simulation | Two pointers from both ends, simulate the cans |
| 2109 | [Adding Spaces to a String](2109-adding-spaces-to-a-string/solution.md) | Medium | Array, Two Pointers, String, Simulation | Copy slices between consecutive space indices |
| 2110 | [Number of Smooth Descent Periods of a Stock](2110-number-of-smooth-descent-periods-of-a-stock/solution.md) | Medium | Array, Math, Two Pointers, Dynamic Programming, Sliding Window | Count runs ending at each day |
| 2115 | [Find All Possible Recipes from Given Supplies](2115-find-all-possible-recipes-from-given-supplies/solution.md) | Medium | Array, Hash Table, String, Graph Theory, Topological Sort, Directed Acyclic Graph | Topological sort (Kahn's algorithm) from the supplies |
| 2116 | [Check if a Parentheses String Can Be Valid](2116-check-if-a-parentheses-string-can-be-valid/solution.md) | Medium | String, Stack, Greedy, Bracket Sequences | Two greedy balance scans (left and right) |
| 2120 | [Execution of All Suffix Instructions Staying in a Grid](2120-execution-of-all-suffix-instructions-staying-in-a-grid/solution.md) | Medium | String, Simulation | Simulate every suffix |
| 2121 | [Intervals Between Identical Elements](2121-intervals-between-identical-elements/solution.md) | Medium | Array, Hash Table, Prefix Sum | Group indices by value, prefix sums of indices |
| 2125 | [Number of Laser Beams in a Bank](2125-number-of-laser-beams-in-a-bank/solution.md) | Medium | Array, Math, String, Matrix | Multiply device counts of consecutive non-empty rows |
| 2126 | [Destroying Asteroids](2126-destroying-asteroids/solution.md) | Medium | Array, Greedy, Sorting | Sort and absorb the smallest first (greedy) |
| 2130 | [Maximum Twin Sum of a Linked List](2130-maximum-twin-sum-of-a-linked-list/solution.md) | Medium | Linked List, Two Pointers, Stack | Slow/fast pointers, reverse the second half |
| 2131 | [Longest Palindrome by Concatenating Two Letter Words](2131-longest-palindrome-by-concatenating-two-letter-words/solution.md) | Medium | Array, Hash Table, String, Greedy, Counting | Count words, pair each with its reverse |
| 2134 | [Minimum Swaps to Group All 1's Together II](2134-minimum-swaps-to-group-all-1s-together-ii/solution.md) | Medium | Array, Sliding Window | Fixed-size sliding window on a circular array |
| 2135 | [Count Words Obtained After Adding a Letter](2135-count-words-obtained-after-adding-a-letter/solution.md) | Medium | Array, Hash Table, String, Bit Manipulation, Sorting | Letter-set bitmasks in a hash set, remove one letter from each target |
| 2139 | [Minimum Moves to Reach Target Score](2139-minimum-moves-to-reach-target-score/solution.md) | Medium | Math, Greedy | Greedy backwards: halve when even, else subtract one |
| 2140 | [Solving Questions With Brainpower](2140-solving-questions-with-brainpower/solution.md) | Medium | Array, Dynamic Programming | Backward DP: skip or solve and jump ahead |
| 2145 | [Count the Hidden Sequences](2145-count-the-hidden-sequences/solution.md) | Medium | Array, Prefix Sum | Prefix sums: span of the shape versus the allowed range |
| 2146 | [K Highest Ranked Items Within a Price Range](2146-k-highest-ranked-items-within-a-price-range/solution.md) | Medium | Array, Breadth-First Search, Sorting, Heap (Priority Queue), Matrix | Level-by-level BFS, sort each level by (price, row, column) |
| 2149 | [Rearrange Array Elements by Sign](2149-rearrange-array-elements-by-sign/solution.md) | Medium | Array, Two Pointers, Simulation | Two write pointers: even slots for positives, odd for negatives |
| 2150 | [Find All Lonely Numbers in the Array](2150-find-all-lonely-numbers-in-the-array/solution.md) | Medium | Array, Hash Table, Counting | Frequency map, check value and both neighbours |
| 2155 | [All Divisions With the Highest Score of a Binary Array](2155-all-divisions-with-the-highest-score-of-a-binary-array/solution.md) | Medium | Array | Running score updated one split at a time |
| 2161 | [Partition Array According to Given Pivot](2161-partition-array-according-to-given-pivot/solution.md) | Medium | Array, Two Pointers, Simulation | Stable partition with two write pointers |
| 2162 | [Minimum Cost to Set Cooking Time](2162-minimum-cost-to-set-cooking-time/solution.md) | Medium | Math, Enumeration | Enumerate the minute/second readings |
| 2165 | [Smallest Value of the Rearranged Number](2165-smallest-value-of-the-rearranged-number/solution.md) | Medium | Math, Sorting | Sort digits, then fix the leading zero |
| 2166 | [Design Bitset](2166-design-bitset/solution.md) | Medium | Array, Hash Table, String, Design | Lazy flip flag with a running count of ones |
| 2170 | [Minimum Operations to Make the Array Alternating](2170-minimum-operations-to-make-the-array-alternating/solution.md) | Medium | Array, Hash Table, Greedy, Counting | Top-two frequencies on even and odd positions |
| 2171 | [Removing Minimum Number of Magic Beans](2171-removing-minimum-number-of-magic-beans/solution.md) | Medium | Array, Greedy, Sorting, Enumeration, Prefix Sum | Sort, then try each value as the common level |
| 2177 | [Find Three Consecutive Integers That Sum to a Given Number](2177-find-three-consecutive-integers-that-sum-to-a-given-number/solution.md) | Medium | Math, Simulation | Algebra: the middle number is num / 3 |
| 2178 | [Maximum Split of Positive Even Integers](2178-maximum-split-of-positive-even-integers/solution.md) | Medium | Math, Backtracking, Greedy | Greedy: take 2, 4, 6, ... and fold the remainder into the last |
| 2181 | [Merge Nodes in Between Zeros](2181-merge-nodes-in-between-zeros/solution.md) | Medium | Linked List, Simulation | One pass with a running sum, emit a node at each zero |
| 2182 | [Construct String With Repeat Limit](2182-construct-string-with-repeat-limit/solution.md) | Medium | Hash Table, String, Greedy, Heap (Priority Queue), Counting | Greedy over letter counts, largest letter first with one-letter separators |
| 2186 | [Minimum Number of Steps to Make Two Strings Anagram II](2186-minimum-number-of-steps-to-make-two-strings-anagram-ii/solution.md) | Medium | Hash Table, String, Counting | Letter count difference |
| 2187 | [Minimum Time to Complete Trips](2187-minimum-time-to-complete-trips/solution.md) | Medium | Array, Binary Search | Binary search on the answer |
| 2191 | [Sort the Jumbled Numbers](2191-sort-the-jumbled-numbers/solution.md) | Medium | Array, Sorting | Precompute mapped keys, then stable sort |
| 2192 | [All Ancestors of a Node in a Directed Acyclic Graph](2192-all-ancestors-of-a-node-in-a-directed-acyclic-graph/solution.md) | Medium | Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Directed Acyclic Graph | DFS from every node in increasing order |
| 2195 | [Append K Integers With Minimal Sum](2195-append-k-integers-with-minimal-sum/solution.md) | Medium | Array, Math, Greedy, Sorting | Sort distinct values and slide the 1..k window (arithmetic series) |
| 2196 | [Create Binary Tree From Descriptions](2196-create-binary-tree-from-descriptions/solution.md) | Medium | Array, Hash Table, Tree, Binary Tree | Hash map of nodes; root is the parent that is never a child |
| 2201 | [Count Artifacts That Can Be Extracted](2201-count-artifacts-that-can-be-extracted/solution.md) | Medium | Array, Hash Table, Simulation | Hash set of dug cells, check each artifact's cells |
| 2202 | [Maximize the Topmost Element After K Moves](2202-maximize-the-topmost-element-after-k-moves/solution.md) | Medium | Array, Greedy | Case analysis on k: max of first k-1 or nums[k] |
| 2207 | [Maximize Number of Subsequences in a String](2207-maximize-number-of-subsequences-in-a-string/solution.md) | Medium | String, Greedy, Prefix Sum | Count pairs in one pass; insert at the front or the end |
| 2208 | [Minimum Operations to Halve Array Sum](2208-minimum-operations-to-halve-array-sum/solution.md) | Medium | Array, Greedy, Heap (Priority Queue) | Greedy with a max-heap: always halve the largest |
| 2211 | [Count Collisions on a Road](2211-count-collisions-on-a-road/solution.md) | Medium | String, Stack, Simulation | Trim escaping cars at both ends, count the remaining movers |
| 2212 | [Maximum Points in an Archery Competition](2212-maximum-points-in-an-archery-competition/solution.md) | Medium | Array, Backtracking, Bit Manipulation, Enumeration | Bitmask enumeration of the sections to win |
| 2216 | [Minimum Deletions to Make Array Beautiful](2216-minimum-deletions-to-make-array-beautiful/solution.md) | Medium | Array, Stack, Greedy | Greedy scan tracking the shifted index parity |
| 2217 | [Find Palindrome With Fixed Length](2217-find-palindrome-with-fixed-length/solution.md) | Medium | Array, Math | Build the k-th left half, then mirror it |
| 2221 | [Find Triangular Sum of an Array](2221-find-triangular-sum-of-an-array/solution.md) | Medium | Array, Math, Simulation, Combinatorics, Number Theory | In-place simulation modulo 10 |
| 2222 | [Number of Ways to Select Buildings](2222-number-of-ways-to-select-buildings/solution.md) | Medium | String, Dynamic Programming, Prefix Sum | Counting subsequences by extending shorter patterns |
| 2225 | [Find Players With Zero or One Losses](2225-find-players-with-zero-or-one-losses/solution.md) | Medium | Array, Hash Table, Sorting, Counting | Count losses per player in a hash map |
| 2226 | [Maximum Candies Allocated to K Children](2226-maximum-candies-allocated-to-k-children/solution.md) | Medium | Array, Binary Search | Binary search on the answer |
| 2232 | [Minimize Result by Adding Parentheses to Expression](2232-minimize-result-by-adding-parentheses-to-expression/solution.md) | Medium | String, Enumeration | Enumerate both parenthesis positions |
| 2233 | [Maximum Product After K Increments](2233-maximum-product-after-k-increments/solution.md) | Medium | Array, Greedy, Heap (Priority Queue) | Greedy: raise the minimum, done in bulk by leveling a sorted prefix |
| 2240 | [Number of Ways to Buy Pens and Pencils](2240-number-of-ways-to-buy-pens-and-pencils/solution.md) | Medium | Math, Enumeration | Enumerate one count, count the other with integer division |
| 2241 | [Design an ATM Machine](2241-design-an-atm-machine/solution.md) | Medium | Array, Greedy, Design | Greedy from the largest note, commit only on success |
| 2244 | [Minimum Rounds to Complete All Tasks](2244-minimum-rounds-to-complete-all-tasks/solution.md) | Medium | Array, Hash Table, Greedy, Counting | Count each difficulty, then ceil(count / 3) rounds |
| 2245 | [Maximum Trailing Zeros in a Cornered Path](2245-maximum-trailing-zeros-in-a-cornered-path/solution.md) | Medium | Array, Matrix, Prefix Sum | Row and column prefix sums of factors 2 and 5; try 4 L-shapes per corner |
| 2249 | [Count Lattice Points Inside a Circle](2249-count-lattice-points-inside-a-circle/solution.md) | Medium | Array, Hash Table, Math, Geometry, Enumeration | Enumerate grid points in the bounding box and test against each circle |
| 2250 | [Count Number of Rectangles Containing Each Point](2250-count-number-of-rectangles-containing-each-point/solution.md) | Medium | Array, Hash Table, Binary Search, Binary Indexed Tree, Sorting | Bucket rectangles by height; binary search sorted lengths per bucket |
| 2256 | [Minimum Average Difference](2256-minimum-average-difference/solution.md) | Medium | Array, Prefix Sum | Running prefix sum against the total |
| 2257 | [Count Unguarded Cells in the Grid](2257-count-unguarded-cells-in-the-grid/solution.md) | Medium | Array, Matrix, Simulation | Four directional sweeps with a 'currently seeing' flag |
| 2260 | [Minimum Consecutive Cards to Pick Up](2260-minimum-consecutive-cards-to-pick-up/solution.md) | Medium | Array, Hash Table, Sliding Window | Hash map of last seen index per value |
| 2261 | [K Divisible Elements Subarrays](2261-k-divisible-elements-subarrays/solution.md) | Medium | Array, Hash Table, Trie, Rolling Hash, Hash Function, Enumeration | Trie of subarrays: count new nodes while extending each start |
| 2265 | [Count Nodes Equal to Average of Subtree](2265-count-nodes-equal-to-average-of-subtree/solution.md) | Medium | Tree, Depth-First Search, Binary Tree | Post-order DFS returning (sum, size) |
| 2266 | [Count Number of Texts](2266-count-number-of-texts/solution.md) | Medium | Hash Table, Math, String, Dynamic Programming | Linear DP over the last letter's press count |
| 2270 | [Number of Ways to Split Array](2270-number-of-ways-to-split-array/solution.md) | Medium | Array, Prefix Sum | Running prefix sum against the total |
| 2271 | [Maximum White Tiles Covered by a Carpet](2271-maximum-white-tiles-covered-by-a-carpet/solution.md) | Medium | Array, Binary Search, Greedy, Sliding Window, Sorting, Prefix Sum | Sort, then sliding window with the carpet starting at a tile |
| 2274 | [Maximum Consecutive Floors Without Special Floors](2274-maximum-consecutive-floors-without-special-floors/solution.md) | Medium | Array, Sorting | Sort and take the largest gap |
| 2275 | [Largest Combination With Bitwise AND Greater Than Zero](2275-largest-combination-with-bitwise-and-greater-than-zero/solution.md) | Medium | Array, Hash Table, Bit Manipulation, Counting | Count set bits per position |
| 2279 | [Maximum Bags With Full Capacity of Rocks](2279-maximum-bags-with-full-capacity-of-rocks/solution.md) | Medium | Array, Greedy, Sorting | Greedy: fill the bags needing the fewest rocks first |
| 2280 | [Minimum Lines to Represent a Line Chart](2280-minimum-lines-to-represent-a-line-chart/solution.md) | Medium | Array, Math, Geometry, Sorting, Number Theory | Sort by x, compare consecutive slopes by exact cross-multiplication |
| 2284 | [Sender With Largest Word Count](2284-sender-with-largest-word-count/solution.md) | Medium | Array, Hash Table, String, Counting | Hash map of word totals with a tie-break by name |
| 2285 | [Maximum Total Importance of Roads](2285-maximum-total-importance-of-roads/solution.md) | Medium | Greedy, Graph Theory, Sorting, Heap (Priority Queue) | Greedy: larger values to higher-degree cities after sorting degrees |
| 2288 | [Apply Discount to Prices](2288-apply-discount-to-prices/solution.md) | Medium | String | Word-by-word parsing with exact integer cents |
| 2289 | [Steps to Make Array Non-decreasing](2289-steps-to-make-array-non-decreasing/solution.md) | Medium | Array, Linked List, Dynamic Programming, Stack, Monotonic Stack, Simulation | Monotonic stack storing the step each value is removed |
| 2294 | [Partition Array Such That Maximum Difference Is K](2294-partition-array-such-that-maximum-difference-is-k/solution.md) | Medium | Array, Greedy, Sorting | Sort, then greedily open a group at the smallest unplaced value |
| 2295 | [Replace Elements in an Array](2295-replace-elements-in-an-array/solution.md) | Medium | Array, Hash Table, Simulation | Hash map from value to index, updated per operation |
| 2300 | [Successful Pairs of Spells and Potions](2300-successful-pairs-of-spells-and-potions/solution.md) | Medium | Array, Two Pointers, Binary Search, Sorting | Sort potions, binary search the ceiling threshold per spell |
| 2304 | [Minimum Path Cost in a Grid](2304-minimum-path-cost-in-a-grid/solution.md) | Medium | Array, Dynamic Programming, Matrix | Row-by-row DP over the previous row's columns |
| 2305 | [Fair Distribution of Cookies](2305-fair-distribution-of-cookies/solution.md) | Medium | Array, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask | Backtracking with branch-and-bound pruning |
| 2310 | [Sum of Numbers With Units Digit K](2310-sum-of-numbers-with-units-digit-k/solution.md) | Medium | Math, Dynamic Programming, Greedy, Enumeration | Try counts 1..10 and check the last digit |
| 2311 | [Longest Binary Subsequence Less Than or Equal to K](2311-longest-binary-subsequence-less-than-or-equal-to-k/solution.md) | Medium | String, Dynamic Programming, Greedy, Memoization | Greedy from the right: keep every 0, keep a 1 while it fits |
| 2316 | [Count Unreachable Pairs of Nodes in an Undirected Graph](2316-count-unreachable-pairs-of-nodes-in-an-undirected-graph/solution.md) | Medium | Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Union-Find component sizes |
| 2317 | [Maximum XOR After Operations](2317-maximum-xor-after-operations/solution.md) | Medium | Array, Math, Bit Manipulation | Bitwise OR of all numbers |
| 2320 | [Count Number of Ways to Place Houses](2320-count-number-of-ways-to-place-houses/solution.md) | Medium | Dynamic Programming | Fibonacci DP for one side, then square |
| 2326 | [Spiral Matrix IV](2326-spiral-matrix-iv/solution.md) | Medium | Array, Linked List, Matrix, Simulation | Spiral simulation with direction turns |
| 2327 | [Number of People Aware of a Secret](2327-number-of-people-aware-of-a-secret/solution.md) | Medium | Dynamic Programming, Queue, Simulation | DP on new learners per day with a sliding sharer count |
| 2332 | [The Latest Time to Catch a Bus](2332-the-latest-time-to-catch-a-bus/solution.md) | Medium | Array, Two Pointers, Binary Search, Sorting | Sorting and boarding simulation with two pointers |
| 2333 | [Minimum Sum of Squared Difference](2333-minimum-sum-of-squared-difference/solution.md) | Medium | Array, Binary Search, Greedy, Sorting, Heap (Priority Queue) | Binary search on the cap for the largest gaps |
| 2336 | [Smallest Number in Infinite Set](2336-smallest-number-in-infinite-set/solution.md) | Medium | Hash Table, Design, Heap (Priority Queue), Ordered Set | Counter for the untouched tail plus a min-heap of added-back numbers |
| 2337 | [Move Pieces to Obtain a String](2337-move-pieces-to-obtain-a-string/solution.md) | Medium | Two Pointers, String | Two pointers over the pieces, skipping blanks |
| 2342 | [Max Sum of a Pair With Equal Sum of Digits](2342-max-sum-of-a-pair-with-equal-sum-of-digits/solution.md) | Medium | Array, Hash Table, Sorting, Heap (Priority Queue) | Hash map from digit sum to the largest value seen |
| 2343 | [Query Kth Smallest Trimmed Number](2343-query-kth-smallest-trimmed-number/solution.md) | Medium | Array, String, Divide and Conquer, Sorting, Heap (Priority Queue), Radix Sort, Quickselect | LSD radix sort, keeping the order after each digit |
| 2348 | [Number of Zero-Filled Subarrays](2348-number-of-zero-filled-subarrays/solution.md) | Medium | Array, Math | Count subarrays ending at each index via the current zero run |
| 2349 | [Design a Number Container System](2349-design-a-number-container-system/solution.md) | Medium | Hash Table, Design, Heap (Priority Queue), Ordered Set | Per-number min-heaps of indexes with lazy deletion |
| 2352 | [Equal Row and Column Pairs](2352-equal-row-and-column-pairs/solution.md) | Medium | Array, Hash Table, Matrix, Simulation | Hash rows, look up each column |
| 2353 | [Design a Food Rating System](2353-design-a-food-rating-system/solution.md) | Medium | Array, Hash Table, String, Design, Heap (Priority Queue), Ordered Set | Per-cuisine max-heaps with lazy deletion |
| 2358 | [Maximum Number of Groups Entering a Competition](2358-maximum-number-of-groups-entering-a-competition/solution.md) | Medium | Array, Math, Binary Search, Greedy | Largest k with k(k+1)/2 <= n |
| 2359 | [Find Closest Node to Given Two Nodes](2359-find-closest-node-to-given-two-nodes/solution.md) | Medium | Depth-First Search, Graph Theory | Walk both functional-graph paths, minimise the larger distance |
| 2364 | [Count Number of Bad Pairs](2364-count-number-of-bad-pairs/solution.md) | Medium | Array, Hash Table, Math, Counting | Rewrite as nums[i] - i, count good pairs with a hash map |
| 2365 | [Task Scheduler II](2365-task-scheduler-ii/solution.md) | Medium | Array, Hash Table, Simulation | Simulation with a map of next allowed day per task type |
| 2368 | [Reachable Nodes With Restrictions](2368-reachable-nodes-with-restrictions/solution.md) | Medium | Array, Hash Table, Tree, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | BFS from node 0 with restricted nodes pre-marked as visited |
| 2369 | [Check if There is a Valid Partition For The Array](2369-check-if-there-is-a-valid-partition-for-the-array/solution.md) | Medium | Array, Dynamic Programming | Prefix DP over the last block of length 2 or 3 |
| 2370 | [Longest Ideal Subsequence](2370-longest-ideal-subsequence/solution.md) | Medium | Hash Table, String, Dynamic Programming | DP indexed by the last letter (26 states) |
| 2374 | [Node With Highest Edge Score](2374-node-with-highest-edge-score/solution.md) | Medium | Hash Table, Graph Theory | Accumulate scores in an array, then argmax with ties to the smaller index |
| 2375 | [Construct Smallest Number From DI String](2375-construct-smallest-number-from-di-string/solution.md) | Medium | String, Backtracking, Stack, Greedy | Greedy: write 1..n+1 in order and reverse each run under a 'D' block (stack) |
| 2380 | [Time Needed to Rearrange a Binary String](2380-time-needed-to-rearrange-a-binary-string/solution.md) | Medium | String, Dynamic Programming, Simulation | One-pass DP on each '1''s arrival time |
| 2381 | [Shifting Letters II](2381-shifting-letters-ii/solution.md) | Medium | Array, String, Prefix Sum | Difference array of range shifts, then prefix sum |
| 2384 | [Largest Palindromic Number](2384-largest-palindromic-number/solution.md) | Medium | Hash Table, String, Greedy, Counting | Count digits, greedy pairs from 9 down, best odd digit in the middle |
| 2385 | [Amount of Time for Binary Tree to Be Infected](2385-amount-of-time-for-binary-tree-to-be-infected/solution.md) | Medium | Hash Table, Tree, Depth-First Search, Breadth-First Search, Binary Tree | Parent map, then BFS from the start node |
| 2390 | [Removing Stars From a String](2390-removing-stars-from-a-string/solution.md) | Medium | String, Stack, Simulation | Stack of kept characters |
| 2391 | [Minimum Amount of Time to Collect Garbage](2391-minimum-amount-of-time-to-collect-garbage/solution.md) | Medium | Array, String, Prefix Sum | Count units plus prefix travel to each kind's last house |
| 2396 | [Strictly Palindromic Number](2396-strictly-palindromic-number/solution.md) | Medium | Math, Two Pointers, Brainteaser | Math proof: base n - 2 gives "12" |
| 2397 | [Maximum Rows Covered by Columns](2397-maximum-rows-covered-by-columns/solution.md) | Medium | Array, Backtracking, Bit Manipulation, Matrix, Enumeration | Enumerate column subsets as bitmasks |
| 2400 | [Number of Ways to Reach a Position After Exactly k Steps](2400-number-of-ways-to-reach-a-position-after-exactly-k-steps/solution.md) | Medium | Math, Dynamic Programming, Combinatorics | Binomial coefficient via Pascal's triangle |
| 2401 | [Longest Nice Subarray](2401-longest-nice-subarray/solution.md) | Medium | Array, Bit Manipulation, Sliding Window | Sliding window with an OR mask of used bits |
| 2405 | [Optimal Partition of String](2405-optimal-partition-of-string/solution.md) | Medium | Hash Table, String, Greedy | Greedy cut with a letter bitmask |
| 2406 | [Divide Intervals Into Minimum Number of Groups](2406-divide-intervals-into-minimum-number-of-groups/solution.md) | Medium | Array, Two Pointers, Greedy, Sorting, Heap (Priority Queue), Prefix Sum | Sorted starts and ends, sweep for maximum overlap |
| 2408 | [Design SQL](2408-design-sql/solution.md) | Medium | Array, Hash Table, String, Design | Hash map of tables, each an ordered map from row id to row |
| 2410 | [Maximum Matching of Players With Trainers](2410-maximum-matching-of-players-with-trainers/solution.md) | Medium | Array, Two Pointers, Greedy, Sorting | Sort both, greedy two pointers |
| 2411 | [Smallest Subarrays With Maximum Bitwise OR](2411-smallest-subarrays-with-maximum-bitwise-or/solution.md) | Medium | Array, Binary Search, Bit Manipulation, Sliding Window | Right-to-left scan keeping the nearest index of each bit |
| 2414 | [Length of the Longest Alphabetical Continuous Substring](2414-length-of-the-longest-alphabetical-continuous-substring/solution.md) | Medium | String | One pass tracking the current run of consecutive letters |
| 2415 | [Reverse Odd Levels of Binary Tree](2415-reverse-odd-levels-of-binary-tree/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Binary Tree | DFS over mirror-image node pairs, swapping values on odd levels |
| 2419 | [Longest Subarray With Maximum Bitwise AND](2419-longest-subarray-with-maximum-bitwise-and/solution.md) | Medium | Array, Bit Manipulation, Brainteaser | Longest run of the maximum value (AND never increases) |
| 2420 | [Find All Good Indices](2420-find-all-good-indices/solution.md) | Medium | Array, Dynamic Programming, Prefix Sum | Precomputed run lengths from the left and from the right |
| 2424 | [Longest Uploaded Prefix](2424-longest-uploaded-prefix/solution.md) | Medium | Hash Table, Binary Search, Union-Find, Design, Binary Indexed Tree, Segment Tree, Heap (Priority Queue), Ordered Set | Boolean array with a pointer that only moves forward |
| 2425 | [Bitwise XOR of All Pairings](2425-bitwise-xor-of-all-pairings/solution.md) | Medium | Array, Bit Manipulation, Brainteaser | XOR parity: count how often each element appears |
| 2428 | [Maximum Sum of an Hourglass](2428-maximum-sum-of-an-hourglass/solution.md) | Medium | Array, Matrix, Prefix Sum | Enumerate every 3 x 3 window |
| 2429 | [Minimize XOR](2429-minimize-xor/solution.md) | Medium | Greedy, Bit Manipulation | Greedy bit placement from high to low |
| 2433 | [Find The Original Array of Prefix Xor](2433-find-the-original-array-of-prefix-xor/solution.md) | Medium | Array, Bit Manipulation | XOR of neighbouring prefix values |
| 2434 | [Using a Robot to Print the Lexicographically Smallest String](2434-using-a-robot-to-print-the-lexicographically-smallest-string/solution.md) | Medium | Hash Table, String, Stack, Greedy | Greedy stack with suffix minimums |
| 2438 | [Range Product Queries of Powers](2438-range-product-queries-of-powers/solution.md) | Medium | Array, Bit Manipulation, Prefix Sum | Prefix sums of exponents of the set bits |
| 2439 | [Minimize Maximum of Array](2439-minimize-maximum-of-array/solution.md) | Medium | Array, Binary Search, Dynamic Programming, Greedy, Prefix Sum | Prefix sum averages (ceil) |
| 2442 | [Count Number of Distinct Integers After Reverse Operations](2442-count-number-of-distinct-integers-after-reverse-operations/solution.md) | Medium | Array, Hash Table, Math, Counting | Hash set + digit reversal |
| 2443 | [Sum of Number and Its Reverse](2443-sum-of-number-and-its-reverse/solution.md) | Medium | Math, Enumeration | Brute-force enumeration |
| 2447 | [Number of Subarrays With GCD Equal to K](2447-number-of-subarrays-with-gcd-equal-to-k/solution.md) | Medium | Array, Math, Number Theory | Running GCD per start index |
| 2452 | [Words Within Two Edits of Dictionary](2452-words-within-two-edits-of-dictionary/solution.md) | Medium | Array, String, Trie | Brute-force comparison counting mismatched positions |
| 2453 | [Destroy Sequential Targets](2453-destroy-sequential-targets/solution.md) | Medium | Array, Hash Table, Counting | Count values by remainder modulo space |
| 2456 | [Most Popular Video Creator](2456-most-popular-video-creator/solution.md) | Medium | Array, Hash Table, String, Sorting, Heap (Priority Queue) | Hash maps of view totals and best video per creator |
| 2457 | [Minimum Addition to Make Integer Beautiful](2457-minimum-addition-to-make-integer-beautiful/solution.md) | Medium | Math, Greedy | Greedy rounding up digit by digit |
| 2461 | [Maximum Sum of Distinct Subarrays With Length K](2461-maximum-sum-of-distinct-subarrays-with-length-k/solution.md) | Medium | Array, Hash Table, Sliding Window | Fixed-size sliding window with a count map |
| 2462 | [Total Cost to Hire K Workers](2462-total-cost-to-hire-k-workers/solution.md) | Medium | Array, Two Pointers, Heap (Priority Queue), Simulation | Min-heap over two candidate ends with two pointers |
| 2466 | [Count Ways To Build Good Strings](2466-count-ways-to-build-good-strings/solution.md) | Medium | Dynamic Programming | Bottom-up DP on string length (climbing stairs with two step sizes) |
| 2467 | [Most Profitable Path in a Tree](2467-most-profitable-path-in-a-tree/solution.md) | Medium | Array, Tree, Depth-First Search, Breadth-First Search, Graph Theory | BFS for parents and depths, Bob's arrival times on his path, then root-to-leaf sums |
| 2470 | [Number of Subarrays With LCM Equal to K](2470-number-of-subarrays-with-lcm-equal-to-k/solution.md) | Medium | Array, Math, Number Theory | Extend each start, running LCM with early stop when it stops dividing k |
| 2471 | [Minimum Number of Operations to Sort a Binary Tree by Level](2471-minimum-number-of-operations-to-sort-a-binary-tree-by-level/solution.md) | Medium | Tree, Breadth-First Search, Binary Tree | Level-order BFS, then count permutation cycles per level |
| 2476 | [Closest Nodes Queries in a Binary Search Tree](2476-closest-nodes-queries-in-a-binary-search-tree/solution.md) | Medium | Array, Binary Search, Tree, Depth-First Search, Binary Search Tree, Binary Tree | In-order traversal to a sorted array, then binary search per query |
| 2477 | [Minimum Fuel Cost to Report to the Capital](2477-minimum-fuel-cost-to-report-to-the-capital/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search, Graph Theory | Subtree sizes by DFS; each edge costs ceil(size / seats) |
| 2482 | [Difference Between Ones and Zeros in Row and Column](2482-difference-between-ones-and-zeros-in-row-and-column/solution.md) | Medium | Array, Matrix, Simulation | Precompute row and column counts of ones |
| 2483 | [Minimum Penalty for a Shop](2483-minimum-penalty-for-a-shop/solution.md) | Medium | String, Prefix Sum | One-pass running balance (prefix sum of +1/-1) |
| 2486 | [Append Characters to String to Make Subsequence](2486-append-characters-to-string-to-make-subsequence/solution.md) | Medium | Two Pointers, String, Greedy | Two pointers: greedy subsequence matching of t's prefix |
| 2487 | [Remove Nodes From Linked List](2487-remove-nodes-from-linked-list/solution.md) | Medium | Linked List, Stack, Recursion, Monotonic Stack | Reverse, keep nodes not below the running maximum, reverse back |
| 2491 | [Divide Players Into Teams of Equal Skill](2491-divide-players-into-teams-of-equal-skill/solution.md) | Medium | Array, Hash Table, Two Pointers, Sorting | Sort and pair smallest with largest |
| 2492 | [Minimum Score of a Path Between Two Cities](2492-minimum-score-of-a-path-between-two-cities/solution.md) | Medium | Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Union-Find, then minimum edge in city 1's component |
| 2497 | [Maximum Star Sum of a Graph](2497-maximum-star-sum-of-a-graph/solution.md) | Medium | Array, Greedy, Graph Theory, Sorting, Heap (Priority Queue) | Greedy: top k positive neighbours per centre |
| 2498 | [Frog Jump II](2498-frog-jump-ii/solution.md) | Medium | Array, Binary Search, Greedy | Greedy: alternate stones, max gap of i to i+2 |
| 2501 | [Longest Square Streak in an Array](2501-longest-square-streak-in-an-array/solution.md) | Medium | Array, Hash Table, Binary Search, Dynamic Programming, Sorting | Hash set: follow the chain x, x^2, x^4, ... |
| 2502 | [Design Memory Allocator](2502-design-memory-allocator/solution.md) | Medium | Array, Hash Table, Design, Simulation | Owner array with a leftmost free-run scan |
| 2507 | [Smallest Value After Replacing With Sum of Prime Factors](2507-smallest-value-after-replacing-with-sum-of-prime-factors/solution.md) | Medium | Math, Simulation, Number Theory, Prime Factorization, Primality Test, Sieve Theory, Prime Number Sieve | Simulation with trial-division factorisation |
| 2512 | [Reward Top K Students](2512-reward-top-k-students/solution.md) | Medium | Array, Hash Table, String, Sorting, Heap (Priority Queue) | Hash map of word weights + sort by (score desc, id asc) |
| 2513 | [Minimize the Maximum of Two Arrays](2513-minimize-the-maximum-of-two-arrays/solution.md) | Medium | Math, Binary Search, Number Theory, Least Common Multiple, Inclusion-Exclusion Principle | Binary search on the answer + inclusion-exclusion counting |
| 2516 | [Take K of Each Character From Left and Right](2516-take-k-of-each-character-from-left-and-right/solution.md) | Medium | Hash Table, String, Sliding Window | Complement: longest middle window to leave untaken |
| 2517 | [Maximum Tastiness of Candy Basket](2517-maximum-tastiness-of-candy-basket/solution.md) | Medium | Array, Binary Search, Greedy, Sorting | Binary search on the answer with a greedy check |
| 2521 | [Distinct Prime Factors of Product of Array](2521-distinct-prime-factors-of-product-of-array/solution.md) | Medium | Array, Hash Table, Math, Number Theory, Prime Factorization, Euclidean Algorithm, Primality Test, Greatest Common Divisor, Sieve Theory, Prime Number Sieve | Trial division of each number into a set of primes |
| 2522 | [Partition String Into Substrings With Values at Most K](2522-partition-string-into-substrings-with-values-at-most-k/solution.md) | Medium | String, Dynamic Programming, Greedy | Greedy: extend each piece as long as it stays <= k |
| 2523 | [Closest Prime Numbers in Range](2523-closest-prime-numbers-in-range/solution.md) | Medium | Math, Number Theory, Primality Test, Sieve Theory, Prime Number Sieve | Sieve of Eratosthenes, then compare consecutive primes |
| 2526 | [Find Consecutive Integers from a Data Stream](2526-find-consecutive-integers-from-a-data-stream/solution.md) | Medium | Hash Table, Design, Queue, Counting, Data Stream | Running streak counter |
| 2527 | [Find Xor-Beauty of Array](2527-find-xor-beauty-of-array/solution.md) | Medium | Array, Math, Bit Manipulation | Symmetry cancels triples; answer is XOR of all values |
| 2530 | [Maximal Score After Applying K Operations](2530-maximal-score-after-applying-k-operations/solution.md) | Medium | Array, Greedy, Heap (Priority Queue) | Greedy with a max-heap |
| 2531 | [Make Number of Distinct Characters Equal](2531-make-number-of-distinct-characters-equal/solution.md) | Medium | Hash Table, String, Counting | Try all 26 x 26 letter swaps on count arrays |
| 2536 | [Increment Submatrices by One](2536-increment-submatrices-by-one/solution.md) | Medium | Array, Matrix, Prefix Sum | 2D difference array plus 2D prefix sum |
| 2537 | [Count the Number of Good Subarrays](2537-count-the-number-of-good-subarrays/solution.md) | Medium | Array, Hash Table, Sliding Window | Sliding window counting equal pairs |
| 2541 | [Minimum Operations to Make Array Equal II](2541-minimum-operations-to-make-array-equal-ii/solution.md) | Medium | Array, Math, Greedy | Balance of surplus and deficit in steps of k |
| 2542 | [Maximum Subsequence Score](2542-maximum-subsequence-score/solution.md) | Medium | Array, Greedy, Sorting, Heap (Priority Queue) | Sort by the minimum factor, min-heap of the k largest sums |
| 2545 | [Sort the Students by Their Kth Score](2545-sort-the-students-by-their-kth-score/solution.md) | Medium | Array, Sorting, Matrix | Sort rows by a key column |
| 2546 | [Apply Bitwise Operations to Make Strings Equal](2546-apply-bitwise-operations-to-make-strings-equal/solution.md) | Medium | String, Bit Manipulation | Invariant: presence of a 1 |
| 2550 | [Count Collisions of Monkeys on a Polygon](2550-count-collisions-of-monkeys-on-a-polygon/solution.md) | Medium | Math, Recursion | Complement counting + fast modular power |
| 2554 | [Maximum Number of Integers to Choose From a Range I](2554-maximum-number-of-integers-to-choose-from-a-range-i/solution.md) | Medium | Array, Hash Table, Binary Search, Greedy, Sorting | Greedy: take smallest allowed numbers first |
| 2555 | [Maximize Win From Two Segments](2555-maximize-win-from-two-segments/solution.md) | Medium | Array, Binary Search, Sliding Window | Sliding window + prefix best |
| 2556 | [Disconnect Path in a Binary Matrix by at Most One Flip](2556-disconnect-path-in-a-binary-matrix-by-at-most-one-flip/solution.md) | Medium | Array, Dynamic Programming, Depth-First Search, Breadth-First Search, Matrix | Forward/backward reachability, anti-diagonal cut cell |
| 2559 | [Count Vowel Strings in Ranges](2559-count-vowel-strings-in-ranges/solution.md) | Medium | Array, String, Prefix Sum | Prefix sum over a 0/1 flag |
| 2560 | [House Robber IV](2560-house-robber-iv/solution.md) | Medium | Array, Binary Search, Dynamic Programming, Greedy | Binary search on the answer with a greedy check |
| 2563 | [Count the Number of Fair Pairs](2563-count-the-number-of-fair-pairs/solution.md) | Medium | Array, Two Pointers, Binary Search, Sorting | Sort, then count pairs with sum at most X by two pointers |
| 2564 | [Substring XOR Queries](2564-substring-xor-queries/solution.md) | Medium | Array, Hash Table, String, Bit Manipulation | XOR inversion plus a table of short substrings |
| 2567 | [Minimum Score by Changing Two Elements](2567-minimum-score-by-changing-two-elements/solution.md) | Medium | Array, Greedy, Sorting | Sort and try the three ways to drop two extremes |
| 2568 | [Minimum Impossible OR](2568-minimum-impossible-or/solution.md) | Medium | Array, Bit Manipulation, Brainteaser | Smallest missing power of two |
| 2571 | [Minimum Operations to Reduce an Integer to 0](2571-minimum-operations-to-reduce-an-integer-to-0/solution.md) | Medium | Dynamic Programming, Greedy, Bit Manipulation | Greedy on runs of set bits |
| 2572 | [Count the Number of Square-Free Subsets](2572-count-the-number-of-square-free-subsets/solution.md) | Medium | Array, Math, Dynamic Programming, Bit Manipulation, Number Theory, Bitmask | Bitmask DP over the ten primes below 30 |
| 2575 | [Find the Divisibility Array of a String](2575-find-the-divisibility-array-of-a-string/solution.md) | Medium | Array, Math, String | Running remainder of a prefix number |
| 2576 | [Find the Maximum Number of Marked Indices](2576-find-the-maximum-number-of-marked-indices/solution.md) | Medium | Array, Two Pointers, Binary Search, Greedy, Sorting | Sort, then greedily pair the smaller half with the larger half |
| 2579 | [Count Total Number of Colored Cells](2579-count-total-number-of-colored-cells/solution.md) | Medium | Math | Closed formula: sum of diamond rings |
| 2580 | [Count Ways to Group Overlapping Ranges](2580-count-ways-to-group-overlapping-ranges/solution.md) | Medium | Array, Sorting | Sort and merge intervals, answer 2^blocks |
| 2583 | [Kth Largest Sum in a Binary Tree](2583-kth-largest-sum-in-a-binary-tree/solution.md) | Medium | Tree, Breadth-First Search, Sorting, Binary Tree | Level-order BFS, then sort the level sums |
| 2587 | [Rearrange Array to Maximize Prefix Score](2587-rearrange-array-to-maximize-prefix-score/solution.md) | Medium | Array, Greedy, Sorting, Prefix Sum | Greedy: sort descending, count positive prefix sums |
| 2588 | [Count the Number of Beautiful Subarrays](2588-count-the-number-of-beautiful-subarrays/solution.md) | Medium | Array, Hash Table, Bit Manipulation, Prefix Sum | Prefix XOR with a hash map of counts |
| 2592 | [Maximize Greatness of an Array](2592-maximize-greatness-of-an-array/solution.md) | Medium | Array, Two Pointers, Greedy, Sorting | Sort + two pointers greedy matching |
| 2593 | [Find Score of an Array After Marking All Elements](2593-find-score-of-an-array-after-marking-all-elements/solution.md) | Medium | Array, Hash Table, Sorting, Heap (Priority Queue), Simulation | Sort indices by (value, index) and simulate marking |
| 2594 | [Minimum Time to Repair Cars](2594-minimum-time-to-repair-cars/solution.md) | Medium | Array, Binary Search | Binary search on the answer (time) |
| 2596 | [Check Knight Tour Configuration](2596-check-knight-tour-configuration/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Matrix, Simulation | Position table + check each consecutive move |
| 2597 | [The Number of Beautiful Subsets](2597-the-number-of-beautiful-subsets/solution.md) | Medium | Array, Hash Table, Math, Dynamic Programming, Backtracking, Sorting, Combinatorics | Group by remainder mod k + house-robber DP |
| 2598 | [Smallest Missing Non-negative Integer After Operations](2598-smallest-missing-non-negative-integer-after-operations/solution.md) | Medium | Array, Hash Table, Math, Greedy | Count residues mod value, greedily build 0, 1, 2, ... |
| 2601 | [Prime Subtraction Operation](2601-prime-subtraction-operation/solution.md) | Medium | Array, Math, Binary Search, Greedy, Number Theory | Greedy: subtract the largest prime that keeps the array increasing |
| 2602 | [Minimum Operations to Make All Array Elements Equal](2602-minimum-operations-to-make-all-array-elements-equal/solution.md) | Medium | Array, Binary Search, Sorting, Prefix Sum | Sort, prefix sums and binary search per query |
| 2606 | [Find the Substring With Maximum Cost](2606-find-the-substring-with-maximum-cost/solution.md) | Medium | Array, Hash Table, String, Dynamic Programming | Kadane's maximum subarray over character values |
| 2607 | [Make K-Subarray Sums Equal](2607-make-k-subarray-sums-equal/solution.md) | Medium | Array, Math, Greedy, Sorting, Number Theory | Split into gcd(n, k) cyclic classes, move each to its median |
| 2610 | [Convert an Array Into a 2D Array With Conditions](2610-convert-an-array-into-a-2d-array-with-conditions/solution.md) | Medium | Array, Hash Table | Counting: the k-th copy of a value goes to row k |
| 2611 | [Mice and Cheese](2611-mice-and-cheese/solution.md) | Medium | Array, Greedy, Sorting, Heap (Priority Queue) | Give mouse 2 everything, then switch the k largest differences |
| 2615 | [Sum of Distances](2615-sum-of-distances/solution.md) | Medium | Array, Hash Table, Prefix Sum | Group indices by value, prefix sums of indices |
| 2616 | [Minimize the Maximum Difference of Pairs](2616-minimize-the-maximum-difference-of-pairs/solution.md) | Medium | Array, Binary Search, Dynamic Programming, Greedy, Sorting | Binary search on the answer with greedy adjacent pairing |
| 2640 | [Find the Score of All Prefixes of an Array](2640-find-the-score-of-all-prefixes-of-an-array/solution.md) | Medium | Array, Prefix Sum | Running prefix maximum and running sum |
| 2641 | [Cousins in Binary Tree II](2641-cousins-in-binary-tree-ii/solution.md) | Medium | Hash Table, Tree, Depth-First Search, Breadth-First Search, Binary Tree | Level-order BFS: next-level sum minus sibling sum |
| 2645 | [Minimum Additions to Make Valid String](2645-minimum-additions-to-make-valid-string/solution.md) | Medium | String, Dynamic Programming, Stack, Greedy | Count "abc" blocks by counting non-increasing steps |
| 2653 | [Sliding Subarray Beauty](2653-sliding-subarray-beauty/solution.md) | Medium | Array, Hash Table, Sliding Window | Sliding window with a counting array over the small value range |
| 2654 | [Minimum Number of Operations to Make All Array Elements Equal to 1](2654-minimum-number-of-operations-to-make-all-array-elements-equal-to-1/solution.md) | Medium | Array, Math, Number Theory, Euclidean Algorithm, Greatest Common Divisor | Count ones, else shortest subarray with GCD 1 |
| 2657 | [Find the Prefix Common Array of Two Arrays](2657-find-the-prefix-common-array-of-two-arrays/solution.md) | Medium | Array, Hash Table, Bit Manipulation | Counting seen values in one pass |
| 2658 | [Maximum Number of Fish in a Grid](2658-maximum-number-of-fish-in-a-grid/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix | Flood fill (iterative DFS) summing each water component |
| 2661 | [First Completely Painted Row or Column](2661-first-completely-painted-row-or-column/solution.md) | Medium | Array, Hash Table, Matrix | Position lookup plus row/column counters |
| 2662 | [Minimum Cost of a Path With Special Roads](2662-minimum-cost-of-a-path-with-special-roads/solution.md) | Medium | Array, Graph Theory, Heap (Priority Queue), Shortest Path | Dense Dijkstra over the start and the road endpoints |
| 2671 | [Frequency Tracker](2671-frequency-tracker/solution.md) | Medium | Hash Table, Design | Two hash maps: value counts and counts of counts |
| 2672 | [Number of Adjacent Elements With the Same Color](2672-number-of-adjacent-elements-with-the-same-color/solution.md) | Medium | Array | Incremental counting: update only the two neighbouring pairs |
| 2673 | [Make Costs of Paths Equal in a Binary Tree](2673-make-costs-of-paths-equal-in-a-binary-tree/solution.md) | Medium | Array, Dynamic Programming, Greedy, Tree, Binary Tree | Bottom-up greedy: level each sibling pair |
| 2679 | [Sum in a Matrix](2679-sum-in-a-matrix/solution.md) | Medium | Array, Sorting, Heap (Priority Queue), Matrix, Simulation | Sort each row, then take column maxima |
| 2680 | [Maximum OR](2680-maximum-or/solution.md) | Medium | Array, Greedy, Bit Manipulation, Prefix Sum | Greedy: all doublings on one element, prefix and suffix OR |
| 2683 | [Neighboring Bitwise XOR](2683-neighboring-bitwise-xor/solution.md) | Medium | Array, Bit Manipulation | XOR of all values must be zero |
| 2684 | [Maximum Number of Moves in a Grid](2684-maximum-number-of-moves-in-a-grid/solution.md) | Medium | Array, Dynamic Programming, Matrix | Column-by-column reachability DP |
| 2685 | [Count the Number of Complete Components](2685-count-the-number-of-complete-components/solution.md) | Medium | Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Union-Find, compare edge count with v(v-1)/2 |
| 2698 | [Find the Punishment Number of an Integer](2698-find-the-punishment-number-of-an-integer/solution.md) | Medium | Math, Backtracking | Backtracking over digit splits of i squared |
| 2707 | [Extra Characters in a String](2707-extra-characters-in-a-string/solution.md) | Medium | Array, Hash Table, String, Dynamic Programming, Trie | Suffix DP over a word set: skip a character or jump over a matching word |
| 2708 | [Maximum Strength of a Group](2708-maximum-strength-of-a-group/solution.md) | Medium | Array, Dynamic Programming, Backtracking, Greedy, Bit Manipulation, Sorting, Enumeration | Greedy product: drop zeros and the negative closest to zero when negatives are odd |
| 2711 | [Difference of Number of Distinct Values on Diagonals](2711-difference-of-number-of-distinct-values-on-diagonals/solution.md) | Medium | Array, Hash Table, Matrix | Walk each diagonal twice with a set: prefix and suffix distinct counts |
| 2712 | [Minimum Cost to Make All Characters Equal](2712-minimum-cost-to-make-all-characters-equal/solution.md) | Medium | String, Dynamic Programming, Greedy | Greedy: each boundary costs min(i, n - i) |
| 2718 | [Sum of Matrix After Queries](2718-sum-of-matrix-after-queries/solution.md) | Medium | Array, Hash Table | Process queries backwards, counting untouched rows and columns |
| 2730 | [Find the Longest Semi-Repetitive Substring](2730-find-the-longest-semi-repetitive-substring/solution.md) | Medium | String, Sliding Window | Sliding window allowing one equal adjacent pair |
| 2731 | [Movement of Robots](2731-movement-of-robots/solution.md) | Medium | Array, Brainteaser, Sorting, Prefix Sum | Collisions as pass-through, then sorted prefix sums of pairwise distances |
| 2734 | [Lexicographically Smallest String After Substring Operation](2734-lexicographically-smallest-string-after-substring-operation/solution.md) | Medium | String, Greedy | Greedy: decrement the first run of non-'a' letters |
| 2735 | [Collecting Chocolates](2735-collecting-chocolates/solution.md) | Medium | Array, Enumeration | Enumerate the rotation count with running minimums |
| 2740 | [Find the Value of the Partition](2740-find-the-value-of-the-partition/solution.md) | Medium | Array, Sorting | Sort and take the smallest adjacent gap |
| 2741 | [Special Permutations](2741-special-permutations/solution.md) | Medium | Array, Dynamic Programming, Bit Manipulation, Bitmask | Bitmask DP over (used set, last element) |
| 2745 | [Construct the Longest New String](2745-construct-the-longest-new-string/solution.md) | Medium | Math, Dynamic Programming, Greedy, Brainteaser | Closed-form count: alternate AA/BB, append all AB |
| 2746 | [Decremental String Concatenation](2746-decremental-string-concatenation/solution.md) | Medium | Array, String, Dynamic Programming | DP over the first and last letter of the built string |
| 2747 | [Count Zero Request Servers](2747-count-zero-request-servers/solution.md) | Medium | Array, Hash Table, Sliding Window, Sorting | Offline queries with a sliding time window |
| 2749 | [Minimum Operations to Make the Integer Zero](2749-minimum-operations-to-make-the-integer-zero/solution.md) | Medium | Bit Manipulation, Brainteaser, Enumeration | Enumerate the number of operations, check popcount bounds |
| 2750 | [Ways to Split Array Into Good Subarrays](2750-ways-to-split-array-into-good-subarrays/solution.md) | Medium | Array, Math, Dynamic Programming | Multiply the gaps between consecutive ones |
| 2761 | [Prime Pairs With Target Sum](2761-prime-pairs-with-target-sum/solution.md) | Medium | Array, Math, Enumeration, Number Theory | Sieve of Eratosthenes, then scan x up to n/2 |
| 2762 | [Continuous Subarrays](2762-continuous-subarrays/solution.md) | Medium | Array, Queue, Sliding Window, Heap (Priority Queue), Ordered Set, Monotonic Queue | Sliding window with monotonic max and min deques |
| 2766 | [Relocate Marbles](2766-relocate-marbles/solution.md) | Medium | Array, Hash Table, Sorting, Simulation | Hash set of occupied positions |
| 2767 | [Partition String Into Minimum Beautiful Substrings](2767-partition-string-into-minimum-beautiful-substrings/solution.md) | Medium | Hash Table, String, Dynamic Programming, Backtracking | DP over cut positions with a set of powers |
| 2768 | [Number of Black Blocks](2768-number-of-black-blocks/solution.md) | Medium | Array, Hash Table, Enumeration | Hash map over the 2x2 blocks each black cell touches |
| 2770 | [Maximum Number of Jumps to Reach the Last Index](2770-maximum-number-of-jumps-to-reach-the-last-index/solution.md) | Medium | Array, Dynamic Programming | Longest path DP over forward jumps |
| 2771 | [Longest Non-decreasing Subarray From Two Arrays](2771-longest-non-decreasing-subarray-from-two-arrays/solution.md) | Medium | Array, Dynamic Programming | Two-state DP over the last pick |
| 2772 | [Apply Operations to Make All Array Elements Equal to Zero](2772-apply-operations-to-make-all-array-elements-equal-to-zero/solution.md) | Medium | Array, Prefix Sum | Greedy with a difference array |
| 2779 | [Maximum Beauty of an Array After Applying Operation](2779-maximum-beauty-of-an-array-after-applying-operation/solution.md) | Medium | Array, Binary Search, Sliding Window, Sorting | Sort and sliding window of width 2k |
| 2780 | [Minimum Index of a Valid Split](2780-minimum-index-of-a-valid-split/solution.md) | Medium | Array, Hash Table, Sorting | Majority vote and a prefix count sweep |
| 2785 | [Sort Vowels in a String](2785-sort-vowels-in-a-string/solution.md) | Medium | String, Sorting | Extract, sort and write back into the vowel slots |
| 2786 | [Visit Array Positions to Maximize Score](2786-visit-array-positions-to-maximize-score/solution.md) | Medium | Array, Dynamic Programming | DP keeping the best score per parity of the last value |
| 2787 | [Ways to Express an Integer as Sum of Powers](2787-ways-to-express-an-integer-as-sum-of-powers/solution.md) | Medium | Dynamic Programming | 0/1 knapsack counting over the powers |
| 2789 | [Largest Element in an Array after Merge Operations](2789-largest-element-in-an-array-after-merge-operations/solution.md) | Medium | Array, Greedy | Greedy right-to-left accumulation |
| 2799 | [Count Complete Subarrays in an Array](2799-count-complete-subarrays-in-an-array/solution.md) | Medium | Array, Hash Table, Sliding Window | Sliding window counting valid start positions |
| 2800 | [Shortest String That Contains Three Strings](2800-shortest-string-that-contains-three-strings/solution.md) | Medium | String, Greedy, Enumeration | Try all 6 orders, merging with maximum overlap |
| 2807 | [Insert Greatest Common Divisors in Linked List](2807-insert-greatest-common-divisors-in-linked-list/solution.md) | Medium | Linked List, Math, Number Theory | Single pass splicing a GCD node between neighbours |
| 2808 | [Minimum Seconds to Equalize a Circular Array](2808-minimum-seconds-to-equalize-a-circular-array/solution.md) | Medium | Array, Hash Table | Largest circular gap between equal values, halved |
| 2811 | [Check if it is Possible to Split Array](2811-check-if-it-is-possible-to-split-array/solution.md) | Medium | Array, Dynamic Programming, Greedy | Greedy observation: some adjacent pair must reach m |
| 2812 | [Find the Safest Path in a Grid](2812-find-the-safest-path-in-a-grid/solution.md) | Medium | Array, Binary Search, Breadth-First Search, Union-Find, Heap (Priority Queue), Matrix | Multi-source BFS, then union-find opening cells by decreasing distance |
| 2816 | [Double a Number Represented as a Linked List](2816-double-a-number-represented-as-a-linked-list/solution.md) | Medium | Linked List, Math, Stack | Look-ahead carry: next digit >= 5 adds one |
| 2817 | [Minimum Absolute Difference Between Elements With Constraint](2817-minimum-absolute-difference-between-elements-with-constraint/solution.md) | Medium | Array, Binary Search, Ordered Set | Ordered set (Fenwick tree over ranks) with predecessor/successor queries |
| 2825 | [Make String a Subsequence Using Cyclic Increments](2825-make-string-a-subsequence-using-cyclic-increments/solution.md) | Medium | Two Pointers, String | Greedy two-pointer subsequence matching |
| 2826 | [Sorting Three Groups](2826-sorting-three-groups/solution.md) | Medium | Array, Binary Search, Dynamic Programming | DP over the last kept value (1, 2 or 3) |
| 2829 | [Determine the Minimum Sum of a k-avoiding Array](2829-determine-the-minimum-sum-of-a-k-avoiding-array/solution.md) | Medium | Math, Greedy | Greedy smallest values, closed-form sum |
| 2830 | [Maximize the Profit as the Salesman](2830-maximize-the-profit-as-the-salesman/solution.md) | Medium | Array, Hash Table, Binary Search, Dynamic Programming, Sorting | Weighted interval scheduling DP, offers grouped by end |
| 2831 | [Find the Longest Equal Subarray](2831-find-the-longest-equal-subarray/solution.md) | Medium | Array, Hash Table, Binary Search, Sliding Window | Sliding window over each value's index list |
| 2834 | [Find the Minimum Possible Sum of a Beautiful Array](2834-find-the-minimum-possible-sum-of-a-beautiful-array/solution.md) | Medium | Math, Greedy | Greedy smallest values, closed-form sum modulo 1e9+7 |
| 2840 | [Check if Strings Can be Made Equal With Operations II](2840-check-if-strings-can-be-made-equal-with-operations-ii/solution.md) | Medium | Hash Table, String, Sorting | Letter counts per index parity |
| 2841 | [Maximum Sum of Almost Unique Subarray](2841-maximum-sum-of-almost-unique-subarray/solution.md) | Medium | Array, Hash Table, Sliding Window | Fixed-size sliding window with a count map |
| 2844 | [Minimum Operations to Make a Special Number](2844-minimum-operations-to-make-a-special-number/solution.md) | Medium | Math, String, Greedy, Enumeration | Enumerate the four two-digit endings greedily |
| 2845 | [Count of Interesting Subarrays](2845-count-of-interesting-subarrays/solution.md) | Medium | Array, Hash Table, Prefix Sum | Prefix count modulo with a hash map |
| 2849 | [Determine if a Cell Is Reachable at a Given Time](2849-determine-if-a-cell-is-reachable-at-a-given-time/solution.md) | Medium | Math | Chebyshev distance with a zero-distance special case |
| 2850 | [Minimum Moves to Spread Stones Over Grid](2850-minimum-moves-to-spread-stones-over-grid/solution.md) | Medium | Array, Dynamic Programming, Backtracking, Bit Manipulation, Matrix, Bitmask | Backtracking assignment of surplus stones to empty cells |
| 2856 | [Minimum Array Length After Pair Removals](2856-minimum-array-length-after-pair-removals/solution.md) | Medium | Array, Hash Table, Two Pointers, Binary Search, Greedy, Counting | Majority count decides the leftover |
| 2857 | [Count Pairs of Points With Distance k](2857-count-pairs-of-points-with-distance-k/solution.md) | Medium | Array, Hash Table, Bit Manipulation | Enumerate the split of k and look up the partner in a hash map |
| 2860 | [Happy Students](2860-happy-students/solution.md) | Medium | Array, Sorting, Enumeration | Sort and enumerate the group size |
| 2861 | [Maximum Number of Alloys](2861-maximum-number-of-alloys/solution.md) | Medium | Array, Binary Search | Binary search on the answer for each machine |
| 2865 | [Beautiful Towers I](2865-beautiful-towers-i/solution.md) | Medium | Array, Stack, Monotonic Stack | Try every peak, spread running minimums outward |
| 2866 | [Beautiful Towers II](2866-beautiful-towers-ii/solution.md) | Medium | Array, Stack, Monotonic Stack | Monotonic stack for prefix and suffix mountain sums |
| 2870 | [Minimum Number of Operations to Make Array Empty](2870-minimum-number-of-operations-to-make-array-empty/solution.md) | Medium | Array, Hash Table, Greedy, Counting | Count frequencies, ceil(count / 3) per value |
| 2871 | [Split Array Into Maximum Number of Subarrays](2871-split-array-into-maximum-number-of-subarrays/solution.md) | Medium | Array, Greedy, Bit Manipulation | Greedy cut whenever the running AND hits zero |
| 2874 | [Maximum Value of an Ordered Triplet II](2874-maximum-value-of-an-ordered-triplet-ii/solution.md) | Medium | Array, Prefix Sum | One pass tracking best prefix max and best difference |
| 2875 | [Minimum Size Subarray in Infinite Array](2875-minimum-size-subarray-in-infinite-array/solution.md) | Medium | Array, Hash Table, Sliding Window, Prefix Sum | Whole copies plus a sliding window over the doubled array |
| 2895 | [Minimum Processing Time](2895-minimum-processing-time/solution.md) | Medium | Array, Greedy, Sorting | Sort both, pair earliest processor with longest tasks |
| 2896 | [Apply Operations to Make Two Strings Equal](2896-apply-operations-to-make-two-strings-equal/solution.md) | Medium | String, Dynamic Programming | DP over mismatch positions with half-cost x |
| 2901 | [Longest Unequal Adjacent Groups Subsequence II](2901-longest-unequal-adjacent-groups-subsequence-ii/solution.md) | Medium | Array, String, Dynamic Programming | LIS-style DP with parent pointers |
| 2904 | [Shortest and Lexicographically Smallest Beautiful String](2904-shortest-and-lexicographically-smallest-beautiful-string/solution.md) | Medium | String, Sliding Window | Sliding window trimmed to start at a one |
| 2905 | [Find Indices With Index and Value Difference II](2905-find-indices-with-index-and-value-difference-ii/solution.md) | Medium | Array, Two Pointers | Sliding gap with running min/max index |
| 2906 | [Construct Product Matrix](2906-construct-product-matrix/solution.md) | Medium | Array, Matrix, Prefix Sum | Prefix and suffix products over the flattened grid |
| 2909 | [Minimum Sum of Mountain Triplets II](2909-minimum-sum-of-mountain-triplets-ii/solution.md) | Medium | Array, Prefix Sum | Prefix and suffix minimums around each peak |
| 2910 | [Minimum Number of Groups to Create a Valid Assignment](2910-minimum-number-of-groups-to-create-a-valid-assignment/solution.md) | Medium | Array, Hash Table, Greedy | Try group sizes from the smallest frequency down |
| 2914 | [Minimum Number of Changes to Make Binary String Beautiful](2914-minimum-number-of-changes-to-make-binary-string-beautiful/solution.md) | Medium | String | Count mismatched aligned pairs |
| 2915 | [Length of the Longest Subsequence That Sums to Target](2915-length-of-the-longest-subsequence-that-sums-to-target/solution.md) | Medium | Array, Dynamic Programming, Knapsack Problem, 0-1 Knapsack | 0/1 knapsack DP on the sum |
| 2918 | [Minimum Equal Sum of Two Arrays After Replacing Zeros](2918-minimum-equal-sum-of-two-arrays-after-replacing-zeros/solution.md) | Medium | Array, Greedy | Compare minimum sums with zeros set to 1 |
| 2919 | [Minimum Increment Operations to Make Array Beautiful](2919-minimum-increment-operations-to-make-array-beautiful/solution.md) | Medium | Array, Dynamic Programming | Rolling DP over the last raised index |
| 2924 | [Find Champion II](2924-find-champion-ii/solution.md) | Medium | Graph Theory | Count nodes with in-degree zero |
| 2925 | [Maximum Score After Applying Operations on a Tree](2925-maximum-score-after-applying-operations-on-a-tree/solution.md) | Medium | Dynamic Programming, Tree, Depth-First Search, DP on Trees | Tree DP on the cheapest value to leave behind |
| 2929 | [Distribute Candies Among Children II](2929-distribute-candies-among-children-ii/solution.md) | Medium | Math, Combinatorics, Enumeration | Stars and bars with inclusion-exclusion |
| 2930 | [Number of Strings Which Can Be Rearranged to Contain Substring](2930-number-of-strings-which-can-be-rearranged-to-contain-substring/solution.md) | Medium | Math, Dynamic Programming, Combinatorics | Inclusion-exclusion with modular powers |
| 2933 | [High-Access Employees](2933-high-access-employees/solution.md) | Medium | Array, Hash Table, String, Sorting | Group by name, sort times, check windows of three |
| 2934 | [Minimum Operations to Maximize Last Elements in Arrays](2934-minimum-operations-to-maximize-last-elements-in-arrays/solution.md) | Medium | Array, Enumeration | Enumerate whether the last pair is swapped, then greedy per index |
| 2938 | [Separate Black and White Balls](2938-separate-black-and-white-balls/solution.md) | Medium | Two Pointers, String, Greedy | Count inversions: ones seen before each zero |
| 2939 | [Maximum Xor Product](2939-maximum-xor-product/solution.md) | Medium | Math, Greedy, Bit Manipulation | Greedy bit assignment from the top, balancing the two factors |
| 2943 | [Maximize Area of Square Hole in Grid](2943-maximize-area-of-square-hole-in-grid/solution.md) | Medium | Array, Sorting | Sort and find the longest run of consecutive bars |
| 2944 | [Minimum Number of Coins for Fruits](2944-minimum-number-of-coins-for-fruits/solution.md) | Medium | Array, Dynamic Programming, Queue, Heap (Priority Queue), Monotonic Queue | Suffix DP with a sliding-window minimum (monotonic deque) |
| 2947 | [Count Beautiful Substrings I](2947-count-beautiful-substrings-i/solution.md) | Medium | Hash Table, Math, String, Enumeration, Number Theory, Prefix Sum | Enumerate substrings with running vowel and consonant counts |
| 2948 | [Make Lexicographically Smallest Array by Swapping Elements](2948-make-lexicographically-smallest-array-by-swapping-elements/solution.md) | Medium | Array, Union-Find, Sorting | Sort values and group neighbours within the limit, then refill each group's positions |
| 2952 | [Minimum Number of Coins to be Added](2952-minimum-number-of-coins-to-be-added/solution.md) | Medium | Array, Greedy, Sorting | Greedy reachable-sum range (patching) |
| 2957 | [Remove Adjacent Almost-Equal Characters](2957-remove-adjacent-almost-equal-characters/solution.md) | Medium | String, Dynamic Programming, Greedy | Greedy scan, change every second character of a bad run |
| 2958 | [Length of Longest Subarray With at Most K Frequency](2958-length-of-longest-subarray-with-at-most-k-frequency/solution.md) | Medium | Array, Hash Table, Sliding Window | Sliding window with a frequency map |
| 2961 | [Double Modular Exponentiation](2961-double-modular-exponentiation/solution.md) | Medium | Array, Math, Simulation | Fast modular exponentiation, applied twice |
| 2962 | [Count Subarrays Where Max Element Appears at Least K Times](2962-count-subarrays-where-max-element-appears-at-least-k-times/solution.md) | Medium | Array, Sliding Window | Sliding window counting valid start positions |
| 2966 | [Divide Array Into Arrays With Max Difference](2966-divide-array-into-arrays-with-max-difference/solution.md) | Medium | Array, Greedy, Sorting | Sort, then cut into consecutive triples |
| 2967 | [Minimum Cost to Make Array Equalindromic](2967-minimum-cost-to-make-array-equalindromic/solution.md) | Medium | Array, Math, Binary Search, Greedy, Sorting | Median, then the nearest palindromes on each side |
| 2971 | [Find Polygon With the Largest Perimeter](2971-find-polygon-with-the-largest-perimeter/solution.md) | Medium | Array, Greedy, Sorting, Prefix Sum, Polygons | Sort, then prefix sum check for the longest side |
| 2975 | [Maximum Square Area by Removing Fences From a Field](2975-maximum-square-area-by-removing-fences-from-a-field/solution.md) | Medium | Array, Hash Table, Enumeration | Set of all pairwise gaps, intersect both directions |
| 2976 | [Minimum Cost to Convert String I](2976-minimum-cost-to-convert-string-i/solution.md) | Medium | Array, String, Graph Theory, Shortest Path | Floyd-Warshall on the 26 letters |
| 2981 | [Find Longest Special Substring That Occurs Thrice I](2981-find-longest-special-substring-that-occurs-thrice-i/solution.md) | Medium | Hash Table, String, Binary Search, Sliding Window, Counting | Three longest runs per letter |
| 2982 | [Find Longest Special Substring That Occurs Thrice II](2982-find-longest-special-substring-that-occurs-thrice-ii/solution.md) | Medium | Hash Table, String, Binary Search, Sliding Window, Counting | Three longest runs per letter |
| 2997 | [Minimum Number of Operations to Make Array XOR Equal to K](2997-minimum-number-of-operations-to-make-array-xor-equal-to-k/solution.md) | Medium | Array, Bit Manipulation | XOR all, count set bits |
| 2998 | [Minimum Number of Operations to Make X and Y Equal](2998-minimum-number-of-operations-to-make-x-and-y-equal/solution.md) | Medium | Dynamic Programming, Breadth-First Search, Memoization | Memoized recursion around multiples of 5 and 11 |
| 3001 | [Minimum Moves to Capture The Queen](3001-minimum-moves-to-capture-the-queen/solution.md) | Medium | Math, Enumeration | Case analysis of rook and bishop lines |
| 3002 | [Maximum Size of a Set After Removals](3002-maximum-size-of-a-set-after-removals/solution.md) | Medium | Array, Hash Table, Greedy | Greedy count of unique and shared values |
| 3006 | [Find Beautiful Indices in the Given Array I](3006-find-beautiful-indices-in-the-given-array-i/solution.md) | Medium | Two Pointers, String, Binary Search, Rolling Hash, String Matching, Hash Function, Z Algorithm, Knuth–Morris–Pratt Algorithm, Boyer–Moore String-Search Algorithm | KMP matching plus two pointers |
| 3007 | [Maximum Number That Sum of the Prices Is Less Than or Equal to K](3007-maximum-number-that-sum-of-the-prices-is-less-than-or-equal-to-k/solution.md) | Medium | Math, Binary Search, Dynamic Programming, Bit Manipulation | Binary search on the answer with per-bit counting |
| 3011 | [Find if Array Can Be Sorted](3011-find-if-array-can-be-sorted/solution.md) | Medium | Array, Bit Manipulation, Sorting | Groups of equal set-bit counts |
| 3012 | [Minimize Length of Array Using Operations](3012-minimize-length-of-array-using-operations/solution.md) | Medium | Array, Math, Greedy, Number Theory | Math on the minimum value |
| 3015 | [Count the Number of Houses at a Certain Distance I](3015-count-the-number-of-houses-at-a-certain-distance-i/solution.md) | Medium | Breadth-First Search, Graph Theory, Prefix Sum | Shortest distance by enumerating pairs |
| 3016 | [Minimum Number of Pushes to Type Word II](3016-minimum-number-of-pushes-to-type-word-ii/solution.md) | Medium | Hash Table, String, Greedy, Sorting, Counting | Greedy: most frequent letters get the cheapest key slots |
| 3020 | [Find the Maximum Number of Elements in Subset](3020-find-the-maximum-number-of-elements-in-subset/solution.md) | Medium | Array, Hash Table, Enumeration | Count values, climb the chain of squares from each start |
| 3021 | [Alice and Bob Playing Flower Game](3021-alice-and-bob-playing-flower-game/solution.md) | Medium | Math | Parity counting |
| 3025 | [Find the Number of Ways to Place People I](3025-find-the-number-of-ways-to-place-people-i/solution.md) | Medium | Array, Math, Geometry, Sorting, Enumeration | Sort by x then y descending, scan right keeping the highest y below |
| 3026 | [Maximum Good Subarray Sum](3026-maximum-good-subarray-sum/solution.md) | Medium | Array, Hash Table, Prefix Sum | Prefix sums with a hash map of the smallest prefix before each value |
| 3029 | [Minimum Time to Revert Word to Initial State I](3029-minimum-time-to-revert-word-to-initial-state-i/solution.md) | Medium | String, Rolling Hash, String Matching, Hash Function | Try each shift: is the suffix at t*k a prefix of the word? |
| 3030 | [Find the Grid of Region Average](3030-find-the-grid-of-region-average/solution.md) | Medium | Array, Matrix | Check every 3x3 window, accumulate averages per cell |
| 3034 | [Number of Subarrays That Match a Pattern I](3034-number-of-subarrays-that-match-a-pattern-i/solution.md) | Medium | Array, Rolling Hash, String Matching, Hash Function | Brute-force window check on comparison signs |
| 3035 | [Maximum Palindromes After Operations](3035-maximum-palindromes-after-operations/solution.md) | Medium | Array, Hash Table, String, Greedy, Sorting, Counting | Count letter pairs, fill shortest words first |
| 3039 | [Apply Operations to Make String Empty](3039-apply-operations-to-make-string-empty/solution.md) | Medium | Array, Hash Table, Sorting, Counting | Max frequency letters ordered by last index |
| 3040 | [Maximum Number of Operations With the Same Score II](3040-maximum-number-of-operations-with-the-same-score-ii/solution.md) | Medium | Array, Dynamic Programming, Memoization | Interval DP for each of three scores |
| 3043 | [Find the Length of the Longest Common Prefix](3043-find-the-length-of-the-longest-common-prefix/solution.md) | Medium | Array, Hash Table, String, Trie | Hash set of numeric prefixes |
| 3044 | [Most Frequent Prime](3044-most-frequent-prime/solution.md) | Medium | Array, Hash Table, Math, Matrix, Counting, Enumeration, Number Theory, Primality Test, Sieve Theory, Prime Number Sieve | Enumerate 8-direction rays, count primes |
| 3047 | [Find the Largest Area of Square Inside Two Rectangles](3047-find-the-largest-area-of-square-inside-two-rectangles/solution.md) | Medium | Array, Math, Geometry | Pairwise rectangle intersection |
| 3048 | [Earliest Second to Mark Indices I](3048-earliest-second-to-mark-indices-i/solution.md) | Medium | Array, Binary Search | Binary search on the answer with a greedy check |
| 3066 | [Minimum Operations to Exceed Threshold Value II](3066-minimum-operations-to-exceed-threshold-value-ii/solution.md) | Medium | Array, Heap (Priority Queue), Simulation | Min-heap simulation |
| 3067 | [Count Pairs of Connectable Servers in a Weighted Tree Network](3067-count-pairs-of-connectable-servers-in-a-weighted-tree-network/solution.md) | Medium | Array, Tree, Depth-First Search | DFS from every node, counting per branch |
| 3070 | [Count Submatrices with Top-Left Element and Sum Less Than k](3070-count-submatrices-with-top-left-element-and-sum-less-than-k/solution.md) | Medium | Array, Matrix, Prefix Sum | Running column sums over prefix rectangles |
| 3071 | [Minimum Operations to Write the Letter Y on a Grid](3071-minimum-operations-to-write-the-letter-y-on-a-grid/solution.md) | Medium | Array, Hash Table, Matrix, Counting | Count values on and off the Y, try every color pair |
| 3075 | [Maximize Happiness of Selected Children](3075-maximize-happiness-of-selected-children/solution.md) | Medium | Array, Greedy, Sorting | Sort descending, greedy |
| 3076 | [Shortest Uncommon Substring in an Array](3076-shortest-uncommon-substring-in-an-array/solution.md) | Medium | Array, Hash Table, String, Trie | Substring counting with hash map |
| 3080 | [Mark Elements on Array by Performing Queries](3080-mark-elements-on-array-by-performing-queries/solution.md) | Medium | Array, Hash Table, Sorting, Heap (Priority Queue), Simulation | Sorted index order with a moving pointer |
| 3081 | [Replace Question Marks in String to Minimize Its Value](3081-replace-question-marks-in-string-to-minimize-its-value/solution.md) | Medium | Hash Table, String, Greedy, Sorting, Heap (Priority Queue), Counting | Greedy least-frequent letter, then sort |
| 3084 | [Count Substrings Starting and Ending with Given Character](3084-count-substrings-starting-and-ending-with-given-character/solution.md) | Medium | Math, String, Counting | Counting pairs (combinatorics) |
| 3085 | [Minimum Deletions to Make String K-Special](3085-minimum-deletions-to-make-string-k-special/solution.md) | Medium | Hash Table, String, Greedy, Sorting, Counting | Try every kept minimum frequency |
| 3091 | [Apply Operations to Make Sum of Array Greater Than or Equal to k](3091-apply-operations-to-make-sum-of-array-greater-than-or-equal-to-k/solution.md) | Medium | Math, Greedy, Enumeration | Enumerate the final element value |
| 3092 | [Most Frequent IDs](3092-most-frequent-ids/solution.md) | Medium | Array, Hash Table, Heap (Priority Queue), Ordered Set | Max-heap with lazy deletion |
| 3096 | [Minimum Levels to Gain More Points](3096-minimum-levels-to-gain-more-points/solution.md) | Medium | Array, Prefix Sum | Prefix sum against the total |
| 3097 | [Shortest Subarray With OR at Least K II](3097-shortest-subarray-with-or-at-least-k-ii/solution.md) | Medium | Array, Bit Manipulation, Sliding Window | Sliding window with per-bit counts |
| 3100 | [Water Bottles II](3100-water-bottles-ii/solution.md) | Medium | Math, Simulation | Simulation |
| 3101 | [Count Alternating Subarrays](3101-count-alternating-subarrays/solution.md) | Medium | Array, Math | Count subarrays by their right end |
| 3106 | [Lexicographically Smallest String After Operations With Constraint](3106-lexicographically-smallest-string-after-operations-with-constraint/solution.md) | Medium | String, Greedy | Greedy left to right with cyclic distance |
| 3107 | [Minimum Operations to Make Median of Array Equal to K](3107-minimum-operations-to-make-median-of-array-equal-to-k/solution.md) | Medium | Array, Greedy, Sorting | Sort, then fix the median and the values that cross k |
| 3111 | [Minimum Rectangles to Cover Points](3111-minimum-rectangles-to-cover-points/solution.md) | Medium | Array, Greedy, Sorting | Sort x-coordinates, greedy interval covering |
| 3112 | [Minimum Time to Visit Disappearing Nodes](3112-minimum-time-to-visit-disappearing-nodes/solution.md) | Medium | Array, Graph Theory, Heap (Priority Queue), Shortest Path | Dijkstra that skips arrivals at or after a node's deadline |
| 3115 | [Maximum Prime Difference](3115-maximum-prime-difference/solution.md) | Medium | Array, Math, Number Theory, Primality Test | First and last prime index by trial division |
| 3121 | [Count the Number of Special Characters II](3121-count-the-number-of-special-characters-ii/solution.md) | Medium | Hash Table, String | Last lowercase vs first uppercase index |
| 3122 | [Minimum Number of Operations to Satisfy Conditions](3122-minimum-number-of-operations-to-satisfy-conditions/solution.md) | Medium | Array, Dynamic Programming, Matrix | Column DP over the 10 digit values |
| 3128 | [Right Triangles](3128-right-triangles/solution.md) | Medium | Array, Hash Table, Math, Combinatorics, Counting | Row and column counts of ones |
| 3129 | [Find All Possible Stable Binary Arrays I](3129-find-all-possible-stable-binary-arrays-i/solution.md) | Medium | Dynamic Programming, Prefix Sum | DP on counts with a run-length subtraction |
| 3132 | [Find the Integer Added to Array II](3132-find-the-integer-added-to-array-ii/solution.md) | Medium | Array, Two Pointers, Sorting, Enumeration | Sorting plus subsequence check for three candidates |
| 3133 | [Minimum Array End](3133-minimum-array-end/solution.md) | Medium | Bit Manipulation | Fill the free bits of x with the bits of n - 1 |
| 3137 | [Minimum Number of Operations to Make Word K-Periodic](3137-minimum-number-of-operations-to-make-word-k-periodic/solution.md) | Medium | Hash Table, String, Counting | Count the k-length blocks, keep the most common one |
| 3138 | [Minimum Length of Anagram Concatenation](3138-minimum-length-of-anagram-concatenation/solution.md) | Medium | Hash Table, String, Counting | Try divisors of n, compare letter counts of each block |
| 3143 | [Maximum Points Inside the Square](3143-maximum-points-inside-the-square/solution.md) | Medium | Array, Hash Table, String, Binary Search, Sorting | Track nearest and second-nearest distance per tag |
| 3144 | [Minimum Substring Partition of Equal Character Frequency](3144-minimum-substring-partition-of-equal-character-frequency/solution.md) | Medium | Hash Table, String, Dynamic Programming, Counting | Prefix DP, balance test by max count times distinct letters |
| 3147 | [Taking Maximum Energy From the Mystic Dungeon](3147-taking-maximum-energy-from-the-mystic-dungeon/solution.md) | Medium | Array, Dynamic Programming, Prefix Sum | Suffix sums with stride k |
| 3148 | [Maximum Difference Score in a Grid](3148-maximum-difference-score-in-a-grid/solution.md) | Medium | Array, Dynamic Programming, Matrix | Telescoping sum plus 2D prefix minimum |
| 3152 | [Special Array II](3152-special-array-ii/solution.md) | Medium | Array, Binary Search, Prefix Sum | Prefix count of same-parity neighbours |
| 3153 | [Sum of Digit Differences of All Pairs](3153-sum-of-digit-differences-of-all-pairs/solution.md) | Medium | Array, Hash Table, Math, Counting | Per-digit-position counting |
| 3159 | [Find Occurrences of an Element in an Array](3159-find-occurrences-of-an-element-in-an-array/solution.md) | Medium | Array, Hash Table | Precomputed occurrence index list |
| 3160 | [Find the Number of Distinct Colors Among the Balls](3160-find-the-number-of-distinct-colors-among-the-balls/solution.md) | Medium | Array, Hash Table, Simulation | Two hash maps with color counts |
| 3163 | [String Compression III](3163-string-compression-iii/solution.md) | Medium | String | Run-length scan capped at 9 |
| 3164 | [Find the Number of Good Pairs II](3164-find-the-number-of-good-pairs-ii/solution.md) | Medium | Array, Hash Table | Counting with multiples enumeration (harmonic sum) |
| 3169 | [Count Days Without Meetings](3169-count-days-without-meetings/solution.md) | Medium | Array, Sorting | Sort and merge intervals |
| 3170 | [Lexicographically Minimum String After Removing Stars](3170-lexicographically-minimum-string-after-removing-stars/solution.md) | Medium | Hash Table, String, Stack, Greedy, Heap (Priority Queue) | Greedy with one stack of positions per letter |
| 3175 | [Find The First Player to win K Games in a Row](3175-find-the-first-player-to-win-k-games-in-a-row/solution.md) | Medium | Array, Simulation | One-pass champion simulation |
| 3176 | [Find the Maximum Length of a Good Subsequence I](3176-find-the-maximum-length-of-a-good-subsequence-i/solution.md) | Medium | Array, Hash Table, Dynamic Programming | DP by last value and change count, with a running best per count |
| 3179 | [Find the N-th Value After K Seconds](3179-find-the-n-th-value-after-k-seconds/solution.md) | Medium | Array, Math, Simulation, Combinatorics, Prefix Sum | Repeated prefix sums (binomial coefficient) |
| 3180 | [Maximum Total Reward Using Operations I](3180-maximum-total-reward-using-operations-i/solution.md) | Medium | Array, Dynamic Programming, Bit Manipulation, Sorting | Sort, then bitset subset-sum restricted to totals below each value |
| 3185 | [Count Pairs That Form a Complete Day II](3185-count-pairs-that-form-a-complete-day-ii/solution.md) | Medium | Array, Hash Table, Counting | Counting remainders mod 24 |
| 3186 | [Maximum Total Damage With Spell Casting](3186-maximum-total-damage-with-spell-casting/solution.md) | Medium | Array, Hash Table, Two Pointers, Binary Search, Dynamic Programming, Sorting, Counting | Sort distinct values, DP with a lagging pointer |
| 3191 | [Minimum Operations to Make Binary Array Elements Equal to One I](3191-minimum-operations-to-make-binary-array-elements-equal-to-one-i/solution.md) | Medium | Array, Bit Manipulation, Queue, Sliding Window, Prefix Sum | Greedy left-to-right flipping |
| 3192 | [Minimum Operations to Make Binary Array Elements Equal to One II](3192-minimum-operations-to-make-binary-array-elements-equal-to-one-ii/solution.md) | Medium | Array, Dynamic Programming, Greedy | Greedy with flip parity |
| 3195 | [Find the Minimum Area to Cover All Ones I](3195-find-the-minimum-area-to-cover-all-ones-i/solution.md) | Medium | Array, Matrix | Bounding box in one scan |
| 3196 | [Maximize Total Cost of Alternating Subarrays](3196-maximize-total-cost-of-alternating-subarrays/solution.md) | Medium | Array, Dynamic Programming | Two-state DP on the sign of each element |
| 3201 | [Find the Maximum Length of Valid Subsequence I](3201-find-the-maximum-length-of-valid-subsequence-i/solution.md) | Medium | Array, Dynamic Programming | Parity case analysis with a greedy alternating pick |
| 3202 | [Find the Maximum Length of Valid Subsequence II](3202-find-the-maximum-length-of-valid-subsequence-ii/solution.md) | Medium | Array, Dynamic Programming | DP over the last two remainders |
| 3207 | [Maximum Points After Enemy Battles](3207-maximum-points-after-enemy-battles/solution.md) | Medium | Array, Greedy | Greedy: fight the weakest, absorb all others |
| 3208 | [Alternating Groups II](3208-alternating-groups-ii/solution.md) | Medium | Array, Sliding Window | Alternating run length over the doubled circle |
| 3211 | [Generate Binary Strings Without Adjacent Zeros](3211-generate-binary-strings-without-adjacent-zeros/solution.md) | Medium | String, Backtracking, Bit Manipulation | Backtracking that never places two zeros in a row |
| 3212 | [Count Submatrices With Equal Frequency of X and Y](3212-count-submatrices-with-equal-frequency-of-x-and-y/solution.md) | Medium | Array, Matrix, Prefix Sum | 2D prefix sums of X minus Y and of X |
| 3217 | [Delete Nodes From Linked List Present in Array](3217-delete-nodes-from-linked-list-present-in-array/solution.md) | Medium | Array, Hash Table, Linked List | Hash set lookup with a dummy head |
| 3218 | [Minimum Cost for Cutting Cake I](3218-minimum-cost-for-cutting-cake-i/solution.md) | Medium | Array, Two Pointers, Dynamic Programming, Greedy, Sorting | Greedy: cut the most expensive line first |
| 3223 | [Minimum Length of String After Operations](3223-minimum-length-of-string-after-operations/solution.md) | Medium | Hash Table, String, Counting | Count each letter's parity |
| 3224 | [Minimum Array Changes to Make Differences Equal](3224-minimum-array-changes-to-make-differences-equal/solution.md) | Medium | Array, Hash Table, Prefix Sum | Difference array over the target difference |
| 3227 | [Vowels Game in a String](3227-vowels-game-in-a-string/solution.md) | Medium | Math, String, Brainteaser, Game Theory | Game theory: Alice wins iff a vowel exists |
| 3228 | [Maximum Number of Operations to Move Ones to the End](3228-maximum-number-of-operations-to-move-ones-to-the-end/solution.md) | Medium | String, Greedy, Counting | Greedy counting of ones before each zero block |
| 3233 | [Find the Count of Numbers Which Are Not Special](3233-find-the-count-of-numbers-which-are-not-special/solution.md) | Medium | Array, Math, Number Theory | Sieve primes up to sqrt(r) |
| 3234 | [Count the Number of Substrings With Dominant Ones](3234-count-the-number-of-substrings-with-dominant-ones/solution.md) | Medium | String, Enumeration | Enumerate the zero count up to sqrt(n) |
| 3239 | [Minimum Number of Flips to Make Binary Grid Palindromic I](3239-minimum-number-of-flips-to-make-binary-grid-palindromic-i/solution.md) | Medium | Array, Two Pointers, Matrix | Count mismatched mirror pairs for rows and for columns, take the smaller |
| 3240 | [Minimum Number of Flips to Make Binary Grid Palindromic II](3240-minimum-number-of-flips-to-make-binary-grid-palindromic-ii/solution.md) | Medium | Array, Two Pointers, Matrix | Mirror groups of four, then fix the middle row/column pairs for the count mod 4 |
| 3243 | [Shortest Distance After Road Addition Queries I](3243-shortest-distance-after-road-addition-queries-i/solution.md) | Medium | Array, Breadth-First Search, Graph Theory | BFS after every added road |
| 3249 | [Count the Number of Good Nodes](3249-count-the-number-of-good-nodes/solution.md) | Medium | Tree, Depth-First Search | Post-order subtree sizes, compare children's sizes |
| 3254 | [Find the Power of K-Size Subarrays I](3254-find-the-power-of-k-size-subarrays-i/solution.md) | Medium | Array, Sliding Window | Track the length of the current run of +1 steps |
| 3255 | [Find the Power of K-Size Subarrays II](3255-find-the-power-of-k-size-subarrays-ii/solution.md) | Medium | Array, Sliding Window | Track the length of the current run of +1 steps |
| 3259 | [Maximum Energy Boost From Two Drinks](3259-maximum-energy-boost-from-two-drinks/solution.md) | Medium | Array, Dynamic Programming | Two-state DP; a switch skips one hour |
| 3265 | [Count Almost Equal Pairs I](3265-count-almost-equal-pairs-i/solution.md) | Medium | Array, Hash Table, Sorting, Counting, Enumeration | Sort, then look up every one-swap variant in a counter |
| 3271 | [Hash Divided String](3271-hash-divided-string/solution.md) | Medium | String, Simulation | Chunked simulation |
| 3275 | [K-th Nearest Obstacle Queries](3275-k-th-nearest-obstacle-queries/solution.md) | Medium | Array, Heap (Priority Queue) | Max-heap of the k smallest distances |
| 3281 | [Maximize Score of Numbers in Ranges](3281-maximize-score-of-numbers-in-ranges/solution.md) | Medium | Array, Binary Search, Greedy, Sorting | Binary search on the answer with a greedy check |
| 3282 | [Reach End of Array With Max Score](3282-reach-end-of-array-with-max-score/solution.md) | Medium | Array, Greedy | Greedy: prefix maximum per step |
| 3286 | [Find a Safe Walk Through a Grid](3286-find-a-safe-walk-through-a-grid/solution.md) | Medium | Array, Breadth-First Search, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path | 0-1 BFS |
| 3290 | [Maximum Multiplication Score](3290-maximum-multiplication-score/solution.md) | Medium | Array, Dynamic Programming | Four-state DP over the picked count |
| 3291 | [Minimum Number of Valid Strings to Form Target I](3291-minimum-number-of-valid-strings-to-form-target-i/solution.md) | Medium | Array, String, Binary Search, Dynamic Programming, Greedy, Trie, Segment Tree, Rolling Hash, String Matching, Hash Function | Z-function per word plus greedy jumps |
| 3295 | [Report Spam Message](3295-report-spam-message/solution.md) | Medium | Array, Hash Table, String | Hash set lookup with a counter |
| 3296 | [Minimum Number of Seconds to Make Mountain Height Zero](3296-minimum-number-of-seconds-to-make-mountain-height-zero/solution.md) | Medium | Array, Math, Binary Search, Greedy, Heap (Priority Queue) | Binary search on the answer |
| 3297 | [Count Substrings That Can Be Rearranged to Contain a String I](3297-count-substrings-that-can-be-rearranged-to-contain-a-string-i/solution.md) | Medium | Hash Table, String, Sliding Window | Sliding window with a missing-letter counter |
| 3301 | [Maximize the Total Height of Unique Towers](3301-maximize-the-total-height-of-unique-towers/solution.md) | Medium | Array, Greedy, Sorting | Sort descending and cap each height |
| 3302 | [Find the Lexicographically Smallest Valid Sequence](3302-find-the-lexicographically-smallest-valid-sequence/solution.md) | Medium | Two Pointers, String, Dynamic Programming, Greedy | Suffix match table plus greedy with one mismatch |
| 3305 | [Count of Substrings Containing Every Vowel and K Consonants I](3305-count-of-substrings-containing-every-vowel-and-k-consonants-i/solution.md) | Medium | Hash Table, String, Sliding Window | Sliding window: at least k minus at least k + 1 |
| 3306 | [Count of Substrings Containing Every Vowel and K Consonants II](3306-count-of-substrings-containing-every-vowel-and-k-consonants-ii/solution.md) | Medium | Hash Table, String, Sliding Window | Sliding window: at least k minus at least k + 1 |
| 3309 | [Maximum Possible Number by Binary Concatenation](3309-maximum-possible-number-by-binary-concatenation/solution.md) | Medium | Array, Bit Manipulation, Enumeration | Try all orders of the three binary strings |
| 3310 | [Remove Methods From Project](3310-remove-methods-from-project/solution.md) | Medium | Depth-First Search, Breadth-First Search, Graph Theory | DFS for the reachable set, then check incoming edges |
| 3315 | [Construct the Minimum Bitwise Array II](3315-construct-the-minimum-bitwise-array-ii/solution.md) | Medium | Array, Bit Manipulation | Clear the top bit of the trailing ones |
| 3316 | [Find Maximum Removals From Source String](3316-find-maximum-removals-from-source-string/solution.md) | Medium | Array, Hash Table, Two Pointers, String, Dynamic Programming | Subsequence DP over source with removal counts |
| 3319 | [K-th Largest Perfect Subtree Size in Binary Tree](3319-k-th-largest-perfect-subtree-size-in-binary-tree/solution.md) | Medium | Tree, Depth-First Search, Sorting, Binary Tree | Post-order DFS returning perfect height |
| 3324 | [Find the Sequence of Strings Appeared on the Screen](3324-find-the-sequence-of-strings-appeared-on-the-screen/solution.md) | Medium | String, Simulation | Direct simulation |
| 3325 | [Count Substrings With K-Frequency Characters I](3325-count-substrings-with-k-frequency-characters-i/solution.md) | Medium | Hash Table, String, Sliding Window | Sliding window |
| 3326 | [Minimum Division Operations to Make Array Non Decreasing](3326-minimum-division-operations-to-make-array-non-decreasing/solution.md) | Medium | Array, Math, Greedy, Number Theory | Greedy right to left with a smallest-prime-factor sieve |
| 3331 | [Find Subtree Sizes After Changes](3331-find-subtree-sizes-after-changes/solution.md) | Medium | Array, Hash Table, String, Tree, Depth-First Search | DFS with a per-letter ancestor stack |
| 3332 | [Maximum Points Tourist Can Earn](3332-maximum-points-tourist-can-earn/solution.md) | Medium | Array, Dynamic Programming, Matrix | DP over days and current city |
| 3334 | [Find the Maximum Factor Score of Array](3334-find-the-maximum-factor-score-of-array/solution.md) | Medium | Array, Math, Number Theory, Least Common Multiple | Prefix and suffix GCD/LCM |
| 3335 | [Total Characters in String After Transformations I](3335-total-characters-in-string-after-transformations-i/solution.md) | Medium | Hash Table, Math, String, Dynamic Programming, Counting | Count DP over 26 letters |
| 3341 | [Find Minimum Time to Reach Last Room I](3341-find-minimum-time-to-reach-last-room-i/solution.md) | Medium | Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path | Dijkstra on a grid with waiting |
| 3342 | [Find Minimum Time to Reach Last Room II](3342-find-minimum-time-to-reach-last-room-ii/solution.md) | Medium | Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path | Dijkstra with parity-based step cost |
| 3346 | [Maximum Frequency of an Element After Performing Operations I](3346-maximum-frequency-of-an-element-after-performing-operations-i/solution.md) | Medium | Array, Binary Search, Sliding Window, Sorting, Prefix Sum | Sorting, binary search and sliding window |
| 3350 | [Adjacent Increasing Subarrays Detection II](3350-adjacent-increasing-subarrays-detection-ii/solution.md) | Medium | Array, Binary Search | Increasing run lengths |
| 3355 | [Zero Array Transformation I](3355-zero-array-transformation-i/solution.md) | Medium | Array, Prefix Sum | Difference array of query coverage |
| 3356 | [Zero Array Transformation II](3356-zero-array-transformation-ii/solution.md) | Medium | Array, Two Pointers, Binary Search, Prefix Sum | Sweep with a difference array, adding queries only when needed |
| 3361 | [Shift Distance Between Two Strings](3361-shift-distance-between-two-strings/solution.md) | Medium | Array, String, Prefix Sum | Circular prefix sums of shift costs |
| 3362 | [Zero Array Transformation III](3362-zero-array-transformation-iii/solution.md) | Medium | Array, Two Pointers, Greedy, Sorting, Heap (Priority Queue), Prefix Sum | Sweep with a max-heap of right ends, greedily keeping the farthest-reaching queries |
| 3365 | [Rearrange K Substrings to Form Target String](3365-rearrange-k-substrings-to-form-target-string/solution.md) | Medium | Hash Table, String, Sorting | Compare the multisets of fixed-length chunks |
| 3366 | [Minimum Array Sum](3366-minimum-array-sum/solution.md) | Medium | Array, Dynamic Programming | DP over items with counts of each operation used |
| 3371 | [Identify the Largest Outlier in an Array](3371-identify-the-largest-outlier-in-an-array/solution.md) | Medium | Array, Hash Table, Counting, Enumeration | Total sum with a value-count map |
| 3372 | [Maximize the Number of Target Nodes After Connecting Trees I](3372-maximize-the-number-of-target-nodes-after-connecting-trees-i/solution.md) | Medium | Tree, Depth-First Search, Breadth-First Search | BFS from every node, best helper node in the second tree |
| 3376 | [Minimum Time to Break Locks I](3376-minimum-time-to-break-locks-i/solution.md) | Medium | Array, Dynamic Programming, Backtracking, Bit Manipulation, Breadth-First Search, Bitmask | Bitmask DP over broken locks |
| 3377 | [Digit Operations to Make Two Integers Equal](3377-digit-operations-to-make-two-integers-equal/solution.md) | Medium | Math, Graph Theory, Heap (Priority Queue), Number Theory, Shortest Path | Dijkstra over non-prime numbers with node-weighted costs |
| 3380 | [Maximum Area Rectangle With Point Constraints I](3380-maximum-area-rectangle-with-point-constraints-i/solution.md) | Medium | Array, Math, Binary Indexed Tree, Segment Tree, Geometry, Sorting, Enumeration | Enumerate diagonal pairs and check the box |
| 3381 | [Maximum Subarray Sum With Length Divisible by K](3381-maximum-subarray-sum-with-length-divisible-by-k/solution.md) | Medium | Array, Hash Table, Prefix Sum | Prefix sums with minimum per index remainder |
| 3387 | [Maximize Amount After Two Days of Conversions](3387-maximize-amount-after-two-days-of-conversions/solution.md) | Medium | Array, String, Depth-First Search, Breadth-First Search, Graph Theory | DFS conversion rates per day, combine through a shared currency |
| 3388 | [Count Beautiful Splits in an Array](3388-count-beautiful-splits-in-an-array/solution.md) | Medium | Array, Dynamic Programming | Z-function plus rolling LCP rows |
| 3393 | [Count Paths With the Given XOR Value](3393-count-paths-with-the-given-xor-value/solution.md) | Medium | Array, Dynamic Programming, Bit Manipulation, Matrix | Grid DP over (cell, XOR value) |
| 3394 | [Check if Grid can be Cut into Sections](3394-check-if-grid-can-be-cut-into-sections/solution.md) | Medium | Array, Sorting | Sort intervals per axis and count gaps |
| 3397 | [Maximum Number of Distinct Elements After Operations](3397-maximum-number-of-distinct-elements-after-operations/solution.md) | Medium | Array, Greedy, Sorting | Sort and greedily take the smallest free value |
| 3403 | [Find the Lexicographically Largest String From the Box I](3403-find-the-lexicographically-largest-string-from-the-box-i/solution.md) | Medium | Two Pointers, String, Enumeration | Longest allowed piece from every start, keep the maximum |
| 3404 | [Count Special Subsequences](3404-count-special-subsequences/solution.md) | Medium | Array, Hash Table, Math, Enumeration | Count reduced ratios of the left pair, look them up from the right pair |
| 3408 | [Design Task Manager](3408-design-task-manager/solution.md) | Medium | Hash Table, Design, Heap (Priority Queue), Ordered Set | Max-heap with lazy deletion checked against a hash map |
| 3409 | [Longest Subsequence With Decreasing Adjacent Difference](3409-longest-subsequence-with-decreasing-adjacent-difference/solution.md) | Medium | Array, Dynamic Programming | DP over (last value, last difference) with suffix maxima |
| 3412 | [Find Mirror Score of a String](3412-find-mirror-score-of-a-string/solution.md) | Medium | Hash Table, String, Stack, Simulation | One stack of unmarked indexes per letter |
| 3413 | [Maximum Coins From K Consecutive Bags](3413-maximum-coins-from-k-consecutive-bags/solution.md) | Medium | Array, Binary Search, Greedy, Sliding Window, Sorting, Prefix Sum | Sliding window anchored at segment ends, run on the line and its mirror |
| 3418 | [Maximum Amount of Money Robot Can Earn](3418-maximum-amount-of-money-robot-can-earn/solution.md) | Medium | Array, Dynamic Programming, Matrix | Grid DP with an extra dimension for neutralisations used |
| 3419 | [Minimize the Maximum Edge Weight of Graph](3419-minimize-the-maximum-edge-weight-of-graph/solution.md) | Medium | Binary Search, Depth-First Search, Breadth-First Search, Graph Theory, Shortest Path | Binary search on the answer + BFS on reversed edges |
| 3424 | [Minimum Cost to Make Arrays Identical](3424-minimum-cost-to-make-arrays-identical/solution.md) | Medium | Array, Greedy, Sorting | Compare direct cost with sorted matching plus k |
| 3428 | [Maximum and Minimum Sums of at Most Size K Subsequences](3428-maximum-and-minimum-sums-of-at-most-size-k-subsequences/solution.md) | Medium | Array, Math, Dynamic Programming, Sorting, Combinatorics | Sort and count each element's contribution with binomials |
| 3429 | [Paint House IV](3429-paint-house-iv/solution.md) | Medium | Array, Dynamic Programming | DP over mirrored pairs from the ends inward |
| 3433 | [Count Mentions Per User](3433-count-mentions-per-user/solution.md) | Medium | Array, Math, Sorting, Simulation | Sort events, then simulate with online-again times |
| 3434 | [Maximum Frequency After Subarray Operation](3434-maximum-frequency-after-subarray-operation/solution.md) | Medium | Array, Hash Table, Dynamic Programming, Greedy, Enumeration, Prefix Sum | Kadane's algorithm per candidate value |
| 3439 | [Reschedule Meetings for Maximum Free Time I](3439-reschedule-meetings-for-maximum-free-time-i/solution.md) | Medium | Array, Greedy, Sliding Window | Sliding window over gaps |
| 3440 | [Reschedule Meetings for Maximum Free Time II](3440-reschedule-meetings-for-maximum-free-time-ii/solution.md) | Medium | Array, Greedy, Enumeration | Prefix and suffix maximum of gaps |
| 3443 | [Maximum Manhattan Distance After K Changes](3443-maximum-manhattan-distance-after-k-changes/solution.md) | Medium | Hash Table, Math, String, Counting | Prefix counts with a greedy bound |
| 3446 | [Sort Matrix by Diagonals](3446-sort-matrix-by-diagonals/solution.md) | Medium | Array, Sorting, Matrix | Sort each diagonal |
| 3447 | [Assign Elements to Groups with Constraints](3447-assign-elements-to-groups-with-constraints/solution.md) | Medium | Array, Hash Table | Sieve over multiples |
| 3453 | [Separate Squares I](3453-separate-squares-i/solution.md) | Medium | Array, Binary Search | Sweep line over y with exact area |
| 3457 | [Eat Pizzas!](3457-eat-pizzas/solution.md) | Medium | Array, Greedy, Sorting | Sort, then greedily take the heaviest for odd days |
| 3458 | [Select K Disjoint Special Substrings](3458-select-k-disjoint-special-substrings/solution.md) | Medium | Hash Table, String, Dynamic Programming, Greedy, Sorting | Closed intervals per character, then greedy interval scheduling |
| 3462 | [Maximum Sum With at Most K Elements](3462-maximum-sum-with-at-most-k-elements/solution.md) | Medium | Array, Greedy, Sorting, Heap (Priority Queue), Matrix | Take each row's best, then the global top k |
| 3468 | [Find the Number of Copy Arrays](3468-find-the-number-of-copy-arrays/solution.md) | Medium | Array, Math | Intersect the ranges allowed for the first element |
| 3469 | [Find Minimum Cost to Remove Array Elements](3469-find-minimum-cost-to-remove-array-elements/solution.md) | Medium | Array, Dynamic Programming | DP over (carried element, position) |
| 3472 | [Longest Palindromic Subsequence After at Most K Operations](3472-longest-palindromic-subsequence-after-at-most-k-operations/solution.md) | Medium | String, Dynamic Programming | Interval DP with an operation budget |
| 3473 | [Sum of K Subarrays With Length at Least M](3473-sum-of-k-subarrays-with-length-at-least-m/solution.md) | Medium | Array, Dynamic Programming, Prefix Sum | Layered DP with running prefix-sum maximum |
| 3478 | [Choose K Elements With Maximum Sum](3478-choose-k-elements-with-maximum-sum/solution.md) | Medium | Array, Sorting, Heap (Priority Queue) | Sort by key and keep top k in a min-heap |
| 3479 | [Fruits Into Baskets III](3479-fruits-into-baskets-iii/solution.md) | Medium | Array, Binary Search, Segment Tree, Ordered Set | Max segment tree descent for leftmost fit |
| 3484 | [Design Spreadsheet](3484-design-spreadsheet/solution.md) | Medium | Array, Hash Table, String, Design, Matrix | Hash map of set cells and formula parsing |
| 3488 | [Closest Equal Element Queries](3488-closest-equal-element-queries/solution.md) | Medium | Array, Hash Table, Binary Search | Group indices by value, circular neighbours |
| 3489 | [Zero Array Transformation IV](3489-zero-array-transformation-iv/solution.md) | Medium | Array, Dynamic Programming | Per-index subset-sum DP over the queries |
| 3493 | [Properties Graph](3493-properties-graph/solution.md) | Medium | Array, Hash Table, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Distinct-value sets + union-find |
| 3494 | [Find the Minimum Amount of Time to Brew Potions](3494-find-the-minimum-amount-of-time-to-brew-potions/solution.md) | Medium | Array, Simulation, Prefix Sum | Greedy earliest start with prefix sums |
| 3499 | [Maximize Active Section with Trade I](3499-maximize-active-section-with-trade-i/solution.md) | Medium | String, Enumeration | Run-length encoding, best adjacent pair of zero runs |
| 3503 | [Longest Palindrome After Substring Concatenation I](3503-longest-palindrome-after-substring-concatenation-i/solution.md) | Medium | Two Pointers, String, Dynamic Programming, Enumeration | Mirror-match DP + longest palindrome at each boundary |
| 3508 | [Implement Router](3508-implement-router/solution.md) | Medium | Array, Hash Table, Binary Search, Design, Queue, Ordered Set | Queue + per-destination timestamp lists with binary search |
| 3513 | [Number of Unique XOR Triplets I](3513-number-of-unique-xor-triplets-i/solution.md) | Medium | Array, Math, Bit Manipulation | Power-of-two closure |
| 3514 | [Number of Unique XOR Triplets II](3514-number-of-unique-xor-triplets-ii/solution.md) | Medium | Array, Math, Bit Manipulation, Enumeration | Pair XOR set, then XOR with each value |
| 3517 | [Smallest Palindromic Rearrangement I](3517-smallest-palindromic-rearrangement-i/solution.md) | Medium | String, Sorting, Counting Sort | Counting sort of the first half |
| 3522 | [Calculate Score After Performing Instructions](3522-calculate-score-after-performing-instructions/solution.md) | Medium | Array, Hash Table, String, Simulation | Simulation with a visited array |
| 3523 | [Make Array Non-decreasing](3523-make-array-non-decreasing/solution.md) | Medium | Array, Stack, Greedy, Monotonic Stack | Greedy: count prefix-maximum elements |
| 3524 | [Find X Value of Array I](3524-find-x-value-of-array-i/solution.md) | Medium | Array, Math, Dynamic Programming | DP over subarrays ending at each index, by remainder |
| 3527 | [Find the Most Common Response](3527-find-the-most-common-response/solution.md) | Medium | Array, Hash Table, String, Counting | Per-day deduplication with a set, then counting |
| 3528 | [Unit Conversion I](3528-unit-conversion-i/solution.md) | Medium | Depth-First Search, Breadth-First Search, Graph Theory | BFS from unit 0 multiplying factors along tree edges |
| 3529 | [Count Cells in Overlapping Horizontal and Vertical Substrings](3529-count-cells-in-overlapping-horizontal-and-vertical-substrings/solution.md) | Medium | Array, String, Rolling Hash, String Matching, Matrix, Hash Function | KMP on row-major and column-major strings, difference array coverage |
| 3531 | [Count Covered Buildings](3531-count-covered-buildings/solution.md) | Medium | Array, Hash Table, Sorting | Min and max per row and per column |
| 3532 | [Path Existence Queries in a Graph I](3532-path-existence-queries-in-a-graph-i/solution.md) | Medium | Array, Hash Table, Binary Search, Union-Find, Graph Theory | Component labels from gaps in a sorted array |
| 3537 | [Fill a Special Grid](3537-fill-a-special-grid/solution.md) | Medium | Array, Divide and Conquer, Matrix | Recursive quadrant filling (divide and conquer) |
| 3542 | [Minimum Operations to Convert All Elements to Zero](3542-minimum-operations-to-convert-all-elements-to-zero/solution.md) | Medium | Array, Hash Table, Stack, Greedy, Monotonic Stack | Monotonic stack |
| 3543 | [Maximum Weighted K-Edge Path](3543-maximum-weighted-k-edge-path/solution.md) | Medium | Hash Table, Dynamic Programming, Graph Theory | Layered DP with reachable-sum bitsets |
| 3546 | [Equal Sum Grid Partition I](3546-equal-sum-grid-partition-i/solution.md) | Medium | Array, Matrix, Enumeration, Prefix Sum | Prefix sums over rows and columns |
| 3551 | [Minimum Swaps to Sort by Digit Sum](3551-minimum-swaps-to-sort-by-digit-sum/solution.md) | Medium | Array, Hash Table, Sorting | Cycle decomposition of the sorting permutation |
| 3552 | [Grid Teleportation Traversal](3552-grid-teleportation-traversal/solution.md) | Medium | Array, Hash Table, Breadth-First Search, Matrix | 0-1 BFS with one-time portals |
| 3556 | [Sum of Largest Prime Substrings](3556-sum-of-largest-prime-substrings/solution.md) | Medium | Hash Table, Math, String, Sorting, Number Theory | Enumerate substrings, trial-division primality |
| 3557 | [Find Maximum Number of Non Intersecting Substrings](3557-find-maximum-number-of-non-intersecting-substrings/solution.md) | Medium | Hash Table, String, Dynamic Programming, Greedy | Greedy earliest end with first-occurrence map |
| 3558 | [Number of Ways to Assign Edge Weights I](3558-number-of-ways-to-assign-edge-weights-i/solution.md) | Medium | Math, Tree, Depth-First Search | BFS depth, answer 2^(depth-1) |
| 3561 | [Resulting String After Adjacent Removals](3561-resulting-string-after-adjacent-removals/solution.md) | Medium | String, Stack, Simulation | Stack cancellation |
| 3566 | [Partition Array into Two Equal Product Subsets](3566-partition-array-into-two-equal-product-subsets/solution.md) | Medium | Array, Bit Manipulation, Recursion, Enumeration | Bitmask enumeration with early product cut-off |
| 3567 | [Minimum Absolute Difference in Sliding Submatrix](3567-minimum-absolute-difference-in-sliding-submatrix/solution.md) | Medium | Array, Sorting, Matrix | Brute force each window, sort and compare neighbours |
| 3568 | [Minimum Moves to Clean the Classroom](3568-minimum-moves-to-clean-the-classroom/solution.md) | Medium | Array, Hash Table, Bit Manipulation, Breadth-First Search, Matrix | BFS over (cell, litter mask) keeping the best energy |
| 3572 | [Maximize Y‑Sum by Picking a Triplet of Distinct X‑Values](3572-maximize-ysum-by-picking-a-triplet-of-distinct-xvalues/solution.md) | Medium | Array, Hash Table, Greedy, Sorting, Heap (Priority Queue) | Best y per x value, take the top three |
| 3573 | [Best Time to Buy and Sell Stock V](3573-best-time-to-buy-and-sell-stock-v/solution.md) | Medium | Array, Dynamic Programming | State DP: free / long / short per transaction count |
| 3576 | [Transform Array to All Equal Elements](3576-transform-array-to-all-equal-elements/solution.md) | Medium | Array, Greedy | Greedy left-to-right pair flips for each target |
| 3577 | [Count the Number of Computer Unlocking Permutations](3577-count-the-number-of-computer-unlocking-permutations/solution.md) | Medium | Array, Math, Brainteaser, Combinatorics | Brainteaser: every computer must beat computer 0, answer (n-1)! |
| 3578 | [Count Partitions With Max-Min Difference at Most K](3578-count-partitions-with-max-min-difference-at-most-k/solution.md) | Medium | Array, Dynamic Programming, Queue, Sliding Window, Prefix Sum, Monotonic Queue | Prefix-sum DP with monotonic deques |
| 3583 | [Count Special Triplets](3583-count-special-triplets/solution.md) | Medium | Array, Hash Table, Counting | Left and right frequency counters around the middle |
| 3584 | [Maximum Product of First and Last Elements of a Subsequence](3584-maximum-product-of-first-and-last-elements-of-a-subsequence/solution.md) | Medium | Array, Two Pointers | Prefix min and max at distance m - 1 |
| 3587 | [Minimum Adjacent Swaps to Alternate Parity](3587-minimum-adjacent-swaps-to-alternate-parity/solution.md) | Medium | Array, Greedy | Greedy matching of evens to target slots |
| 3588 | [Find Maximum Area of a Triangle](3588-find-maximum-area-of-a-triangle/solution.md) | Medium | Array, Hash Table, Math, Greedy, Geometry, Enumeration | Extremes per row and column, farthest opposite point |
| 3589 | [Count Prime-Gap Balanced Subarrays](3589-count-prime-gap-balanced-subarrays/solution.md) | Medium | Array, Math, Queue, Sliding Window, Number Theory, Monotonic Queue | Sieve plus sliding window with monotonic deques |
| 3592 | [Inverse Coin Change](3592-inverse-coin-change/solution.md) | Medium | Array, Dynamic Programming | Greedy reconstruction with unbounded-knapsack counting |
| 3593 | [Minimum Increments to Equalize Leaf Paths](3593-minimum-increments-to-equalize-leaf-paths/solution.md) | Medium | Array, Dynamic Programming, Tree, Depth-First Search | Post-order tree DP on the heaviest root-to-leaf sum |
| 3597 | [Partition String](3597-partition-string/solution.md) | Medium | Hash Table, String, Trie, Simulation | Trie walk, cut when a new node is created |
| 3598 | [Longest Common Prefix Between Adjacent Strings After Removals](3598-longest-common-prefix-between-adjacent-strings-after-removals/solution.md) | Medium | Array, String | Prefix and suffix maxima of adjacent LCPs |
| 3599 | [Partition Array to Minimize XOR](3599-partition-array-to-minimize-xor/solution.md) | Medium | Array, Dynamic Programming, Bit Manipulation, Prefix Sum | Partition DP with prefix XOR |
| 3603 | [Minimum Cost Path with Alternating Directions II](3603-minimum-cost-path-with-alternating-directions-ii/solution.md) | Medium | Array, Dynamic Programming, Matrix | Grid DP (right/down) with per-cell wait cost |
| 3604 | [Minimum Time to Reach Destination in Directed Graph](3604-minimum-time-to-reach-destination-in-directed-graph/solution.md) | Medium | Graph Theory, Heap (Priority Queue), Shortest Path | Dijkstra on earliest arrival time with edge time windows |
| 3607 | [Power Grid Maintenance](3607-power-grid-maintenance/solution.md) | Medium | Array, Hash Table, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Heap (Priority Queue), Ordered Set | Union-Find + per-component sorted list with a lazy forward pointer |
| 3608 | [Minimum Time for K Connected Components](3608-minimum-time-for-k-connected-components/solution.md) | Medium | Binary Search, Union-Find, Graph Theory, Sorting | Reverse time: add edges by decreasing time with Union-Find |
| 3612 | [Process String with Special Operations I](3612-process-string-with-special-operations-i/solution.md) | Medium | String, Simulation | Direct simulation |
| 3613 | [Minimize Maximum Component Cost](3613-minimize-maximum-component-cost/solution.md) | Medium | Binary Search, Union-Find, Graph Theory, Sorting | Kruskal stopped at k components |
| 3618 | [Split Array by Prime Indices](3618-split-array-by-prime-indices/solution.md) | Medium | Array, Math, Number Theory | Sieve of Eratosthenes on indexes + signed sum |
| 3619 | [Count Islands With Total Value Divisible by K](3619-count-islands-with-total-value-divisible-by-k/solution.md) | Medium | Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix | Flood fill (DFS) with sum modulo k |
| 3623 | [Count Number of Trapezoids I](3623-count-number-of-trapezoids-i/solution.md) | Medium | Array, Hash Table, Math, Geometry | Group by row + running prefix of pair counts |
| 3627 | [Maximum Median Sum of Subsequences of Size 3](3627-maximum-median-sum-of-subsequences-of-size-3/solution.md) | Medium | Array, Math, Greedy, Sorting, Game Theory | Sort + greedy pick of every second largest |
| 3628 | [Maximum Number of Subsequences After One Inserting](3628-maximum-number-of-subsequences-after-one-inserting/solution.md) | Medium | String, Dynamic Programming, Greedy, Prefix Sum | Prefix/suffix counts for each insertion choice |
| 3629 | [Minimum Jumps to Reach End via Prime Teleportation](3629-minimum-jumps-to-reach-end-via-prime-teleportation/solution.md) | Medium | Array, Hash Table, Math, Breadth-First Search, Number Theory | BFS with prime-to-indices teleport lists used once |
| 3634 | [Minimum Removals to Balance Array](3634-minimum-removals-to-balance-array/solution.md) | Medium | Array, Binary Search, Sliding Window, Sorting | Sort + sliding window |
| 3635 | [Earliest Finish Time for Land and Water Rides II](3635-earliest-finish-time-for-land-and-water-rides-ii/solution.md) | Medium | Array, Two Pointers, Binary Search, Greedy, Sorting | Greedy: earliest finish of the first kind, then scan the second |
| 3638 | [Maximum Balanced Shipments](3638-maximum-balanced-shipments/solution.md) | Medium | Array, Dynamic Programming, Stack, Greedy, Monotonic Stack | Greedy: close at first drop |
| 3639 | [Minimum Time to Activate String](3639-minimum-time-to-activate-string/solution.md) | Medium | Array, Binary Search | Binary search on time |
| 3644 | [Maximum K to Sort a Permutation](3644-maximum-k-to-sort-a-permutation/solution.md) | Medium | Array, Bit Manipulation | AND of misplaced values |
| 3645 | [Maximum Total from Optimal Activation Order](3645-maximum-total-from-optimal-activation-order/solution.md) | Medium | Array, Two Pointers, Greedy, Sorting, Heap (Priority Queue) | Group by limit, take top values |
| 3648 | [Minimum Sensors to Cover Grid](3648-minimum-sensors-to-cover-grid/solution.md) | Medium | Math | Ceiling division |
| 3649 | [Number of Perfect Pairs](3649-number-of-perfect-pairs/solution.md) | Medium | Array, Math, Two Pointers, Sorting | Sort absolute values + two pointers |
| 3650 | [Minimum Cost Path with Edge Reversals](3650-minimum-cost-path-with-edge-reversals/solution.md) | Medium | Graph Theory, Heap (Priority Queue), Shortest Path | Dijkstra with doubled reverse edges |
| 3652 | [Best Time to Buy and Sell Stock using Strategy](3652-best-time-to-buy-and-sell-stock-using-strategy/solution.md) | Medium | Array, Sliding Window, Prefix Sum | Prefix sums over every fixed-size window |
| 3653 | [XOR After Range Multiplication Queries I](3653-xor-after-range-multiplication-queries-i/solution.md) | Medium | Array, Divide and Conquer, Simulation, Prefix Sum | Direct simulation |
| 3654 | [Minimum Sum After Divisible Sum Deletions](3654-minimum-sum-after-divisible-sum-deletions/solution.md) | Medium | Array, Hash Table, Dynamic Programming, Prefix Sum | Prefix-sum remainders with DP |
| 3659 | [Partition Array Into K-Distinct Groups](3659-partition-array-into-k-distinct-groups/solution.md) | Medium | Array, Hash Table, Counting | Counting frequencies |
| 3660 | [Jump Game IX](3660-jump-game-ix/solution.md) | Medium | Array, Dynamic Programming | Prefix max and suffix min |
| 3664 | [Two-Letter Card Game](3664-two-letter-card-game/solution.md) | Medium | Array, Hash Table, String, Counting, Enumeration | Matching in a complete multipartite graph, enumerating the wildcard split |
| 3665 | [Twisted Mirror Path Count](3665-twisted-mirror-path-count/solution.md) | Medium | Array, Dynamic Programming, Matrix | Grid DP with direction states |
| 3669 | [Balanced K-Factor Decomposition](3669-balanced-k-factor-decomposition/solution.md) | Medium | Math, Backtracking, Number Theory | Backtracking over divisors |
| 3670 | [Maximum Product of Two Integers With No Common Bits](3670-maximum-product-of-two-integers-with-no-common-bits/solution.md) | Medium | Array, Dynamic Programming, Bit Manipulation | Sum over subsets DP (best submask value) |
| 3675 | [Minimum Operations to Transform String](3675-minimum-operations-to-transform-string/solution.md) | Medium | String, Greedy | Greedy: distance of the smallest non-'a' letter |
| 3676 | [Count Bowl Subarrays](3676-count-bowl-subarrays/solution.md) | Medium | Array, Stack, Monotonic Stack | Monotonic decreasing stack (pairs that see each other) |
| 3679 | [Minimum Discards to Balance Inventory](3679-minimum-discards-to-balance-inventory/solution.md) | Medium | Array, Hash Table, Sliding Window, Simulation, Counting | Greedy sliding window over kept items |
| 3680 | [Generate Schedule](3680-generate-schedule/solution.md) | Medium | Array, Math, Greedy | Construction by circular gap, with the gap-1 pairs reordered |
| 3685 | [Subsequence Sum After Capping Elements](3685-subsequence-sum-after-capping-elements/solution.md) | Medium | Array, Two Pointers, Dynamic Programming, Sorting | Sort, grow a subset-sum DP as x rises, try j capped copies |
| 3689 | [Maximum Total Subarray Value I](3689-maximum-total-subarray-value-i/solution.md) | Medium | Array, Greedy | Greedy: reuse the whole array k times |
| 3690 | [Split and Merge Array Transformation](3690-split-and-merge-array-transformation/solution.md) | Medium | Array, Hash Table, Breadth-First Search | BFS over arrangements |
| 3693 | [Climbing Stairs II](3693-climbing-stairs-ii/solution.md) | Medium | Array, Dynamic Programming | 1D DP over the last three steps |
| 3694 | [Distinct Points Reachable After Substring Removal](3694-distinct-points-reachable-after-substring-removal/solution.md) | Medium | Hash Table, String, Sliding Window, Prefix Sum | Fixed-size sliding window with a set of displacements |
| 3698 | [Split Array With Minimum Difference](3698-split-array-with-minimum-difference/solution.md) | Medium | Array, Prefix Sum | Prefix/suffix monotonic flags with prefix sums |
| 3702 | [Longest Subsequence With Non-Zero Bitwise XOR](3702-longest-subsequence-with-non-zero-bitwise-xor/solution.md) | Medium | Array, Bit Manipulation | Total XOR case analysis |
| 3703 | [Remove K-Balanced Substrings](3703-remove-k-balanced-substrings/solution.md) | Medium | String, Stack, Simulation | Stack of character runs |
| 3708 | [Longest Fibonacci Subarray](3708-longest-fibonacci-subarray/solution.md) | Medium | Array | Single pass run tracking |
| 3709 | [Design Exam Scores Tracker](3709-design-exam-scores-tracker/solution.md) | Medium | Array, Binary Search, Design, Prefix Sum | Prefix sums with binary search |
| 3713 | [Longest Balanced Substring I](3713-longest-balanced-substring-i/solution.md) | Medium | Hash Table, String, Counting, Enumeration | Enumerate start, extend end with counts |
| 3714 | [Longest Balanced Substring II](3714-longest-balanced-substring-ii/solution.md) | Medium | Hash Table, String, Prefix Sum | Prefix count differences in a hash map |
| 3719 | [Longest Balanced Subarray I](3719-longest-balanced-subarray-i/solution.md) | Medium | Array, Hash Table, Divide and Conquer, Segment Tree, Prefix Sum | Enumerate start with distinct-value sets |
| 3720 | [Lexicographically Smallest Permutation Greater Than Target](3720-lexicographically-smallest-permutation-greater-than-target/solution.md) | Medium | Hash Table, String, Greedy, Counting, Enumeration | Greedy longest matching prefix with counts |
| 3722 | [Lexicographically Smallest String After Reverse](3722-lexicographically-smallest-string-after-reverse/solution.md) | Medium | Two Pointers, Binary Search, Enumeration | Enumerate every prefix and suffix reversal |
| 3723 | [Maximize Sum of Squares of Digits](3723-maximize-sum-of-squares-of-digits/solution.md) | Medium | Math, Greedy | Greedy: as many 9s as possible, digits in descending order |
| 3724 | [Minimum Operations to Transform Array](3724-minimum-operations-to-transform-array/solution.md) | Medium | Array, Greedy | Sum of distances plus the cheapest moment to copy |
| 3727 | [Maximum Alternating Sum of Squares](3727-maximum-alternating-sum-of-squares/solution.md) | Medium | Array, Greedy, Sorting | Sort squares, largest half gets the plus signs |
| 3728 | [Stable Subarrays With Equal Boundary and Interior Sum](3728-stable-subarrays-with-equal-boundary-and-interior-sum/solution.md) | Medium | Array, Hash Table, Prefix Sum | Prefix sums with a hash map keyed by (value, needed prefix) |
| 3732 | [Maximum Product of Three Elements After One Replacement](3732-maximum-product-of-three-elements-after-one-replacement/solution.md) | Medium | Array, Math, Greedy, Sorting | Two largest absolute values times the replacement 10^5 |
| 3733 | [Minimum Time to Complete All Deliveries](3733-minimum-time-to-complete-all-deliveries/solution.md) | Medium | Math, Binary Search | Binary search on time with inclusion-exclusion counts |
| 3737 | [Count Subarrays With Majority Element I](3737-count-subarrays-with-majority-element-i/solution.md) | Medium | Array, Hash Table, Divide and Conquer, Segment Tree, Merge Sort, Counting, Prefix Sum | Enumerate subarrays with a running count |
| 3738 | [Longest Non-Decreasing Subarray After Replacing at Most One Element](3738-longest-non-decreasing-subarray-after-replacing-at-most-one-element/solution.md) | Medium | Array, Dynamic Programming | Prefix/suffix run lengths around one replaced cell |
| 3741 | [Minimum Distance Between Three Equal Elements II](3741-minimum-distance-between-three-equal-elements-ii/solution.md) | Medium | Array, Hash Table | Hash map of the last two indices per value |
| 3742 | [Maximum Path Score in a Grid](3742-maximum-path-score-in-a-grid/solution.md) | Medium | Array, Dynamic Programming, Matrix | Grid DP over (cell, cost) |
| 3746 | [Minimum String Length After Balanced Removals](3746-minimum-string-length-after-balanced-removals/solution.md) | Medium | String, Stack, Counting | Counting: balanced removals cancel a/b pairs |
| 3747 | [Count Distinct Integers After Removing Zeros](3747-count-distinct-integers-after-removing-zeros/solution.md) | Medium | Math, Dynamic Programming | Digit counting of zero-free numbers |
| 3751 | [Total Waviness of Numbers in Range I](3751-total-waviness-of-numbers-in-range-i/solution.md) | Medium | Math, Dynamic Programming, Enumeration | Brute force digit scan |
| 3752 | [Lexicographically Smallest Negated Permutation that Sums to Target](3752-lexicographically-smallest-negated-permutation-that-sums-to-target/solution.md) | Medium | Array, Math, Two Pointers, Greedy, Sorting | Greedy: negate the largest values first |
| 3755 | [Find Maximum Balanced XOR Subarray Length](3755-find-maximum-balanced-xor-subarray-length/solution.md) | Medium | Array, Hash Table, Bit Manipulation, Prefix Sum | Prefix XOR and parity balance in a hash map |
| 3756 | [Concatenate Non-Zero Digits and Multiply by Sum II](3756-concatenate-non-zero-digits-and-multiply-by-sum-ii/solution.md) | Medium | Math, String, Prefix Sum | Prefix sums of digits and concatenated values |
| 3759 | [Count Elements With at Least K Greater Values](3759-count-elements-with-at-least-k-greater-values/solution.md) | Medium | Array, Binary Search, Divide and Conquer, Sorting, Quickselect | Sorting and the k-th largest value |
| 3760 | [Maximum Substrings With Distinct Start](3760-maximum-substrings-with-distinct-start/solution.md) | Medium | Hash Table, String | Count distinct characters |
| 3761 | [Minimum Absolute Distance Between Mirror Pairs](3761-minimum-absolute-distance-between-mirror-pairs/solution.md) | Medium | Array, Hash Table, Math | Hash map of reversed values |
| 3765 | [Complete Prime Number](3765-complete-prime-number/solution.md) | Medium | Math, Enumeration, Number Theory | Prefix and suffix primality checks |
| 3766 | [Minimum Operations to Make Binary Palindrome](3766-minimum-operations-to-make-binary-palindrome/solution.md) | Medium | Array, Two Pointers, Binary Search, Bit Manipulation | Precomputed binary palindromes and binary search |
| 3767 | [Maximize Points After Choosing K Tasks](3767-maximize-points-after-choosing-k-tasks/solution.md) | Medium | Array, Greedy, Sorting, Heap (Priority Queue) | Greedy on sorted gains |
| 3770 | [Largest Prime from Consecutive Prime Sum](3770-largest-prime-from-consecutive-prime-sum/solution.md) | Medium | Array, Math, Number Theory | Sieve of Eratosthenes plus running prime sum |
| 3771 | [Total Score of Dungeon Runs](3771-total-score-of-dungeon-runs/solution.md) | Medium | Array, Binary Search, Prefix Sum | Prefix sums and binary search per room |
| 3775 | [Reverse Words With Same Vowel Count](3775-reverse-words-with-same-vowel-count/solution.md) | Medium | Two Pointers, String, Simulation | Count vowels and reverse matching words |
| 3776 | [Minimum Moves to Balance Circular Array](3776-minimum-moves-to-balance-circular-array/solution.md) | Medium | Array, Greedy, Sorting | Greedy: pull from nearest neighbours outward |
| 3779 | [Minimum Number of Operations to Have Distinct Elements](3779-minimum-number-of-operations-to-have-distinct-elements/solution.md) | Medium | Array, Hash Table | Scan from the right for the last duplicate |
| 3780 | [Maximum Sum of Three Numbers Divisible by Three](3780-maximum-sum-of-three-numbers-divisible-by-three/solution.md) | Medium | Array, Greedy, Sorting, Heap (Priority Queue) | Group by remainder, keep top three of each |
| 3781 | [Maximum Score After Binary Swaps](3781-maximum-score-after-binary-swaps/solution.md) | Medium | Array, String, Greedy, Heap (Priority Queue) | Greedy with a max-heap over the prefix |
| 3784 | [Minimum Deletion Cost to Make All Characters Equal](3784-minimum-deletion-cost-to-make-all-characters-equal/solution.md) | Medium | Array, Hash Table, String, Enumeration | Total cost minus the largest per-character cost sum |
| 3788 | [Maximum Score of a Split](3788-maximum-score-of-a-split/solution.md) | Medium | Array, Prefix Sum | Prefix sums with a suffix minimum |
| 3789 | [Minimum Cost to Acquire Required Items](3789-minimum-cost-to-acquire-required-items/solution.md) | Medium | Math, Greedy | Try the breakpoints of a piecewise-linear cost |
| 3790 | [Smallest All-Ones Multiple](3790-smallest-all-ones-multiple/solution.md) | Medium | Hash Table, Math | Remainder iteration with pigeonhole bound |
| 3795 | [Minimum Subarray Length With Distinct Sum At Least K](3795-minimum-subarray-length-with-distinct-sum-at-least-k/solution.md) | Medium | Array, Hash Table, Sliding Window | Sliding window with value counts |
| 3796 | [Find Maximum Value in a Constrained Sequence](3796-find-maximum-value-in-a-constrained-sequence/solution.md) | Medium | Array, Greedy | Forward and backward upper-bound passes |
| 3799 | [Word Squares II](3799-word-squares-ii/solution.md) | Medium | Array, String, Backtracking, Sorting, Enumeration | Enumerate ordered quadruples of distinct words |
| 3800 | [Minimum Cost to Make Two Binary Strings Equal](3800-minimum-cost-to-make-two-binary-strings-equal/solution.md) | Medium | String, Greedy | Greedy pairing of mismatch types |
| 3804 | [Number of Centered Subarrays](3804-number-of-centered-subarrays/solution.md) | Medium | Array, Hash Table, Enumeration | Enumerate subarrays by start, growing a running sum and a value set |
| 3805 | [Count Caesar Cipher Pairs](3805-count-caesar-cipher-pairs/solution.md) | Medium | Array, Hash Table, Math, String, Counting | Normalize each word to start with 'a', count equal keys |
| 3809 | [Best Reachable Tower](3809-best-reachable-tower/solution.md) | Medium | Array | Single scan keeping the best (quality, coordinate) so far |
| 3810 | [Minimum Operations to Reach Target Array](3810-minimum-operations-to-reach-target-array/solution.md) | Medium | Array, Hash Table, Greedy | Count distinct starting values at mismatched positions |
| 3811 | [Number of Alternating XOR Partitions](3811-number-of-alternating-xor-partitions/solution.md) | Medium | Array, Hash Table, Dynamic Programming, Bit Manipulation | Prefix XOR DP with two hash maps (last block target1 or target2) |
| 3814 | [Maximum Capacity Within Budget](3814-maximum-capacity-within-budget/solution.md) | Medium | Array, Two Pointers, Binary Search, Sorting | Sort by cost, binary search the partner range, prefix maximum |
| 3815 | [Design Auction System](3815-design-auction-system/solution.md) | Medium | Hash Table, Design, Heap (Priority Queue), Ordered Set | Per-item max-heap with lazy deletion, checked against a bid map |
| 3818 | [Minimum Prefix Removal to Make Array Strictly Increasing](3818-minimum-prefix-removal-to-make-array-strictly-increasing/solution.md) | Medium | Array | Find the longest strictly increasing suffix |
| 3819 | [Rotate Non Negative Elements](3819-rotate-non-negative-elements/solution.md) | Medium | Array, Simulation | Extract, rotate by k mod count, write back |
| 3820 | [Pythagorean Distance Nodes in a Tree](3820-pythagorean-distance-nodes-in-a-tree/solution.md) | Medium | Tree, Breadth-First Search | Three BFS runs, then check each node |
| 3824 | [Minimum K to Reduce Array Within Limit](3824-minimum-k-to-reduce-array-within-limit/solution.md) | Medium | Array, Binary Search | Binary search on the answer |
| 3825 | [Longest Strictly Increasing Subsequence With Non-Zero Bitwise AND](3825-longest-strictly-increasing-subsequence-with-non-zero-bitwise-and/solution.md) | Medium | Array, Binary Search, Bit Manipulation, Enumeration | Per-bit filter plus patience-sorting LIS |
| 3828 | [Final Element After Subarray Deletions](3828-final-element-after-subarray-deletions/solution.md) | Medium | Array, Math, Brainteaser, Game Theory | Game reasoning: the answer is the larger end |
| 3829 | [Design Ride Sharing System](3829-design-ride-sharing-system/solution.md) | Medium | Hash Table, Design, Queue, Data Stream | Two FIFO queues with lazy deletion of cancelled riders |
| 3834 | [Merge Adjacent Equal Elements](3834-merge-adjacent-equal-elements/solution.md) | Medium | Array, Stack, Simulation | Stack that merges the top pair while equal |
| 3835 | [Count Subarrays With Cost Less Than or Equal to K](3835-count-subarrays-with-cost-less-than-or-equal-to-k/solution.md) | Medium | Array, Queue, Monotonic Queue | Sliding window with monotonic max and min deques |
| 3839 | [Number of Prefix Connected Groups](3839-number-of-prefix-connected-groups/solution.md) | Medium | Array, Hash Table, String, Counting | Hash map counting of length-k prefixes |
| 3840 | [House Robber V](3840-house-robber-v/solution.md) | Medium | Array, Dynamic Programming | Take/skip DP with a color check |
| 3843 | [First Element with Unique Frequency](3843-first-element-with-unique-frequency/solution.md) | Medium | Array, Hash Table, Counting | Frequency of frequencies |
| 3844 | [Longest Almost-Palindromic Substring](3844-longest-almost-palindromic-substring/solution.md) | Medium | Two Pointers, String, Dynamic Programming | Center expansion with one skip |
| 3847 | [Find the Score Difference in a Game](3847-find-the-score-difference-in-a-game/solution.md) | Medium | Array, Simulation | Simulation with a role flag |
| 3848 | [Check Digitorial Permutation](3848-check-digitorial-permutation/solution.md) | Medium | Math, Counting | Invariant factorial sum and digit multiset comparison |
| 3849 | [Maximum Bitwise XOR After Rearrangement](3849-maximum-bitwise-xor-after-rearrangement/solution.md) | Medium | String, Greedy, Bit Manipulation | Greedy from the most significant bit |
| 3853 | [Merge Close Characters](3853-merge-close-characters/solution.md) | Medium | Hash Table, String, Simulation | Direct simulation of the merge rule |
| 3854 | [Minimum Operations to Make Array Parity Alternating](3854-minimum-operations-to-make-array-parity-alternating/solution.md) | Medium | Array, Greedy | Count mismatches per pattern, then smallest window covering every element's candidates |
| 3857 | [Minimum Cost to Split into Ones](3857-minimum-cost-to-split-into-ones/solution.md) | Medium | Math, Dynamic Programming | Pair-counting invariant: the total is always C(n, 2) |
| 3858 | [Minimum Bitwise OR From Grid](3858-minimum-bitwise-or-from-grid/solution.md) | Medium | Array, Greedy, Bit Manipulation, Matrix | Greedy bit by bit from the highest, keeping a forbidden-bit mask |
| 3862 | [Find the Smallest Balanced Index](3862-find-the-smallest-balanced-index/solution.md) | Medium | Array, Prefix Sum | Prefix sum against a clamped suffix product |
| 3863 | [Minimum Operations to Sort a String](3863-minimum-operations-to-sort-a-string/solution.md) | Medium | String | Case analysis on where the minimum and maximum characters sit |
| 3867 | [Sum of GCD of Formed Pairs](3867-sum-of-gcd-of-formed-pairs/solution.md) | Medium | Array, Math, Two Pointers, Sorting, Simulation, Number Theory | Running maximum, sort, then two pointers from both ends |
| 3868 | [Minimum Cost to Equalize Arrays Using Swaps](3868-minimum-cost-to-equalize-arrays-using-swaps/solution.md) | Medium | Array, Hash Table, Greedy, Counting | Counting surplus copies per value |
| 3871 | [Count Commas in Range II](3871-count-commas-in-range-ii/solution.md) | Medium | Math | Count per comma position |
| 3872 | [Longest Arithmetic Sequence After Changing At Most One Element](3872-longest-arithmetic-sequence-after-changing-at-most-one-element/solution.md) | Medium | Array, Enumeration | Prefix and suffix runs, enumerate the changed element |
| 3876 | [Construct Uniform Parity Array II](3876-construct-uniform-parity-array-ii/solution.md) | Medium | Array, Math | Parity case analysis on the minimum |
| 3877 | [Minimum Removals to Achieve Target XOR](3877-minimum-removals-to-achieve-target-xor/solution.md) | Medium | Array, Dynamic Programming, Bit Manipulation | Knapsack DP over XOR values |
| 3881 | [Direction Assignments with Exactly K Visible People](3881-direction-assignments-with-exactly-k-visible-people/solution.md) | Medium | Math, Combinatorics | Binomial coefficient with modular inverse |
| 3882 | [Minimum XOR Path in a Grid](3882-minimum-xor-path-in-a-grid/solution.md) | Medium | Array, Dynamic Programming, Bit Manipulation, Matrix | Grid DP over reachable XOR values |
| 3885 | [Design Event Manager](3885-design-event-manager/solution.md) | Medium | Array, Hash Table, Design, Heap (Priority Queue), Ordered Set | Max-heap with lazy deletion |
| 3889 | [Mirror Frequency Distance](3889-mirror-frequency-distance/solution.md) | Medium | Hash Table, String, Counting | Frequency counting over mirror pairs |
| 3890 | [Integers With Multiple Sum of Two Cubes](3890-integers-with-multiple-sum-of-two-cubes/solution.md) | Medium | Hash Table, Sorting, Counting, Enumeration | Enumerate cube pairs with a hash map |
| 3891 | [Minimum Increase to Maximize Special Indices](3891-minimum-increase-to-maximize-special-indices/solution.md) | Medium | Array, Dynamic Programming, Greedy, Prefix Sum | Parity pattern with prefix and suffix sums |
| 3895 | [Count Digit Appearances](3895-count-digit-appearances/solution.md) | Medium | Array, Math | Digit extraction |
| 3896 | [Minimum Operations to Transform Array into Alternating Prime](3896-minimum-operations-to-transform-array-into-alternating-prime/solution.md) | Medium | Array, Math, Two Pointers, Binary Search, Sorting, Number Theory | Sieve with next-prime table |
| 3899 | [Angles of a Triangle](3899-angles-of-a-triangle/solution.md) | Medium | Array, Math, Geometry | Law of cosines |
| 3900 | [Longest Balanced Substring After One Swap](3900-longest-balanced-substring-after-one-swap/solution.md) | Medium | Hash Table, String, Prefix Sum | Prefix balance with position lists and binary search |
| 3904 | [Smallest Stable Index II](3904-smallest-stable-index-ii/solution.md) | Medium | Array, Prefix Sum | Prefix maximum and suffix minimum |
| 3905 | [Multi Source Flood Fill](3905-multi-source-flood-fill/solution.md) | Medium | Array, Breadth-First Search, Matrix | Multi-source BFS seeded by decreasing colour |
| 3909 | [Compare Sums of Bitonic Parts](3909-compare-sums-of-bitonic-parts/solution.md) | Medium | Array | Find the peak, then two sums |
| 3913 | [Sort Vowels by Frequency](3913-sort-vowels-by-frequency/solution.md) | Medium | String, Sorting, Counting | Count, sort five keys, refill vowel slots |
| 3914 | [Minimum Operations to Make Array Non Decreasing](3914-minimum-operations-to-make-array-non-decreasing/solution.md) | Medium | Array, Greedy | Sum of drops in the difference array |
| 3918 | [Sum of Primes Between Number and Its Reverse](3918-sum-of-primes-between-number-and-its-reverse/solution.md) | Medium | Math, Number Theory | Digit reversal and sieve of Eratosthenes |
| 3919 | [Minimum Cost to Move Between Indices](3919-minimum-cost-to-move-between-indices/solution.md) | Medium | Array, Greedy, Prefix Sum | Per-gap cheapest crossing cost with directional prefix sums |
| 3922 | [Minimum Flips to Make Binary String Coherent](3922-minimum-flips-to-make-binary-string-coherent/solution.md) | Medium | String | Classify coherent strings into three shapes |
| 3923 | [Minimum Generations to Target Point](3923-minimum-generations-to-target-point/solution.md) | Medium | Array, Hash Table, Simulation | Generation-by-generation set expansion |
| 3926 | [Count Valid Word Occurrences](3926-count-valid-word-occurrences/solution.md) | Medium | Array, Hash Table, String, Counting | Linear scan tokenizer with a hash map of word counts |
| 3927 | [Minimize Array Sum Using Divisible Replacements](3927-minimize-array-sum-using-divisible-replacements/solution.md) | Medium | Array, Hash Table, Math, Greedy, Number Theory | Sieve-style smallest present divisor |
| 3932 | [Count K-th Roots in a Range](3932-count-k-th-roots-in-a-range/solution.md) | Medium | Math, Binary Search | Integer k-th root by binary search |
| 3933 | [Largest Local Values in a Matrix II](3933-largest-local-values-in-a-matrix-ii/solution.md) | Medium | Array, Matrix, Prefix Sum | Per-value 2D prefix sums of larger cells |
| 3937 | [Minimum Operations to Make Array Modulo Alternating I](3937-minimum-operations-to-make-array-modulo-alternating-i/solution.md) | Medium | Array, Enumeration | Per-parity cost table, enumerate remainder pairs |
| 3938 | [Maximum Path Intersection Sum in a Grid](3938-maximum-path-intersection-sum-in-a-grid/solution.md) | Medium | Array, Dynamic Programming, Matrix, Prefix Sum | Shape of the intersection + max run sum per row/column |
| 3941 | [Password Strength](3941-password-strength/solution.md) | Medium | Hash Table, String | Set of distinct characters |
| 3942 | [Minimum Operations to Sort a Permutation](3942-minimum-operations-to-sort-a-permutation/solution.md) | Medium | Array | BFS over (direction, offset) states |
| 3946 | [Maximum Number of Items From Sale I](3946-maximum-number-of-items-from-sale-i/solution.md) | Medium | Array, Dynamic Programming, Greedy | 0/1 knapsack on first copies + greedy cheapest refill |
| 3947 | [Maximum Number of Items From Sale II](3947-maximum-number-of-items-from-sale-ii/solution.md) | Medium | Array, Greedy, Sorting, Heap (Priority Queue) | Exchange argument: cheapest doubles, then cheapest singles |
| 3951 | [Minimum Energy to Maintain Brightness](3951-minimum-energy-to-maintain-brightness/solution.md) | Medium | Array, Sorting | Bulbs per unit times merged interval length |
| 3952 | [Maximum Total Value of Covered Indices](3952-maximum-total-value-of-covered-indices/solution.md) | Medium | Array, String, Dynamic Programming, Greedy | Greedy per block of consecutive tokens |
| 3955 | [Valid Binary Strings With Cost Limit](3955-valid-binary-strings-with-cost-limit/solution.md) | Medium | String, Backtracking, Bit Manipulation, Enumeration | Backtracking with pruning on cost |
| 3960 | [Frequency Balance Subarray](3960-frequency-balance-subarray/solution.md) | Medium | Array, Hash Table, Counting | Enumerate starts with frequency-of-frequency counts |
| 3961 | [Maximize Sum of Device Ratings](3961-maximize-sum-of-device-ratings/solution.md) | Medium | Array, Greedy, Sorting, Matrix | Greedy exchange argument with a single sink device |
| 3964 | [Minimum Lights to Illuminate a Road](3964-minimum-lights-to-illuminate-a-road/solution.md) | Medium | Array, Prefix Sum | Difference array plus greedy covering |
| 3965 | [Finish Time of Tasks I](3965-finish-time-of-tasks-i/solution.md) | Medium | Array, Dynamic Programming, Tree, Depth-First Search | Post-order tree DP |
| 3968 | [Maximum Manhattan Distance After All Moves](3968-maximum-manhattan-distance-after-all-moves/solution.md) | Medium | Math, String, Counting | Count moves; every wildcard adds one unit |
| 3969 | [Valid Subarrays With Matching Sum Digits I](3969-valid-subarrays-with-matching-sum-digits-i/solution.md) | Medium | Array, Hash Table, Sliding Window, Enumeration, Prefix Sum | Enumerate all subarrays with running sums |
| 3970 | [Shortest Path With At Most K Consecutive Identical Characters](3970-shortest-path-with-at-most-k-consecutive-identical-characters/solution.md) | Medium | String, Graph Theory, Heap (Priority Queue), Shortest Path | Dijkstra on (node, current run length) states |
| 3974 | [Maximum Total Sum of K Selected Elements](3974-maximum-total-sum-of-k-selected-elements/solution.md) | Medium | Array, Greedy, Sorting | Sort and pair largest values with largest multipliers |
| 3975 | [Filter Occupied Intervals](3975-filter-occupied-intervals/solution.md) | Medium | Array, Sorting | Sort and merge intervals, then cut out one window |
| 3976 | [Maximum Subarray Sum After Multiplier](3976-maximum-subarray-sum-after-multiplier/solution.md) | Medium | Array, Dynamic Programming | Three-phase Kadane, once per operation |
| 3979 | [Maximum Valid Pair Sum](3979-maximum-valid-pair-sum/solution.md) | Medium | Array, Enumeration | Enumerate the right index with a lagged prefix maximum |
| 3980 | [Minimum Operations to Transform Binary String](3980-minimum-operations-to-transform-binary-string/solution.md) | Medium | String, Dynamic Programming, Greedy | Cost formula 3·pairs + Δones, greedy interval cover |
| 3983 | [Subsequence After One Replacement](3983-subsequence-after-one-replacement/solution.md) | Medium | Two Pointers, String | Greedy prefix and suffix matching, then try each replaced position |
| 3984 | [Divisible Game](3984-divisible-game/solution.md) | Medium | Array, Math, Dynamic Programming, Enumeration, Number Theory | Per-divisor max range sum over multiples |
| 3987 | [Minimum Total Cost to Process All Elements](3987-minimum-total-cost-to-process-all-elements/solution.md) | Medium | Array, Math, Simulation | Count operations from the total, then arithmetic series |
| 3988 | [Create Grid With Exactly K Paths I](3988-create-grid-with-exactly-k-paths-i/solution.md) | Medium | Array, Math, Matrix, Combinatorics | Construction: two-row strip |
| 3993 | [Maximum Value of an Alternating Sequence](3993-maximum-value-of-an-alternating-sequence/solution.md) | Medium | Math, Greedy | Greedy zigzag: +m then -1 |
| 3994 | [Minimum Adjacent Swaps to Partition Array](3994-minimum-adjacent-swaps-to-partition-array/solution.md) | Medium | Array, Greedy | Count inversions of three labels |
| 3997 | [Count Dominant Nodes in a Binary Tree](3997-count-dominant-nodes-in-a-binary-tree/solution.md) | Medium | Tree, Depth-First Search, Binary Tree | Post-order DFS returning subtree maximum |
| 3998 | [Transform Binary String Using Subsequence Sort](3998-transform-binary-string-using-subsequence-sort/solution.md) | Medium | Array, Two Pointers, String, Greedy | Prefix-count dominance with late wildcards |
| 4001 | [Aggregate Two Time Series](4001-aggregate-two-time-series/solution.md) | Medium | Array, Two Pointers | Two-pointer merge of sorted series |
| 4002 | [Count Valid Sequences](4002-count-valid-sequences/solution.md) | Medium | Math, Combinatorics | Complement counting with stars and bars |
| 4008 | [Minimum Initial Strength to Defeat All Monsters](4008-minimum-initial-strength-to-defeat-all-monsters/solution.md) | Medium | Array, Binary Search, Greedy, Prefix Sum | Difference array plus backward requirement scan |
| 4011 | [Count Subarrays With Even Odd Ratio I](4011-count-subarrays-with-even-odd-ratio-i/solution.md) | Medium | Array, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Prefix Sum | Weighted prefix sums, count non-increasing pairs with a Fenwick tree |
| 4012 | [Count of Unfinished Tasks After Each Shift](4012-count-of-unfinished-tasks-after-each-shift/solution.md) | Medium | Array, Binary Search, Prefix Sum | Prefix sums plus binary search on work done |
| 4014 | [Minimum Total Price After Applying Discounts](4014-minimum-total-price-after-applying-discounts/solution.md) | Medium | Array, Two Pointers, Greedy, Sorting | Sort both, pair largest with largest |
| 4015 | [Weighted Sum of a Tree](4015-weighted-sum-of-a-tree/solution.md) | Medium | Array, Tree, Depth-First Search | BFS depths from a parent array, then one weighted sum |
| 4016 | [Maximum Area of Two Non-Overlapping Square Submatrices](4016-maximum-area-of-two-non-overlapping-square-submatrices/solution.md) | Medium | Array, Binary Search, Dynamic Programming, Matrix | Square DP + bounding box of corners |
| 4021 | [Minimum Operations to Make a Rotated Palindrome I](4021-minimum-operations-to-make-a-rotated-palindrome-i/solution.md) | Medium | Math, String, Enumeration | Enumerate rotations |
| 4022 | [K-th Digit in Infinite String](4022-k-th-digit-in-infinite-string/solution.md) | Medium | Math, Binary Search | Digit-length counting |
| 4025 | [Minimize the Maximum Waiting Time at Synchronized Traffic Lights](4025-minimize-the-maximum-waiting-time-at-synchronized-traffic-lights/solution.md) | Medium | Array, Greedy | Greedy: longest green |
| 4026 | [Maximum Gap Between Stations](4026-maximum-gap-between-stations/solution.md) | Medium | Two Pointers, String, Greedy | Greedy leftmost / rightmost matching |
| 4031 | [Find All Numbers Disappeared in an Array II](4031-find-all-numbers-disappeared-in-an-array-ii/solution.md) | Medium | Array, Binary Search, Sorting | Presence array scan |
| 4032 | [Longest Subarray With at Most K Distinct Prime Factors](4032-longest-subarray-with-at-most-k-distinct-prime-factors/solution.md) | Medium | Array, Hash Table, Math, Sliding Window, Number Theory | Sliding window + SPF sieve |
| 4034 | [Minimum Bishop Moves to Reach Target](4034-minimum-bishop-moves-to-reach-target/solution.md) | Medium | Array, Math | Square colour and diagonal case analysis |
| 4035 | [Maximum Valid Split Positions I](4035-maximum-valid-split-positions-i/solution.md) | Medium | Array, Math, Enumeration, Number Theory | Try every removal with prefix and suffix gcd |
| 4036 | [Lexicographically Largest String After Pair Transformations](4036-lexicographically-largest-string-after-pair-transformations/solution.md) | Medium | Array, String, Greedy, Bit Manipulation | Greedy binary decomposition capped at z |
| 4039 | [Sum of Decoded Numbers](4039-sum-of-decoded-numbers/solution.md) | Medium | Array, Math, Simulation | Digit split plus fast modular exponentiation |
| 4040 | [Minimum Operations to Form Subset Sum I](4040-minimum-operations-to-form-subset-sum-i/solution.md) | Medium | Array, Dynamic Programming | Group knapsack over reachable values |
| 4044 | [Count Good Cyclic Rotations](4044-count-good-cyclic-rotations/solution.md) | Medium | Array, Sliding Window, Prefix Sum | Sliding window over the circular array |
| 4045 | [Count Robot Groups](4045-count-robot-groups/solution.md) | Medium | Array, Stack, Monotonic Stack | Right-to-left monotonic stack with exact catch-up times |
| 4049 | [Count Values With Equally Spaced Occurrences II](4049-count-values-with-equally-spaced-occurrences-ii/solution.md) | Medium | Array, Hash Table | Hash map of last index and gap |
| 4050 | [Minimum Days to Score Exactly N Points](4050-minimum-days-to-score-exactly-n-points/solution.md) | Medium | Math, Dynamic Programming | Unbounded knapsack over triangular numbers |
| 4053 | [Minimum Operations to Make Every Element Palindromic](4053-minimum-operations-to-make-every-element-palindromic/solution.md) | Medium | Array, Binary Search | Precomputed palindromes split by parity + binary search |
| 4054 | [Count Shadow Pairs I](4054-count-shadow-pairs-i/solution.md) | Medium | Array, Stack, Monotonic Stack | Next smaller element with a monotonic stack |
| 4057 | [Number of Intersecting Interval Pairs II](4057-number-of-intersecting-interval-pairs-ii/solution.md) | Medium | Array, Binary Search, Sorting | Complement counting with sorted starts |
| 4058 | [Maximum Pulse Value After One Subarray Rotation](4058-maximum-pulse-value-after-one-subarray-rotation/solution.md) | Medium | Array, Dynamic Programming, Prefix Sum | Delta formula with prefix sums and running maxima by parity |
| 4062 | [Transform Array Using Pair Operations](4062-transform-array-using-pair-operations/solution.md) | Medium | Array, Brainteaser | Invariant: the total sum is preserved |
| 4063 | [Longest Subarray Divisible by K with At Most One Negation I](4063-longest-subarray-divisible-by-k-with-at-most-one-negation-i/solution.md) | Medium | Array, Hash Table, Prefix Sum | Prefix sums with a set of doubled residues |
| 4066 | [Maximum Equal Adjacent Pairs After at Most One Replacement](4066-maximum-equal-adjacent-pairs-after-at-most-one-replacement/solution.md) | Medium | Array, Hash Table, Counting | Count adjacent unordered value pairs |
| 4067 | [Longest Subarray With Restricted Pair Sums](4067-longest-subarray-with-restricted-pair-sums/solution.md) | Medium | Array, Hash Table, Sliding Window | Sliding window with an incremental count of bad value pairs |
| 4071 | [Minimum Rotations to Dial a Number II](4071-minimum-rotations-to-dial-a-number-ii/solution.md) | Medium |  | Suffix reversal changes only one boundary cost |
| 4072 | [Maximum Alternating Subarray Sum With One Deletion](4072-maximum-alternating-subarray-sum-with-one-deletion/solution.md) | Medium |  | State DP: last sign and whether the deletion is used |
| 4075 | [Longest Resilient Subarray I](4075-longest-resilient-subarray-i/solution.md) | Medium |  | Equal residues within runs; length step k / gcd(r, k) |
| 4076 | [Longest Resilient Subarray II](4076-longest-resilient-subarray-ii/solution.md) | Medium | Array, Math, Number Theory | Runs of equal residues mod k |
| 4079 | [Prime Subset Selection I](4079-prime-subset-selection-i/solution.md) | Medium | Math, Greedy, Number Theory | Sieve + take the smallest primes |
| 4080 | [Design Bus Seat Booking System](4080-design-bus-seat-booking-system/solution.md) | Medium | Hash Table, String, Design | Per-seat cost bookkeeping |
| 4084 | [Last Visited Cell in a Directional Grid](4084-last-visited-cell-in-a-directional-grid/solution.md) | Medium | Array, Matrix, Simulation | Simulation with a visited grid |
| 4085 | [Find Root of a Colored Tree](4085-find-root-of-a-colored-tree/solution.md) | Medium | Tree, Graph | Orient every edge by the colour step |
| 4089 | [Count Subarrays With Loose Bounds](4089-count-subarrays-with-loose-bounds/solution.md) | Medium | Array, Math | Count runs of in-range values |
| 4090 | [Count Magical Substring Pairs I](4090-count-magical-substring-pairs-i/solution.md) | Medium | Hash Table, String, Counting | Distinct-count buckets per split point |
| 4093 | [Maximize Sum After At Most K Digit Rearrangements](4093-maximize-sum-after-at-most-k-digit-rearrangements/solution.md) | Medium |  | Greedy: take the k largest rearrangement gains |
| 4094 | [Count Frequency Staircase Subarrays I](4094-count-frequency-staircase-subarrays-i/solution.md) | Medium |  | Enumerate starts, track how many values match their rank |
| 4098 | [Minimize the Maximum Value of GCD-Connected Array](4098-minimize-the-maximum-value-of-gcd-connected-array/solution.md) | Medium | Math, Greedy, Number Theory | Parity steps and the smallest prime factor |
| 4099 | [Minimum Operations to Sort With Locked Indices](4099-minimum-operations-to-sort-with-locked-indices/solution.md) | Medium | Array, Divide and Conquer, Greedy, Binary Indexed Tree, Segment Tree, Sorting, Merge Sort | Forced unlocks plus inversion count (Fenwick tree) |
| 4102 | [Count Valid Substrings I](4102-count-valid-substrings-i/solution.md) | Medium | String, Enumeration | Count by right end after the last forbidden occurrence |
| 4103 | [Remove Elements by Type and Color](4103-remove-elements-by-type-and-color/solution.md) | Medium | Array, Stack | Stack of runs (confluent removal) |
| 4104 | [Count Valid Substrings II](4104-count-valid-substrings-ii/solution.md) | Medium | Hash Table, String, Enumeration | Greedy latest a-b-c chain per right end |
| 4106 | [Find Mismatched Segments Between Two Strings](4106-find-mismatched-segments-between-two-strings/solution.md) | Medium | String | Linear scan over maximal runs |
| 4107 | [Count Valid Suffix Sorts I](4107-count-valid-suffix-sorts-i/solution.md) | Medium | Array, Hash Table, Counting | Common prefix plus sorted-suffix bound |
| 4108 | [Minimum Cost to Make Red Nodes Connected](4108-minimum-cost-to-make-red-nodes-connected/solution.md) | Medium | String, Dynamic Programming, Tree, Depth-First Search | Tree DP over the topmost red node |
| 4112 | [Maximize Score After Zeroing Subtrees](4112-maximize-score-after-zeroing-subtrees/solution.md) | Medium |  | Tree DP: drop the weakest child |
| 4113 | [Game of Divisible Sums](4113-game-of-divisible-sums/solution.md) | Medium |  | Minimax DP on the score difference |
| 4117 | [Minimum Range After Sum Operations](4117-minimum-range-after-sum-operations/solution.md) | Medium |  | Invariant after the first move |
| 4118 | [Minimum Operations to Make Mountain Array I](4118-minimum-operations-to-make-mountain-array-i/solution.md) | Medium |  | Value DP from both ends, meet at the peak |
| 4121 | [Minimum Cost to Make All Array Elements Equal](4121-minimum-cost-to-make-all-array-elements-equal/solution.md) | Medium | Array, Greedy | Keep the longest usable run of equal values |
| 4122 | [Earliest Signal Activation Times](4122-earliest-signal-activation-times/solution.md) | Medium | Graph, Heap (Priority Queue), Shortest Path | Dijkstra over arrival events, counting signals per node |
| 4126 | [Count Valid K-Distance Strings](4126-count-valid-k-distance-strings/solution.md) | Medium | Math, Combinatorics | Product rule: 26^k * 25^(n-k) with fast power |
| 4127 | [Maximum Billboard Revenue](4127-maximum-billboard-revenue/solution.md) | Medium | Array, Binary Search, Dynamic Programming | Prefix and suffix DP, then try each digital city |
| 4130 | [Time Needed to Receive Candy](4130-time-needed-to-receive-candy/solution.md) | Medium | Math, Simulation | Simulate each bag with spill-over between the two queues |
| 4131 | [Decrypt the Message](4131-decrypt-the-message/solution.md) | Medium | String | Split tokens, shift letters back by key mod 26 |
| 4132 | [Valid Prefix Sum Rearrangement](4132-valid-prefix-sum-rearrangement/solution.md) | Medium | Array, Greedy, Sorting, Prefix Sum | Sort ascending, then fix the one prefix that hits k with a swap |
| 4135 | [Minimum Steps to Target Cell](4135-minimum-steps-to-target-cell/solution.md) | Medium | Array, Breadth-First Search, Bit Manipulation, Matrix | Multi-source BFS from every open boundary side |
| 4136 | [Minimum Operations to Make Array Palindromic](4136-minimum-operations-to-make-array-palindromic/solution.md) | Medium | Array, Hash Table, Union Find | Union-find over mirrored value pairs |
| 4140 | [Count Pairs With Equal Digit Sum and Index Gap](4140-count-pairs-with-equal-digit-sum-and-index-gap/solution.md) | Medium | Array, Hash Table, Math, Counting | Sliding counter of digit sums |
| 4141 | [Longest Subsequence With Prime Differences II](4141-longest-subsequence-with-prime-differences-ii/solution.md) | Medium | Array, Math, Dynamic Programming, Number Theory | Sieve plus O(n^2) DP |
| 4145 | [Count Subarrays With Exactly Two Equal Endpoints](4145-count-subarrays-with-exactly-two-equal-endpoints/solution.md) | Medium | Array, Hash Table, Counting | Count consecutive equal-value pairs |
| 4146 | [Maximum Score With Switching and Decay Penalties I](4146-maximum-score-with-switching-and-decay-penalties-i/solution.md) | Medium | Array, Dynamic Programming | DP over state and run length |
| 4149 | [Sum of Subarray Extremum Ratios III](4149-sum-of-subarray-extremum-ratios-iii/solution.md) | Medium | Array, Math, Counting | Count subarrays inside equal runs |
| 4150 | [Count Good Arrays](4150-count-good-arrays/solution.md) | Medium | Array, Dynamic Programming | DP over the last value |
