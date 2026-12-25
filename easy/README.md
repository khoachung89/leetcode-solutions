# Easy problems

759 solved. Back to the [main index](../README.md).

| # | Title | Difficulty | Tags | Technique |
|---:|---|---|---|---|
| 1 | [Two Sum](0001-two-sum/solution.md) · [▶ animation](0001-two-sum/animation.html) | Easy | Array, Hash Table | One pass with a hash map from value to index |
| 9 | [Palindrome Number](0009-palindrome-number/solution.md) · [▶ animation](0009-palindrome-number/animation.html) | Easy | Math | Reverse the second half of the digits and compare |
| 13 | [Roman to Integer](0013-roman-to-integer/solution.md) · [▶ animation](0013-roman-to-integer/animation.html) | Easy | Hash Table, Math, String | Add each symbol, subtract it when a larger symbol follows |
| 14 | [Longest Common Prefix](0014-longest-common-prefix/solution.md) · [▶ animation](0014-longest-common-prefix/animation.html) | Easy | Array, String, Trie | Vertical scan, column by column against the first word |
| 20 | [Valid Parentheses](0020-valid-parentheses/solution.md) · [▶ animation](0020-valid-parentheses/animation.html) | Easy | String, Stack, Bracket Sequences | Stack of open brackets, matched against each closer |
| 21 | [Merge Two Sorted Lists](0021-merge-two-sorted-lists/solution.md) · [▶ animation](0021-merge-two-sorted-lists/animation.html) | Easy | Linked List, Recursion | Splice the smaller head onto a dummy-headed tail, then attach the rest |
| 26 | [Remove Duplicates from Sorted Array](0026-remove-duplicates-from-sorted-array/solution.md) · [▶ animation](0026-remove-duplicates-from-sorted-array/animation.html) | Easy | Array, Two Pointers | Read/write pointers: copy each new value to the write position |
| 27 | [Remove Element](0027-remove-element/solution.md) · [▶ animation](0027-remove-element/animation.html) | Easy | Array, Two Pointers | Read/write two pointers, compacting kept values to the front |
| 28 | [Find the Index of the First Occurrence in a String](0028-find-the-index-of-the-first-occurrence-in-a-string/solution.md) · [▶ animation](0028-find-the-index-of-the-first-occurrence-in-a-string/animation.html) | Easy | Two Pointers, String, String Matching, Z Algorithm, Knuth–Morris–Pratt Algorithm, Boyer–Moore String-Search Algorithm | Knuth–Morris–Pratt with a prefix-function (LPS) table |
| 35 | [Search Insert Position](0035-search-insert-position/solution.md) · [▶ animation](0035-search-insert-position/animation.html) | Easy | Array, Binary Search | Lower-bound binary search for the first value >= target |
| 58 | [Length of Last Word](0058-length-of-last-word/solution.md) · [▶ animation](0058-length-of-last-word/animation.html) | Easy | String | Scan from the end: skip trailing spaces, then count letters |
| 66 | [Plus One](0066-plus-one/solution.md) · [▶ animation](0066-plus-one/animation.html) | Easy | Array, Math | Carry from the last digit; all nines grow by one digit |
| 69 | [Sqrt(x)](0069-sqrtx/solution.md) · [▶ animation](0069-sqrtx/animation.html) | Easy | Math, Binary Search, Newton's Method | Binary search for the largest r with r * r <= x |
| 70 | [Climbing Stairs](0070-climbing-stairs/solution.md) · [▶ animation](0070-climbing-stairs/animation.html) | Easy | Math, Dynamic Programming, Memoization | Fibonacci recurrence with two rolling variables |
| 83 | [Remove Duplicates from Sorted List](0083-remove-duplicates-from-sorted-list/solution.md) · [▶ animation](0083-remove-duplicates-from-sorted-list/animation.html) | Easy | Linked List | Single pass, unlinking a node when it repeats its predecessor |
| 88 | [Merge Sorted Array](0088-merge-sorted-array/solution.md) · [▶ animation](0088-merge-sorted-array/animation.html) | Easy | Array, Two Pointers, Sorting | Three pointers filling nums1 from the back |
| 94 | [Binary Tree Inorder Traversal](0094-binary-tree-inorder-traversal/solution.md) · [▶ animation](0094-binary-tree-inorder-traversal/animation.html) | Easy | Stack, Tree, Depth-First Search, Binary Tree | Iterative in-order walk with an explicit stack of left spines |
| 100 | [Same Tree](0100-same-tree/solution.md) · [▶ animation](0100-same-tree/animation.html) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Walk both trees in lockstep, comparing paired nodes |
| 101 | [Symmetric Tree](0101-symmetric-tree/solution.md) · [▶ animation](0101-symmetric-tree/animation.html) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Walk mirrored pairs of nodes with a stack |
| 104 | [Maximum Depth of Binary Tree](0104-maximum-depth-of-binary-tree/solution.md) · [▶ animation](0104-maximum-depth-of-binary-tree/animation.html) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | BFS counting levels |
| 108 | [Convert Sorted Array to Binary Search Tree](0108-convert-sorted-array-to-binary-search-tree/solution.md) · [▶ animation](0108-convert-sorted-array-to-binary-search-tree/animation.html) | Easy | Array, Divide and Conquer, Tree, Binary Search Tree, Binary Tree | Divide and conquer: middle element as root |
| 110 | [Balanced Binary Tree](0110-balanced-binary-tree/solution.md) · [▶ animation](0110-balanced-binary-tree/animation.html) | Easy | Tree, Depth-First Search, Binary Tree | Post-order DFS computing heights bottom-up, stopping at the first imbalance |
| 111 | [Minimum Depth of Binary Tree](0111-minimum-depth-of-binary-tree/solution.md) · [▶ animation](0111-minimum-depth-of-binary-tree/animation.html) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Level-order BFS that stops at the first leaf |
| 112 | [Path Sum](0112-path-sum/solution.md) · [▶ animation](0112-path-sum/animation.html) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | DFS carrying the remaining sum down to each leaf |
| 118 | [Pascal's Triangle](0118-pascals-triangle/solution.md) · [▶ animation](0118-pascals-triangle/animation.html) | Easy | Array, Dynamic Programming | Build each row from the previous one |
| 119 | [Pascal's Triangle II](0119-pascals-triangle-ii/solution.md) · [▶ animation](0119-pascals-triangle-ii/animation.html) | Easy | Array, Dynamic Programming | One array updated in place from right to left |
| 121 | [Best Time to Buy and Sell Stock](0121-best-time-to-buy-and-sell-stock/solution.md) · [▶ animation](0121-best-time-to-buy-and-sell-stock/animation.html) | Easy | Array, Dynamic Programming | One pass tracking the running minimum price |
| 125 | [Valid Palindrome](0125-valid-palindrome/solution.md) · [▶ animation](0125-valid-palindrome/animation.html) | Easy | Two Pointers, String | Two pointers skipping non-alphanumeric characters |
| 136 | [Single Number](0136-single-number/solution.md) · [▶ animation](0136-single-number/animation.html) | Easy | Array, Bit Manipulation | XOR of all elements |
| 141 | [Linked List Cycle](0141-linked-list-cycle/solution.md) · [▶ animation](0141-linked-list-cycle/animation.html) | Easy | Hash Table, Linked List, Two Pointers, Floyd's Cycle Finding Algorithm | Floyd's slow and fast pointers |
| 144 | [Binary Tree Preorder Traversal](0144-binary-tree-preorder-traversal/solution.md) · [▶ animation](0144-binary-tree-preorder-traversal/animation.html) | Easy | Stack, Tree, Depth-First Search, Binary Tree | Iterative DFS with an explicit stack (push right, then left) |
| 145 | [Binary Tree Postorder Traversal](0145-binary-tree-postorder-traversal/solution.md) · [▶ animation](0145-binary-tree-postorder-traversal/animation.html) | Easy | Stack, Tree, Depth-First Search, Binary Tree | Iterative DFS with a stack and a last-visited pointer |
| 160 | [Intersection of Two Linked Lists](0160-intersection-of-two-linked-lists/solution.md) · [▶ animation](0160-intersection-of-two-linked-lists/animation.html) | Easy | Hash Table, Linked List, Two Pointers | Two pointers that switch lists to cancel the length difference |
| 168 | [Excel Sheet Column Title](0168-excel-sheet-column-title/solution.md) · [▶ animation](0168-excel-sheet-column-title/animation.html) | Easy | Math, String | Bijective base-26 conversion (subtract 1 before each digit) |
| 169 | [Majority Element](0169-majority-element/solution.md) · [▶ animation](0169-majority-element/animation.html) | Easy | Array, Hash Table, Divide and Conquer, Sorting, Counting, Boyer–Moore Majority Vote Algorithm | Boyer-Moore majority vote |
| 171 | [Excel Sheet Column Number](0171-excel-sheet-column-number/solution.md) · [▶ animation](0171-excel-sheet-column-number/animation.html) | Easy | Math, String | Horner's rule in bijective base 26 |
| 190 | [Reverse Bits](0190-reverse-bits/solution.md) · [▶ animation](0190-reverse-bits/animation.html) | Easy | Divide and Conquer, Bit Manipulation | Shift bits out of n and into the result, 32 times |
| 191 | [Number of 1 Bits](0191-number-of-1-bits/solution.md) · [▶ animation](0191-number-of-1-bits/animation.html) | Easy | Divide and Conquer, Bit Manipulation | Clear the lowest set bit with n & (n - 1) until n is 0 |
| 202 | [Happy Number](0202-happy-number/solution.md) · [▶ animation](0202-happy-number/animation.html) | Easy | Hash Table, Math, Two Pointers, Floyd's Cycle Finding Algorithm | Floyd's cycle detection on the digit-square sequence |
| 203 | [Remove Linked List Elements](0203-remove-linked-list-elements/solution.md) · [▶ animation](0203-remove-linked-list-elements/animation.html) | Easy | Linked List, Recursion | Dummy head and a trailing pointer |
| 205 | [Isomorphic Strings](0205-isomorphic-strings/solution.md) · [▶ animation](0205-isomorphic-strings/animation.html) | Easy | Hash Table, String | Two hash maps checking the character mapping in both directions |
| 206 | [Reverse Linked List](0206-reverse-linked-list/solution.md) · [▶ animation](0206-reverse-linked-list/animation.html) | Easy | Linked List, Recursion | Iterative pointer reversal with prev/cur |
| 217 | [Contains Duplicate](0217-contains-duplicate/solution.md) · [▶ animation](0217-contains-duplicate/animation.html) | Easy | Array, Hash Table, Sorting | Hash set of values seen so far |
| 219 | [Contains Duplicate II](0219-contains-duplicate-ii/solution.md) · [▶ animation](0219-contains-duplicate-ii/animation.html) | Easy | Array, Hash Table, Sliding Window | Hash map of each value's latest index |
| 225 | [Implement Stack using Queues](0225-implement-stack-using-queues/solution.md) · [▶ animation](0225-implement-stack-using-queues/animation.html) | Easy | Stack, Design, Queue | Single queue rotated after each push |
| 226 | [Invert Binary Tree](0226-invert-binary-tree/solution.md) · [▶ animation](0226-invert-binary-tree/animation.html) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Swap the children of every node during a traversal |
| 228 | [Summary Ranges](0228-summary-ranges/solution.md) · [▶ animation](0228-summary-ranges/animation.html) | Easy | Array | Linear scan grouping runs of consecutive values |
| 231 | [Power of Two](0231-power-of-two/solution.md) · [▶ animation](0231-power-of-two/animation.html) | Easy | Math, Bit Manipulation, Recursion | Single set bit check with n & (n - 1) |
| 232 | [Implement Queue using Stacks](0232-implement-queue-using-stacks/solution.md) · [▶ animation](0232-implement-queue-using-stacks/animation.html) | Easy | Stack, Design, Queue | Inbox and outbox stacks, refill outbox only when empty |
| 234 | [Palindrome Linked List](0234-palindrome-linked-list/solution.md) · [▶ animation](0234-palindrome-linked-list/animation.html) | Easy | Linked List, Two Pointers, Stack, Recursion | Fast/slow pointers to the middle, reverse the second half, compare |
| 242 | [Valid Anagram](0242-valid-anagram/solution.md) · [▶ animation](0242-valid-anagram/animation.html) | Easy | Hash Table, String, Sorting | Letter count array: add for one string, subtract for the other |
| 257 | [Binary Tree Paths](0257-binary-tree-paths/solution.md) · [▶ animation](0257-binary-tree-paths/animation.html) | Easy | String, Backtracking, Tree, Depth-First Search, Binary Tree | DFS carrying the path text, record it at each leaf |
| 258 | [Add Digits](0258-add-digits/solution.md) · [▶ animation](0258-add-digits/animation.html) | Easy | Math, Simulation, Number Theory | Digital root formula (mod 9) |
| 263 | [Ugly Number](0263-ugly-number/solution.md) · [▶ animation](0263-ugly-number/animation.html) | Easy | Math | Divide out the factors 2, 3 and 5 |
| 268 | [Missing Number](0268-missing-number/solution.md) · [▶ animation](0268-missing-number/animation.html) | Easy | Array, Hash Table, Math, Binary Search, Bit Manipulation, Sorting | XOR of indices and values |
| 278 | [First Bad Version](0278-first-bad-version/solution.md) · [▶ animation](0278-first-bad-version/animation.html) | Easy | Binary Search, Interactive | Binary search for the first true of a monotone predicate |
| 283 | [Move Zeroes](0283-move-zeroes/solution.md) · [▶ animation](0283-move-zeroes/animation.html) | Easy | Array, Two Pointers | Read/write pointers, swapping non-zeros forward |
| 290 | [Word Pattern](0290-word-pattern/solution.md) · [▶ animation](0290-word-pattern/animation.html) | Easy | Hash Table, String | Two hash maps enforcing a one-to-one mapping |
| 292 | [Nim Game](0292-nim-game/solution.md) · [▶ animation](0292-nim-game/animation.html) | Easy | Math, Brainteaser, Minimax, Game Theory, Nim Game, Impartial Game | Game theory: losing positions are multiples of 4 |
| 303 | [Range Sum Query - Immutable](0303-range-sum-query-immutable/solution.md) · [▶ animation](0303-range-sum-query-immutable/animation.html) | Easy | Array, Design, Prefix Sum | Prefix sums; a range is a difference of two prefixes |
| 326 | [Power of Three](0326-power-of-three/solution.md) · [▶ animation](0326-power-of-three/animation.html) | Easy | Math, Recursion | Divisor of the largest 32-bit power of three |
| 338 | [Counting Bits](0338-counting-bits/solution.md) · [▶ animation](0338-counting-bits/animation.html) | Easy | Dynamic Programming, Bit Manipulation | DP on bits: bits(i) = bits(i >> 1) + (i & 1) |
| 342 | [Power of Four](0342-power-of-four/solution.md) · [▶ animation](0342-power-of-four/animation.html) | Easy | Math, Bit Manipulation, Recursion | Single set bit at an even position (bit mask 0x55555555) |
| 344 | [Reverse String](0344-reverse-string/solution.md) · [▶ animation](0344-reverse-string/animation.html) | Easy | Two Pointers, String | Two pointers swapping from both ends |
| 345 | [Reverse Vowels of a String](0345-reverse-vowels-of-a-string/solution.md) · [▶ animation](0345-reverse-vowels-of-a-string/animation.html) | Easy | Two Pointers, String | Two pointers that skip non-vowels and swap vowels |
| 349 | [Intersection of Two Arrays](0349-intersection-of-two-arrays/solution.md) · [▶ animation](0349-intersection-of-two-arrays/animation.html) | Easy | Array, Hash Table, Two Pointers, Binary Search, Sorting | Hash set of one array, remove on first match |
| 350 | [Intersection of Two Arrays II](0350-intersection-of-two-arrays-ii/solution.md) · [▶ animation](0350-intersection-of-two-arrays-ii/animation.html) | Easy | Array, Hash Table, Two Pointers, Binary Search, Sorting | Count the shorter array, consume counts while scanning the other |
| 367 | [Valid Perfect Square](0367-valid-perfect-square/solution.md) · [▶ animation](0367-valid-perfect-square/animation.html) | Easy | Math, Binary Search | Binary search on the root |
| 374 | [Guess Number Higher or Lower](0374-guess-number-higher-or-lower/solution.md) · [▶ animation](0374-guess-number-higher-or-lower/animation.html) | Easy | Binary Search, Interactive | Binary search on a three-way answer |
| 383 | [Ransom Note](0383-ransom-note/solution.md) · [▶ animation](0383-ransom-note/animation.html) | Easy | Hash Table, String, Counting | Letter counting with a 26-slot array |
| 387 | [First Unique Character in a String](0387-first-unique-character-in-a-string/solution.md) · [▶ animation](0387-first-unique-character-in-a-string/animation.html) | Easy | Hash Table, String, Queue, Counting | Two passes with a letter count |
| 389 | [Find the Difference](0389-find-the-difference/solution.md) · [▶ animation](0389-find-the-difference/animation.html) | Easy | Hash Table, String, Bit Manipulation, Sorting | XOR of all character codes |
| 392 | [Is Subsequence](0392-is-subsequence/solution.md) · [▶ animation](0392-is-subsequence/animation.html) | Easy | Two Pointers, String, Dynamic Programming | Greedy two pointers |
| 401 | [Binary Watch](0401-binary-watch/solution.md) · [▶ animation](0401-binary-watch/animation.html) | Easy | Backtracking, Bit Manipulation | Enumerate all times and count set bits |
| 404 | [Sum of Left Leaves](0404-sum-of-left-leaves/solution.md) · [▶ animation](0404-sum-of-left-leaves/animation.html) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | DFS carrying an is-left-child flag |
| 405 | [Convert a Number to Hexadecimal](0405-convert-a-number-to-hexadecimal/solution.md) · [▶ animation](0405-convert-a-number-to-hexadecimal/animation.html) | Easy | Math, String, Bit Manipulation | Read 4 bits at a time from the unsigned 32-bit value |
| 409 | [Longest Palindrome](0409-longest-palindrome/solution.md) · [▶ animation](0409-longest-palindrome/animation.html) | Easy | Hash Table, String, Greedy | Count letters, use all pairs plus one center |
| 412 | [Fizz Buzz](0412-fizz-buzz/solution.md) · [▶ animation](0412-fizz-buzz/animation.html) | Easy | Math, String, Simulation | Simulation by concatenating labels |
| 414 | [Third Maximum Number](0414-third-maximum-number/solution.md) · [▶ animation](0414-third-maximum-number/animation.html) | Easy | Array, Sorting | One pass keeping the top three distinct values |
| 415 | [Add Strings](0415-add-strings/solution.md) · [▶ animation](0415-add-strings/animation.html) | Easy | Math, String, Simulation | Digit-by-digit addition with carry |
| 434 | [Number of Segments in a String](0434-number-of-segments-in-a-string/solution.md) · [▶ animation](0434-number-of-segments-in-a-string/animation.html) | Easy | String | Count positions where a segment starts |
| 441 | [Arranging Coins](0441-arranging-coins/solution.md) · [▶ animation](0441-arranging-coins/animation.html) | Easy | Math, Binary Search | Binary search on the number of full rows |
| 448 | [Find All Numbers Disappeared in an Array](0448-find-all-numbers-disappeared-in-an-array/solution.md) · [▶ animation](0448-find-all-numbers-disappeared-in-an-array/animation.html) | Easy | Array, Hash Table | In-place sign marking |
| 455 | [Assign Cookies](0455-assign-cookies/solution.md) · [▶ animation](0455-assign-cookies/animation.html) | Easy | Array, Two Pointers, Greedy, Sorting, Quicksort | Greedy two pointers after sorting |
| 459 | [Repeated Substring Pattern](0459-repeated-substring-pattern/solution.md) · [▶ animation](0459-repeated-substring-pattern/animation.html) | Easy | String, String Matching, Z Algorithm, Knuth–Morris–Pratt Algorithm | KMP prefix function |
| 461 | [Hamming Distance](0461-hamming-distance/solution.md) · [▶ animation](0461-hamming-distance/animation.html) | Easy | Bit Manipulation | XOR and bit count |
| 463 | [Island Perimeter](0463-island-perimeter/solution.md) · [▶ animation](0463-island-perimeter/animation.html) | Easy | Array, Depth-First Search, Breadth-First Search, Matrix | Count land cells and shared edges |
| 476 | [Number Complement](0476-number-complement/solution.md) · [▶ animation](0476-number-complement/animation.html) | Easy | Bit Manipulation | XOR with an all-ones mask of the same width |
| 482 | [License Key Formatting](0482-license-key-formatting/solution.md) · [▶ animation](0482-license-key-formatting/animation.html) | Easy | String | Strip dashes, then group from the right |
| 485 | [Max Consecutive Ones](0485-max-consecutive-ones/solution.md) · [▶ animation](0485-max-consecutive-ones/animation.html) | Easy | Array | Single pass counting the current run |
| 492 | [Construct the Rectangle](0492-construct-the-rectangle/solution.md) · [▶ animation](0492-construct-the-rectangle/animation.html) | Easy | Math | Scan widths down from the square root |
| 495 | [Teemo Attacking](0495-teemo-attacking/solution.md) · [▶ animation](0495-teemo-attacking/animation.html) | Easy | Array, Simulation | Add the non-overlapping part of each interval |
| 496 | [Next Greater Element I](0496-next-greater-element-i/solution.md) · [▶ animation](0496-next-greater-element-i/animation.html) | Easy | Array, Hash Table, Stack, Monotonic Stack | Monotonic stack plus hash map |
| 500 | [Keyboard Row](0500-keyboard-row/solution.md) · [▶ animation](0500-keyboard-row/animation.html) | Easy | Array, Hash Table, String | Map each letter to its keyboard row |
| 501 | [Find Mode in Binary Search Tree](0501-find-mode-in-binary-search-tree/solution.md) · [▶ animation](0501-find-mode-in-binary-search-tree/animation.html) | Easy | Tree, Depth-First Search, Binary Search Tree, Binary Tree | In-order traversal counting runs of equal values |
| 504 | [Base 7](0504-base-7/solution.md) · [▶ animation](0504-base-7/animation.html) | Easy | Math, String | Repeated division by 7 |
| 506 | [Relative Ranks](0506-relative-ranks/solution.md) · [▶ animation](0506-relative-ranks/animation.html) | Easy | Array, Sorting, Heap (Priority Queue) | Sort indices by score, write each place back |
| 507 | [Perfect Number](0507-perfect-number/solution.md) · [▶ animation](0507-perfect-number/animation.html) | Easy | Math | Sum divisors in pairs up to the square root |
| 509 | [Fibonacci Number](0509-fibonacci-number/solution.md) · [▶ animation](0509-fibonacci-number/animation.html) | Easy | Math, Dynamic Programming, Recursion, Memoization | Bottom-up DP with two rolling variables |
| 520 | [Detect Capital](0520-detect-capital/solution.md) · [▶ animation](0520-detect-capital/animation.html) | Easy | String | Count capitals and check the three allowed patterns |
| 521 | [Longest Uncommon Subsequence I](0521-longest-uncommon-subsequence-i/solution.md) · [▶ animation](0521-longest-uncommon-subsequence-i/animation.html) | Easy | String | Case analysis: equal strings or the longer string |
| 530 | [Minimum Absolute Difference in BST](0530-minimum-absolute-difference-in-bst/solution.md) · [▶ animation](0530-minimum-absolute-difference-in-bst/animation.html) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Search Tree, Binary Tree | In-order traversal comparing consecutive values |
| 541 | [Reverse String II](0541-reverse-string-ii/solution.md) · [▶ animation](0541-reverse-string-ii/animation.html) | Easy | Two Pointers, String | Step by 2k; reverse the first k of each block with two pointers |
| 543 | [Diameter of Binary Tree](0543-diameter-of-binary-tree/solution.md) · [▶ animation](0543-diameter-of-binary-tree/animation.html) | Easy | Tree, Depth-First Search, Binary Tree, DP on Trees | Post-order depths; best left + right depth at any node |
| 551 | [Student Attendance Record I](0551-student-attendance-record-i/solution.md) · [▶ animation](0551-student-attendance-record-i/animation.html) | Easy | String | One pass counting absences and the current late streak |
| 557 | [Reverse Words in a String III](0557-reverse-words-in-a-string-iii/solution.md) · [▶ animation](0557-reverse-words-in-a-string-iii/animation.html) | Easy | Two Pointers, String | Two pointers reversing each word |
| 559 | [Maximum Depth of N-ary Tree](0559-maximum-depth-of-n-ary-tree/solution.md) · [▶ animation](0559-maximum-depth-of-n-ary-tree/animation.html) | Easy | Tree, Depth-First Search, Breadth-First Search | BFS counting levels |
| 561 | [Array Partition](0561-array-partition/solution.md) · [▶ animation](0561-array-partition/animation.html) | Easy | Array, Greedy, Sorting, Counting Sort | Sort and sum every other element |
| 563 | [Binary Tree Tilt](0563-binary-tree-tilt/solution.md) · [▶ animation](0563-binary-tree-tilt/animation.html) | Easy | Tree, Depth-First Search, Binary Tree, DP on Trees | Post-order DFS returning subtree sums |
| 566 | [Reshape the Matrix](0566-reshape-the-matrix/solution.md) · [▶ animation](0566-reshape-the-matrix/animation.html) | Easy | Array, Matrix, Simulation | Row-major index mapping |
| 572 | [Subtree of Another Tree](0572-subtree-of-another-tree/solution.md) · [▶ animation](0572-subtree-of-another-tree/animation.html) | Easy | Tree, Depth-First Search, String Matching, Binary Tree, Hash Function | DFS over every node plus a same-tree check |
| 575 | [Distribute Candies](0575-distribute-candies/solution.md) · [▶ animation](0575-distribute-candies/animation.html) | Easy | Array, Hash Table | Count distinct values with a hash set |
| 589 | [N-ary Tree Preorder Traversal](0589-n-ary-tree-preorder-traversal/solution.md) · [▶ animation](0589-n-ary-tree-preorder-traversal/animation.html) | Easy | Stack, Tree, Depth-First Search | Iterative DFS with an explicit stack |
| 590 | [N-ary Tree Postorder Traversal](0590-n-ary-tree-postorder-traversal/solution.md) · [▶ animation](0590-n-ary-tree-postorder-traversal/animation.html) | Easy | Stack, Tree, Depth-First Search | Iterative DFS: mirrored preorder, then reverse |
| 594 | [Longest Harmonious Subsequence](0594-longest-harmonious-subsequence/solution.md) · [▶ animation](0594-longest-harmonious-subsequence/animation.html) | Easy | Array, Hash Table, Sliding Window, Sorting, Counting | Count values, then pair each x with x + 1 |
| 598 | [Range Addition II](0598-range-addition-ii/solution.md) · [▶ animation](0598-range-addition-ii/animation.html) | Easy | Array, Math | Intersect the rectangles: min rows times min columns |
| 599 | [Minimum Index Sum of Two Lists](0599-minimum-index-sum-of-two-lists/solution.md) · [▶ animation](0599-minimum-index-sum-of-two-lists/animation.html) | Easy | Array, Hash Table, String | Hash map of first-list indices, track the minimum sum |
| 605 | [Can Place Flowers](0605-can-place-flowers/solution.md) · [▶ animation](0605-can-place-flowers/animation.html) | Easy | Array, Greedy | Greedy left-to-right planting at every legal empty plot |
| 617 | [Merge Two Binary Trees](0617-merge-two-binary-trees/solution.md) · [▶ animation](0617-merge-two-binary-trees/animation.html) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Simultaneous DFS over both trees, reusing a subtree when the other side is empty |
| 628 | [Maximum Product of Three Numbers](0628-maximum-product-of-three-numbers/solution.md) · [▶ animation](0628-maximum-product-of-three-numbers/animation.html) | Easy | Array, Math, Sorting | One pass tracking the three largest and two smallest values |
| 637 | [Average of Levels in Binary Tree](0637-average-of-levels-in-binary-tree/solution.md) · [▶ animation](0637-average-of-levels-in-binary-tree/animation.html) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Level-order traversal (BFS by levels) |
| 643 | [Maximum Average Subarray I](0643-maximum-average-subarray-i/solution.md) · [▶ animation](0643-maximum-average-subarray-i/animation.html) | Easy | Array, Sliding Window | Fixed-size sliding window sum |
| 645 | [Set Mismatch](0645-set-mismatch/solution.md) · [▶ animation](0645-set-mismatch/animation.html) | Easy | Array, Hash Table, Bit Manipulation, Sorting | Counting array over values 1..n |
| 653 | [Two Sum IV - Input is a BST](0653-two-sum-iv-input-is-a-bst/solution.md) · [▶ animation](0653-two-sum-iv-input-is-a-bst/animation.html) | Easy | Hash Table, Two Pointers, Tree, Depth-First Search, Breadth-First Search, Binary Search Tree, Binary Tree | Tree traversal with a hash set of seen values |
| 657 | [Robot Return to Origin](0657-robot-return-to-origin/solution.md) · [▶ animation](0657-robot-return-to-origin/animation.html) | Easy | String, Simulation | Track the net displacement on both axes |
| 661 | [Image Smoother](0661-image-smoother/solution.md) · [▶ animation](0661-image-smoother/animation.html) | Easy | Array, Matrix | Clamp the 3x3 neighbourhood to the grid and average it |
| 671 | [Second Minimum Node In a Binary Tree](0671-second-minimum-node-in-a-binary-tree/solution.md) · [▶ animation](0671-second-minimum-node-in-a-binary-tree/animation.html) | Easy | Tree, Depth-First Search, Binary Tree | DFS that stops at the first value above the root's minimum on each path |
| 674 | [Longest Continuous Increasing Subsequence](0674-longest-continuous-increasing-subsequence/solution.md) · [▶ animation](0674-longest-continuous-increasing-subsequence/animation.html) | Easy | Array | One pass tracking the length of the current rising run |
| 680 | [Valid Palindrome II](0680-valid-palindrome-ii/solution.md) · [▶ animation](0680-valid-palindrome-ii/animation.html) | Easy | Two Pointers, String, Greedy | Two pointers; at the first mismatch try skipping either side once |
| 682 | [Baseball Game](0682-baseball-game/solution.md) · [▶ animation](0682-baseball-game/animation.html) | Easy | Array, Stack, Simulation | Simulate the record with a stack of scores |
| 693 | [Binary Number with Alternating Bits](0693-binary-number-with-alternating-bits/solution.md) · [▶ animation](0693-binary-number-with-alternating-bits/animation.html) | Easy | Bit Manipulation | XOR with a shifted copy, then all-ones test |
| 696 | [Count Binary Substrings](0696-count-binary-substrings/solution.md) · [▶ animation](0696-count-binary-substrings/animation.html) | Easy | Two Pointers, String | Run-length groups, add min of neighbouring runs |
| 697 | [Degree of an Array](0697-degree-of-an-array/solution.md) · [▶ animation](0697-degree-of-an-array/animation.html) | Easy | Array, Hash Table | One pass tracking first index and count per value |
| 700 | [Search in a Binary Search Tree](0700-search-in-a-binary-search-tree/solution.md) · [▶ animation](0700-search-in-a-binary-search-tree/animation.html) | Easy | Tree, Binary Search Tree, Binary Tree | Walk down the BST, one side per step |
| 703 | [Kth Largest Element in a Stream](0703-kth-largest-element-in-a-stream/solution.md) · [▶ animation](0703-kth-largest-element-in-a-stream/animation.html) | Easy | Tree, Design, Binary Search Tree, Heap (Priority Queue), Binary Tree, Data Stream | Min-heap of size k |
| 704 | [Binary Search](0704-binary-search/solution.md) · [▶ animation](0704-binary-search/animation.html) | Easy | Array, Binary Search | Classic binary search on a closed interval |
| 705 | [Design HashSet](0705-design-hashset/solution.md) · [▶ animation](0705-design-hashset/animation.html) | Easy | Array, Hash Table, Linked List, Design, Hash Function | Bucket array with separate chaining |
| 706 | [Design HashMap](0706-design-hashmap/solution.md) · [▶ animation](0706-design-hashmap/animation.html) | Easy | Array, Hash Table, Linked List, Design, Hash Function | Bucket array with separate chaining of key-value pairs |
| 709 | [To Lower Case](0709-to-lower-case/solution.md) · [▶ animation](0709-to-lower-case/animation.html) | Easy | String | ASCII offset for 'A'..'Z' |
| 717 | [1-bit and 2-bit Characters](0717-1-bit-and-2-bit-characters/solution.md) · [▶ animation](0717-1-bit-and-2-bit-characters/animation.html) | Easy | Array | Linear decode, jump 1 or 2 bits |
| 724 | [Find Pivot Index](0724-find-pivot-index/solution.md) · [▶ animation](0724-find-pivot-index/animation.html) | Easy | Array, Prefix Sum | Prefix sum against the total |
| 728 | [Self Dividing Numbers](0728-self-dividing-numbers/solution.md) · [▶ animation](0728-self-dividing-numbers/animation.html) | Easy | Math | Digit check by brute force |
| 733 | [Flood Fill](0733-flood-fill/solution.md) · [▶ animation](0733-flood-fill/animation.html) | Easy | Array, Depth-First Search, Breadth-First Search, Matrix | Iterative DFS on the grid |
| 744 | [Find Smallest Letter Greater Than Target](0744-find-smallest-letter-greater-than-target/solution.md) · [▶ animation](0744-find-smallest-letter-greater-than-target/animation.html) | Easy | Array, Binary Search | Binary search for the first greater letter with wrap-around |
| 746 | [Min Cost Climbing Stairs](0746-min-cost-climbing-stairs/solution.md) · [▶ animation](0746-min-cost-climbing-stairs/animation.html) | Easy | Array, Dynamic Programming | Bottom-up DP with two rolling values |
| 747 | [Largest Number At Least Twice of Others](0747-largest-number-at-least-twice-of-others/solution.md) · [▶ animation](0747-largest-number-at-least-twice-of-others/animation.html) | Easy | Array, Sorting | One pass tracking the largest and second largest |
| 748 | [Shortest Completing Word](0748-shortest-completing-word/solution.md) · [▶ animation](0748-shortest-completing-word/animation.html) | Easy | Array, Hash Table, String | Letter count comparison |
| 762 | [Prime Number of Set Bits in Binary Representation](0762-prime-number-of-set-bits-in-binary-representation/solution.md) · [▶ animation](0762-prime-number-of-set-bits-in-binary-representation/animation.html) | Easy | Math, Bit Manipulation, Primality Test | Popcount checked against a bitmask of small primes |
| 766 | [Toeplitz Matrix](0766-toeplitz-matrix/solution.md) · [▶ animation](0766-toeplitz-matrix/animation.html) | Easy | Array, Matrix | Compare each cell with its upper-left neighbour |
| 771 | [Jewels and Stones](0771-jewels-and-stones/solution.md) · [▶ animation](0771-jewels-and-stones/animation.html) | Easy | Hash Table, String | Hash set membership count |
| 783 | [Minimum Distance Between BST Nodes](0783-minimum-distance-between-bst-nodes/solution.md) · [▶ animation](0783-minimum-distance-between-bst-nodes/animation.html) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Search Tree, Binary Tree | In-order traversal, compare neighbours |
| 796 | [Rotate String](0796-rotate-string/solution.md) · [▶ animation](0796-rotate-string/animation.html) | Easy | String, String Matching | Search goal inside s + s |
| 804 | [Unique Morse Code Words](0804-unique-morse-code-words/solution.md) · [▶ animation](0804-unique-morse-code-words/animation.html) | Easy | Array, Hash Table, String | Hash set of encoded strings |
| 806 | [Number of Lines To Write String](0806-number-of-lines-to-write-string/solution.md) · [▶ animation](0806-number-of-lines-to-write-string/animation.html) | Easy | Array, String | Greedy line filling simulation |
| 812 | [Largest Triangle Area](0812-largest-triangle-area/solution.md) · [▶ animation](0812-largest-triangle-area/animation.html) | Easy | Array, Math, Geometry, Polygons | Brute force over triples with the shoelace formula |
| 819 | [Most Common Word](0819-most-common-word/solution.md) · [▶ animation](0819-most-common-word/animation.html) | Easy | Array, Hash Table, String, Counting | Normalize, split on non-letters, count with a hash map |
| 821 | [Shortest Distance to a Character](0821-shortest-distance-to-a-character/solution.md) · [▶ animation](0821-shortest-distance-to-a-character/animation.html) | Easy | Array, Two Pointers, String | Two passes: nearest occurrence on the left, then on the right |
| 824 | [Goat Latin](0824-goat-latin/solution.md) · [▶ animation](0824-goat-latin/animation.html) | Easy | String | String simulation word by word |
| 830 | [Positions of Large Groups](0830-positions-of-large-groups/solution.md) · [▶ animation](0830-positions-of-large-groups/animation.html) | Easy | String | Single scan over runs of equal letters |
| 832 | [Flipping an Image](0832-flipping-an-image/solution.md) · [▶ animation](0832-flipping-an-image/animation.html) | Easy | Array, Two Pointers, Bit Manipulation, Matrix, Simulation | Two pointers per row with XOR inversion |
| 836 | [Rectangle Overlap](0836-rectangle-overlap/solution.md) · [▶ animation](0836-rectangle-overlap/animation.html) | Easy | Math, Geometry | Intersect the x and y intervals separately |
| 844 | [Backspace String Compare](0844-backspace-string-compare/solution.md) · [▶ animation](0844-backspace-string-compare/animation.html) | Easy | Two Pointers, String, Stack, Simulation | Two pointers from the end, skipping deleted characters |
| 859 | [Buddy Strings](0859-buddy-strings/solution.md) · [▶ animation](0859-buddy-strings/animation.html) | Easy | Hash Table, String | Count mismatched positions; equal strings need a repeated letter |
| 860 | [Lemonade Change](0860-lemonade-change/solution.md) · [▶ animation](0860-lemonade-change/animation.html) | Easy | Array, Greedy | Greedy change-making, paying back a 10 before two 5s |
| 867 | [Transpose Matrix](0867-transpose-matrix/solution.md) · [▶ animation](0867-transpose-matrix/animation.html) | Easy | Array, Matrix, Simulation | Build the n x m result with result[j][i] = matrix[i][j] |
| 868 | [Binary Gap](0868-binary-gap/solution.md) · [▶ animation](0868-binary-gap/animation.html) | Easy | Bit Manipulation | Scan the bits, tracking the position of the previous 1 |
| 872 | [Leaf-Similar Trees](0872-leaf-similar-trees/solution.md) · [▶ animation](0872-leaf-similar-trees/animation.html) | Easy | Tree, Depth-First Search, Binary Tree | DFS leaf sequence comparison |
| 876 | [Middle of the Linked List](0876-middle-of-the-linked-list/solution.md) · [▶ animation](0876-middle-of-the-linked-list/animation.html) | Easy | Linked List, Two Pointers | Slow and fast pointers |
| 883 | [Projection Area of 3D Shapes](0883-projection-area-of-3d-shapes/solution.md) · [▶ animation](0883-projection-area-of-3d-shapes/animation.html) | Easy | Array, Math, Geometry, Matrix | Count cells and row/column maxima |
| 884 | [Uncommon Words from Two Sentences](0884-uncommon-words-from-two-sentences/solution.md) · [▶ animation](0884-uncommon-words-from-two-sentences/animation.html) | Easy | Hash Table, String, Counting | Word counting across both sentences |
| 888 | [Fair Candy Swap](0888-fair-candy-swap/solution.md) · [▶ animation](0888-fair-candy-swap/animation.html) | Easy | Array, Hash Table, Binary Search, Sorting | Fixed difference y - x from the sums, then a hash-set lookup |
| 892 | [Surface Area of 3D Shapes](0892-surface-area-of-3d-shapes/solution.md) · [▶ animation](0892-surface-area-of-3d-shapes/animation.html) | Easy | Array, Math, Geometry, Matrix | Add each tower's area, subtract faces shared with right and lower neighbours |
| 896 | [Monotonic Array](0896-monotonic-array/solution.md) · [▶ animation](0896-monotonic-array/animation.html) | Easy | Array | One pass with two flags (can still be non-decreasing / non-increasing) |
| 897 | [Increasing Order Search Tree](0897-increasing-order-search-tree/solution.md) · [▶ animation](0897-increasing-order-search-tree/animation.html) | Easy | Stack, Tree, Depth-First Search, Binary Search Tree, Binary Tree | In-order traversal relinking nodes onto a tail pointer |
| 905 | [Sort Array By Parity](0905-sort-array-by-parity/solution.md) · [▶ animation](0905-sort-array-by-parity/animation.html) | Easy | Array, Two Pointers, Sorting | Two pointers swapping evens to the front in place |
| 908 | [Smallest Range I](0908-smallest-range-i/solution.md) · [▶ animation](0908-smallest-range-i/animation.html) | Easy | Array, Math | Math: shrink the gap between max and min by 2k |
| 914 | [X of a Kind in a Deck of Cards](0914-x-of-a-kind-in-a-deck-of-cards/solution.md) · [▶ animation](0914-x-of-a-kind-in-a-deck-of-cards/animation.html) | Easy | Array, Hash Table, Math, Counting, Number Theory, Euclidean Algorithm, Greatest Common Divisor | GCD of the card counts |
| 917 | [Reverse Only Letters](0917-reverse-only-letters/solution.md) · [▶ animation](0917-reverse-only-letters/animation.html) | Easy | Two Pointers, String | Two pointers skipping non-letters |
| 922 | [Sort Array By Parity II](0922-sort-array-by-parity-ii/solution.md) · [▶ animation](0922-sort-array-by-parity-ii/animation.html) | Easy | Array, Two Pointers, Sorting | Two pointers over even and odd indexes, swapping misplaced pairs |
| 925 | [Long Pressed Name](0925-long-pressed-name/solution.md) · [▶ animation](0925-long-pressed-name/animation.html) | Easy | Two Pointers, String | Two pointers, extra chars must repeat the previous one |
| 929 | [Unique Email Addresses](0929-unique-email-addresses/solution.md) · [▶ animation](0929-unique-email-addresses/animation.html) | Easy | Array, Hash Table, String | Normalize local part, count with a hash set |
| 933 | [Number of Recent Calls](0933-number-of-recent-calls/solution.md) · [▶ animation](0933-number-of-recent-calls/animation.html) | Easy | Design, Queue, Data Stream | Queue as a sliding time window |
| 938 | [Range Sum of BST](0938-range-sum-of-bst/solution.md) · [▶ animation](0938-range-sum-of-bst/animation.html) | Easy | Tree, Depth-First Search, Binary Search Tree, Binary Tree | DFS that prunes subtrees outside the range |
| 941 | [Valid Mountain Array](0941-valid-mountain-array/solution.md) · [▶ animation](0941-valid-mountain-array/animation.html) | Easy | Array | Walk up, then walk down |
| 942 | [DI String Match](0942-di-string-match/solution.md) · [▶ animation](0942-di-string-match/animation.html) | Easy | Array, Two Pointers, String, Greedy | Greedy with the lowest and highest unused numbers |
| 944 | [Delete Columns to Make Sorted](0944-delete-columns-to-make-sorted/solution.md) · [▶ animation](0944-delete-columns-to-make-sorted/animation.html) | Easy | Array, String, Longest Increasing Subsequence | Check each column independently |
| 953 | [Verifying an Alien Dictionary](0953-verifying-an-alien-dictionary/solution.md) · [▶ animation](0953-verifying-an-alien-dictionary/animation.html) | Easy | Array, Hash Table, String | Rank map and adjacent-pair comparison |
| 961 | [N-Repeated Element in Size 2N Array](0961-n-repeated-element-in-size-2n-array/solution.md) · [▶ animation](0961-n-repeated-element-in-size-2n-array/animation.html) | Easy | Array, Hash Table, Pigeonhole Principle | Hash set: first value seen twice |
| 965 | [Univalued Binary Tree](0965-univalued-binary-tree/solution.md) · [▶ animation](0965-univalued-binary-tree/animation.html) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Iterative DFS comparing with the root value |
| 976 | [Largest Perimeter Triangle](0976-largest-perimeter-triangle/solution.md) · [▶ animation](0976-largest-perimeter-triangle/animation.html) | Easy | Array, Math, Greedy, Sorting, Quicksort, Polygons | Sort descending and test consecutive triples |
| 977 | [Squares of a Sorted Array](0977-squares-of-a-sorted-array/solution.md) · [▶ animation](0977-squares-of-a-sorted-array/animation.html) | Easy | Array, Two Pointers, Sorting | Two pointers from both ends, filling the result from the back |
| 989 | [Add to Array-Form of Integer](0989-add-to-array-form-of-integer/solution.md) · [▶ animation](0989-add-to-array-form-of-integer/animation.html) | Easy | Array, Math | Digit-by-digit addition using k as the carry |
| 993 | [Cousins in Binary Tree](0993-cousins-in-binary-tree/solution.md) · [▶ animation](0993-cousins-in-binary-tree/animation.html) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Level-order BFS tracking each node's parent |
| 997 | [Find the Town Judge](0997-find-the-town-judge/solution.md) · [▶ animation](0997-find-the-town-judge/animation.html) | Easy | Array, Hash Table, Graph Theory | In-degree minus out-degree counting |
| 999 | [Available Captures for Rook](0999-available-captures-for-rook/solution.md) · [▶ animation](0999-available-captures-for-rook/animation.html) | Easy | Array, Matrix, Simulation | Scan the four directions from the rook |
| 1002 | [Find Common Characters](1002-find-common-characters/solution.md) · [▶ animation](1002-find-common-characters/animation.html) | Easy | Array, Hash Table, String | Minimum of per-word letter counts |
| 1005 | [Maximize Sum Of Array After K Negations](1005-maximize-sum-of-array-after-k-negations/solution.md) · [▶ animation](1005-maximize-sum-of-array-after-k-negations/animation.html) | Easy | Array, Greedy, Sorting | Greedy: sort, flip negatives, spend leftover flips on the smallest value |
| 1009 | [Complement of Base 10 Integer](1009-complement-of-base-10-integer/solution.md) · [▶ animation](1009-complement-of-base-10-integer/animation.html) | Easy | Bit Manipulation | XOR with an all-ones mask of the same width |
| 1013 | [Partition Array Into Three Parts With Equal Sum](1013-partition-array-into-three-parts-with-equal-sum/solution.md) · [▶ animation](1013-partition-array-into-three-parts-with-equal-sum/animation.html) | Easy | Array, Greedy | Prefix sums with a greedy scan for the two cut points |
| 1018 | [Binary Prefix Divisible By 5](1018-binary-prefix-divisible-by-5/solution.md) · [▶ animation](1018-binary-prefix-divisible-by-5/animation.html) | Easy | Array, Bit Manipulation | Running remainder mod 5 |
| 1021 | [Remove Outermost Parentheses](1021-remove-outermost-parentheses/solution.md) · [▶ animation](1021-remove-outermost-parentheses/animation.html) | Easy | String, Stack, Bracket Sequences | Depth counter instead of a stack |
| 1022 | [Sum of Root To Leaf Binary Numbers](1022-sum-of-root-to-leaf-binary-numbers/solution.md) · [▶ animation](1022-sum-of-root-to-leaf-binary-numbers/animation.html) | Easy | Tree, Depth-First Search, Binary Tree | DFS carrying the path's value (shift left, add bit) |
| 1025 | [Divisor Game](1025-divisor-game/solution.md) · [▶ animation](1025-divisor-game/animation.html) | Easy | Math, Dynamic Programming, Brainteaser, Game Theory, Impartial Game | Parity argument (checked against a win/lose DP) |
| 1030 | [Matrix Cells in Distance Order](1030-matrix-cells-in-distance-order/solution.md) · [▶ animation](1030-matrix-cells-in-distance-order/animation.html) | Easy | Array, Math, Geometry, Sorting, Matrix | Bucket sort by distance |
| 1037 | [Valid Boomerang](1037-valid-boomerang/solution.md) · [▶ animation](1037-valid-boomerang/animation.html) | Easy | Array, Math, Geometry | Cross product is non-zero |
| 1046 | [Last Stone Weight](1046-last-stone-weight/solution.md) · [▶ animation](1046-last-stone-weight/animation.html) | Easy | Array, Heap (Priority Queue) | Max-heap simulation |
| 1047 | [Remove All Adjacent Duplicates In String](1047-remove-all-adjacent-duplicates-in-string/solution.md) · [▶ animation](1047-remove-all-adjacent-duplicates-in-string/animation.html) | Easy | String, Stack | Stack of kept characters |
| 1051 | [Height Checker](1051-height-checker/solution.md) · [▶ animation](1051-height-checker/animation.html) | Easy | Array, Sorting, Counting Sort, Bubble Sort | Counting sort, then compare position by position |
| 1071 | [Greatest Common Divisor of Strings](1071-greatest-common-divisor-of-strings/solution.md) · [▶ animation](1071-greatest-common-divisor-of-strings/animation.html) | Easy | Math, String, Euclidean Algorithm, Greatest Common Divisor | Concatenation test, then Euclid's gcd on the lengths |
| 1078 | [Occurrences After Bigram](1078-occurrences-after-bigram/solution.md) · [▶ animation](1078-occurrences-after-bigram/animation.html) | Easy | String | Split into words and slide a window of three |
| 1089 | [Duplicate Zeros](1089-duplicate-zeros/solution.md) · [▶ animation](1089-duplicate-zeros/animation.html) | Easy | Array, Two Pointers | Count the shift, then copy backwards in place |
| 1103 | [Distribute Candies to People](1103-distribute-candies-to-people/solution.md) · [▶ animation](1103-distribute-candies-to-people/animation.html) | Easy | Math, Simulation | Simulate the growing handouts round by round |
| 1108 | [Defanging an IP Address](1108-defanging-an-ip-address/solution.md) · [▶ animation](1108-defanging-an-ip-address/animation.html) | Easy | String | Build a new string, replacing each dot |
| 1122 | [Relative Sort Array](1122-relative-sort-array/solution.md) · [▶ animation](1122-relative-sort-array/animation.html) | Easy | Array, Hash Table, Sorting, Counting Sort, Quicksort, Bubble Sort | Counting sort guided by the order of arr2 |
| 1128 | [Number of Equivalent Domino Pairs](1128-number-of-equivalent-domino-pairs/solution.md) · [▶ animation](1128-number-of-equivalent-domino-pairs/animation.html) | Easy | Array, Hash Table, Counting | Normalize each domino to a sorted key and count earlier equal keys |
| 1137 | [N-th Tribonacci Number](1137-n-th-tribonacci-number/solution.md) · [▶ animation](1137-n-th-tribonacci-number/animation.html) | Easy | Math, Dynamic Programming, Memoization | Iterative DP with three rolling variables |
| 1154 | [Day of the Year](1154-day-of-the-year/solution.md) · [▶ animation](1154-day-of-the-year/animation.html) | Easy | Math, String | Sum month lengths with the Gregorian leap-year rule |
| 1160 | [Find Words That Can Be Formed by Characters](1160-find-words-that-can-be-formed-by-characters/solution.md) | Easy | Array, Hash Table, String, Counting | Letter count arrays |
| 1175 | [Prime Arrangements](1175-prime-arrangements/solution.md) | Easy | Math, Primality Test, Sieve Theory, Prime Number Sieve | Sieve to count primes, then p! times (n - p)! modulo 1e9+7 |
| 1184 | [Distance Between Bus Stops](1184-distance-between-bus-stops/solution.md) | Easy | Array | One direction's sum versus the total minus it |
| 1185 | [Day of the Week](1185-day-of-the-week/solution.md) | Easy | Math | Count days from a known Friday (1971-01-01), modulo 7 |
| 1189 | [Maximum Number of Balloons](1189-maximum-number-of-balloons/solution.md) | Easy | Hash Table, String, Counting | Letter counting, bottleneck letter |
| 1200 | [Minimum Absolute Difference](1200-minimum-absolute-difference/solution.md) | Easy | Array, Sorting | Sort, then scan adjacent gaps |
| 1207 | [Unique Number of Occurrences](1207-unique-number-of-occurrences/solution.md) | Easy | Array, Hash Table | Count with a hash map, check counts are distinct with a set |
| 1217 | [Minimum Cost to Move Chips to The Same Position](1217-minimum-cost-to-move-chips-to-the-same-position/solution.md) | Easy | Array, Math, Greedy | Parity counting: odd vs even positions |
| 1221 | [Split a String in Balanced Strings](1221-split-a-string-in-balanced-strings/solution.md) | Easy | String, Greedy, Counting | Greedy cut whenever the running balance hits zero |
| 1232 | [Check If It Is a Straight Line](1232-check-if-it-is-a-straight-line/solution.md) | Easy | Array, Math, Geometry | Cross product against the first segment |
| 1252 | [Cells with Odd Values in a Matrix](1252-cells-with-odd-values-in-a-matrix/solution.md) | Easy | Array, Math, Simulation | Count odd rows and odd columns |
| 1260 | [Shift 2D Grid](1260-shift-2d-grid/solution.md) | Easy | Array, Matrix, Simulation | Index arithmetic on the flattened grid |
| 1266 | [Minimum Time Visiting All Points](1266-minimum-time-visiting-all-points/solution.md) | Easy | Array, Math, Geometry | Chebyshev distance between consecutive points |
| 1275 | [Find Winner on a Tic Tac Toe Game](1275-find-winner-on-a-tic-tac-toe-game/solution.md) | Easy | Array, Hash Table, Matrix, Simulation | Signed line counters (+1 for A, -1 for B) |
| 1281 | [Subtract the Product and Sum of Digits of an Integer](1281-subtract-the-product-and-sum-of-digits-of-an-integer/solution.md) | Easy | Math | Digit extraction with modulo and division |
| 1287 | [Element Appearing More Than 25% In Sorted Array](1287-element-appearing-more-than-25-in-sorted-array/solution.md) | Easy | Array | Compare each element with the one a quarter further on |
| 1290 | [Convert Binary Number in a Linked List to Integer](1290-convert-binary-number-in-a-linked-list-to-integer/solution.md) | Easy | Linked List, Math | Horner's rule while walking the list |
| 1295 | [Find Numbers with Even Number of Digits](1295-find-numbers-with-even-number-of-digits/solution.md) | Easy | Array, Math | Count digits by repeated division |
| 1299 | [Replace Elements with Greatest Element on Right Side](1299-replace-elements-with-greatest-element-on-right-side/solution.md) | Easy | Array | Right-to-left scan with a running maximum |
| 1304 | [Find N Unique Integers Sum up to Zero](1304-find-n-unique-integers-sum-up-to-zero/solution.md) | Easy | Array, Math | Symmetric pairs k and -k, plus 0 when n is odd |
| 1309 | [Decrypt String from Alphabet to Integer Mapping](1309-decrypt-string-from-alphabet-to-integer-mapping/solution.md) | Easy | String | Left-to-right scan, look two characters ahead for '#' |
| 1313 | [Decompress Run-Length Encoded List](1313-decompress-run-length-encoded-list/solution.md) | Easy | Array | Walk the (freq, val) pairs and expand each |
| 1317 | [Convert Integer to the Sum of Two No-Zero Integers](1317-convert-integer-to-the-sum-of-two-no-zero-integers/solution.md) | Easy | Math | Try a = 1, 2, ... and check both parts digit by digit |
| 1323 | [Maximum 69 Number](1323-maximum-69-number/solution.md) | Easy | Math, Greedy | Greedy: flip the most significant 6 |
| 1331 | [Rank Transform of an Array](1331-rank-transform-of-an-array/solution.md) | Easy | Array, Hash Table, Sorting | Sort distinct values, map value to rank |
| 1332 | [Remove Palindromic Subsequences](1332-remove-palindromic-subsequences/solution.md) | Easy | Two Pointers, String | Observation: answer is 1 if palindrome, else 2 |
| 1337 | [The K Weakest Rows in a Matrix](1337-the-k-weakest-rows-in-a-matrix/solution.md) | Easy | Array, Binary Search, Sorting, Heap (Priority Queue), Matrix | Binary search soldier counts, sort by (count, index) |
| 1342 | [Number of Steps to Reduce a Number to Zero](1342-number-of-steps-to-reduce-a-number-to-zero/solution.md) | Easy | Math, Bit Manipulation | Count bits: length plus ones minus one |
| 1346 | [Check If N and Its Double Exist](1346-check-if-n-and-its-double-exist/solution.md) | Easy | Array, Hash Table, Two Pointers, Binary Search, Sorting | Hash set of seen values, look up double and half |
| 1351 | [Count Negative Numbers in a Sorted Matrix](1351-count-negative-numbers-in-a-sorted-matrix/solution.md) | Easy | Array, Binary Search, Matrix | Staircase walk from the bottom-left corner |
| 1356 | [Sort Integers by The Number of 1 Bits](1356-sort-integers-by-the-number-of-1-bits/solution.md) | Easy | Array, Bit Manipulation, Sorting, Counting | Sort with a composite key (popcount, value) |
| 1360 | [Number of Days Between Two Dates](1360-number-of-days-between-two-dates/solution.md) | Easy | Math, String | Convert each date to a day count from a fixed epoch |
| 1365 | [How Many Numbers Are Smaller Than the Current Number](1365-how-many-numbers-are-smaller-than-the-current-number/solution.md) | Easy | Array, Hash Table, Sorting, Counting Sort | Counting array with prefix sums |
| 1370 | [Increasing Decreasing String](1370-increasing-decreasing-string/solution.md) | Easy | Hash Table, String, Counting | Letter counts swept up and down alternately |
| 1374 | [Generate a String With Characters That Have Odd Counts](1374-generate-a-string-with-characters-that-have-odd-counts/solution.md) | Easy | String | Parity case split: n of one letter, or n - 1 of one and 1 of another |
| 1379 | [Find a Corresponding Node of a Binary Tree in a Clone of That Tree](1379-find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree/solution.md) | Easy | Tree, Depth-First Search, Breadth-First Search, Binary Tree | Lockstep DFS over both trees, matching target by identity |
| 1380 | [Lucky Numbers in a Matrix](1380-lucky-numbers-in-a-matrix/solution.md) | Easy | Array, Matrix | Row minima and column maxima |
| 1385 | [Find the Distance Value Between Two Arrays](1385-find-the-distance-value-between-two-arrays/solution.md) | Easy | Array, Two Pointers, Binary Search, Sorting | Sorting and binary search |
| 1389 | [Create Target Array in the Given Order](1389-create-target-array-in-the-given-order/solution.md) | Easy | Array, Simulation | Simulate list insertions |
| 1394 | [Find Lucky Integer in an Array](1394-find-lucky-integer-in-an-array/solution.md) | Easy | Array, Hash Table, Counting | Frequency count |
| 1399 | [Count Largest Group](1399-count-largest-group/solution.md) | Easy | Hash Table, Math, Counting | Count group sizes by digit sum |
| 1403 | [Minimum Subsequence in Non-Increasing Order](1403-minimum-subsequence-in-non-increasing-order/solution.md) | Easy | Array, Greedy, Sorting | Sort descending, take largest until sum exceeds the rest |
| 1408 | [String Matching in an Array](1408-string-matching-in-an-array/solution.md) | Easy | Array, String, String Matching | Check every word against every longer word |
| 1413 | [Minimum Value to Get Positive Step by Step Sum](1413-minimum-value-to-get-positive-step-by-step-sum/solution.md) | Easy | Array, Prefix Sum | Minimum prefix sum |
| 1417 | [Reformat The String](1417-reformat-the-string/solution.md) | Easy | String | Split letters and digits, interleave starting with the larger group |
| 1422 | [Maximum Score After Splitting a String](1422-maximum-score-after-splitting-a-string/solution.md) | Easy | String, Prefix Sum | Slide the cut left to right, updating zeros-left and ones-right counts |
| 1431 | [Kids With the Greatest Number of Candies](1431-kids-with-the-greatest-number-of-candies/solution.md) | Easy | Array | Compare each value against the maximum |
| 1436 | [Destination City](1436-destination-city/solution.md) | Easy | Array, Hash Table, String | Hash set of starting cities; find the end city not in it |
| 1437 | [Check If All 1's Are at Least Length K Places Away](1437-check-if-all-1s-are-at-least-length-k-places-away/solution.md) | Easy | Array | One pass remembering the index of the previous 1 |
| 1446 | [Consecutive Characters](1446-consecutive-characters/solution.md) | Easy | String | Single pass tracking the current run length |
| 1450 | [Number of Students Doing Homework at a Given Time](1450-number-of-students-doing-homework-at-a-given-time/solution.md) | Easy | Array | Count intervals containing the query point |
| 1455 | [Check If a Word Occurs As a Prefix of Any Word in a Sentence](1455-check-if-a-word-occurs-as-a-prefix-of-any-word-in-a-sentence/solution.md) | Easy | Two Pointers, String, String Matching | Split into words and test prefixes |
| 1460 | [Make Two Arrays Equal by Reversing Subarrays](1460-make-two-arrays-equal-by-reversing-subarrays/solution.md) | Easy | Array, Hash Table, Sorting | Compare value counts |
| 1464 | [Maximum Product of Two Elements in an Array](1464-maximum-product-of-two-elements-in-an-array/solution.md) | Easy | Array, Sorting, Heap (Priority Queue) | One pass keeping the two largest values |
| 1470 | [Shuffle the Array](1470-shuffle-the-array/solution.md) | Easy | Array | Interleave the two halves by index |
| 1475 | [Final Prices With a Special Discount in a Shop](1475-final-prices-with-a-special-discount-in-a-shop/solution.md) | Easy | Array, Stack, Monotonic Stack | Monotonic stack of indexes waiting for a discount |
| 1480 | [Running Sum of 1d Array](1480-running-sum-of-1d-array/solution.md) | Easy | Array, Prefix Sum | In-place prefix sum |
| 1486 | [XOR Operation in an Array](1486-xor-operation-in-an-array/solution.md) | Easy | Math, Bit Manipulation | Simulate the XOR fold |
| 1491 | [Average Salary Excluding the Minimum and Maximum Salary](1491-average-salary-excluding-the-minimum-and-maximum-salary/solution.md) | Easy | Array, Sorting | One pass tracking sum, minimum and maximum |
| 1496 | [Path Crossing](1496-path-crossing/solution.md) | Easy | Hash Table, String | Simulate the walk with a hash set of visited points |
| 1502 | [Can Make Arithmetic Progression From Sequence](1502-can-make-arithmetic-progression-from-sequence/solution.md) | Easy | Array, Sorting | Sort, then check every gap equals the first |
| 1507 | [Reformat Date](1507-reformat-date/solution.md) | Easy | String | Split into parts and map the month name to its number |
| 1512 | [Number of Good Pairs](1512-number-of-good-pairs/solution.md) | Easy | Array, Hash Table, Math, Counting | Running count of earlier equal values |
| 1518 | [Water Bottles](1518-water-bottles/solution.md) | Easy | Math, Simulation | Simulate exchanges, carrying leftover empties |
| 1523 | [Count Odd Numbers in an Interval Range](1523-count-odd-numbers-in-an-interval-range/solution.md) | Easy | Math | Prefix count of odd numbers: (high + 1) / 2 - low / 2 |
| 1528 | [Shuffle String](1528-shuffle-string/solution.md) | Easy | Array, String | Write each character directly into its target index |
| 1534 | [Count Good Triplets](1534-count-good-triplets/solution.md) | Easy | Array, Enumeration | Brute-force enumeration with early pruning on the first pair |
| 1539 | [Kth Missing Positive Number](1539-kth-missing-positive-number/solution.md) | Easy | Array, Binary Search | Binary search on the count of missing numbers before each index |
| 1544 | [Make The String Great](1544-make-the-string-great/solution.md) | Easy | String, Stack | Stack that cancels a letter against its opposite case |
| 1550 | [Three Consecutive Odds](1550-three-consecutive-odds/solution.md) | Easy | Array | Single pass counting the current run of odd values |
| 1556 | [Thousand Separator](1556-thousand-separator/solution.md) | Easy | String | Cut the decimal string into groups of three from the right |
| 1560 | [Most Visited Sector in a Circular Track](1560-most-visited-sector-in-a-circular-track/solution.md) | Easy | Array, Simulation | Only the first and last sectors matter: full laps cancel out |
| 1566 | [Detect Pattern of Length M Repeated K or More Times](1566-detect-pattern-of-length-m-repeated-k-or-more-times/solution.md) | Easy | Array, Enumeration | Count a run of arr[i] == arr[i + m] reaching m * (k - 1) |
| 1572 | [Matrix Diagonal Sum](1572-matrix-diagonal-sum/solution.md) | Easy | Array, Matrix | Index arithmetic on both diagonals |
| 1576 | [Replace All ?'s to Avoid Consecutive Repeating Characters](1576-replace-all-s-to-avoid-consecutive-repeating-characters/solution.md) | Easy | String | Greedy left to right, picking one of 'a', 'b', 'c' unlike both neighbours |
| 1582 | [Special Positions in a Binary Matrix](1582-special-positions-in-a-binary-matrix/solution.md) | Easy | Array, Matrix | Precomputed row and column counts of ones |
| 1588 | [Sum of All Odd Length Subarrays](1588-sum-of-all-odd-length-subarrays/solution.md) | Easy | Array, Math, Prefix Sum | Count each element's odd-length subarrays (contribution) |
| 1592 | [Rearrange Spaces Between Words](1592-rearrange-spaces-between-words/solution.md) | Easy | String | Count spaces, divide evenly |
| 1598 | [Crawler Log Folder](1598-crawler-log-folder/solution.md) | Easy | Array, String, Stack | Depth counter as an implicit stack |
| 1603 | [Design Parking System](1603-design-parking-system/solution.md) | Easy | Design, Simulation, Counting | One free-slot counter per car type |
| 1608 | [Special Array With X Elements Greater Than or Equal X](1608-special-array-with-x-elements-greater-than-or-equal-x/solution.md) | Easy | Array, Binary Search, Sorting | Counting sort with values capped at n, suffix counts from n down |
| 1614 | [Maximum Nesting Depth of the Parentheses](1614-maximum-nesting-depth-of-the-parentheses/solution.md) | Easy | String, Stack, Bracket Sequences | Counter of open brackets in place of a stack |
| 1619 | [Mean of Array After Removing Some Elements](1619-mean-of-array-after-removing-some-elements/solution.md) | Easy | Array, Sorting | Sort, drop 5% at each end, average the rest |
| 1624 | [Largest Substring Between Two Equal Characters](1624-largest-substring-between-two-equal-characters/solution.md) | Easy | Hash Table, String | Remember the first index of each letter |
| 1629 | [Slowest Key](1629-slowest-key/solution.md) | Easy | Array, String | One pass tracking the longest duration |
| 1636 | [Sort Array by Increasing Frequency](1636-sort-array-by-increasing-frequency/solution.md) | Easy | Array, Hash Table, Sorting | Count frequencies, sort with a two-key comparator |
| 1637 | [Widest Vertical Area Between Two Points Containing No Points](1637-widest-vertical-area-between-two-points-containing-no-points/solution.md) | Easy | Array, Sorting | Sort x-coordinates, largest adjacent gap |
| 1640 | [Check Array Formation Through Concatenation](1640-check-array-formation-through-concatenation/solution.md) | Easy | Array, Hash Table | Hash map from first value to piece |
| 1646 | [Get Maximum in Generated Array](1646-get-maximum-in-generated-array/solution.md) | Easy | Array, Simulation | Simulate the recurrence and track the maximum |
| 1652 | [Defuse the Bomb](1652-defuse-the-bomb/solution.md) | Easy | Array, Sliding Window | Circular sliding window sum |
| 1656 | [Design an Ordered Stream](1656-design-an-ordered-stream/solution.md) | Easy | Array, Hash Table, Design, Data Stream | Array of slots with a moving pointer |
| 1662 | [Check If Two String Arrays are Equivalent](1662-check-if-two-string-arrays-are-equivalent/solution.md) | Easy | Array, String | Two pointers over the concatenations |
| 1668 | [Maximum Repeating Substring](1668-maximum-repeating-substring/solution.md) | Easy | String, Dynamic Programming, String Matching | Grow the repetition while it is still a substring |
| 1672 | [Richest Customer Wealth](1672-richest-customer-wealth/solution.md) | Easy | Array, Matrix | Row sums, keep the maximum |
| 1678 | [Goal Parser Interpretation](1678-goal-parser-interpretation/solution.md) | Easy | String | Single left-to-right scan over the tokens |
| 1684 | [Count the Number of Consistent Strings](1684-count-the-number-of-consistent-strings/solution.md) | Easy | Array, Hash Table, String, Bit Manipulation, Counting | Bitmask of allowed letters |
| 1688 | [Count of Matches in Tournament](1688-count-of-matches-in-tournament/solution.md) | Easy | Math, Simulation | Math: every match eliminates one team |
| 1694 | [Reformat Phone Number](1694-reformat-phone-number/solution.md) | Easy | String | Split into blocks of 3, handle the last 4 digits as 2+2 |
| 1700 | [Number of Students Unable to Eat Lunch](1700-number-of-students-unable-to-eat-lunch/solution.md) | Easy | Array, Stack, Queue, Simulation | Count preferences; stop at the first sandwich nobody wants |
| 1704 | [Determine if String Halves Are Alike](1704-determine-if-string-halves-are-alike/solution.md) | Easy | String, Counting | Count vowels with a single +1/-1 balance |
| 1710 | [Maximum Units on a Truck](1710-maximum-units-on-a-truck/solution.md) | Easy | Array, Greedy, Sorting | Greedy: sort by units per box, fill from the top |
| 1716 | [Calculate Money in Leetcode Bank](1716-calculate-money-in-leetcode-bank/solution.md) | Easy | Math | Closed-form sum of arithmetic series over full weeks and the remainder |
| 1720 | [Decode XORed Array](1720-decode-xored-array/solution.md) | Easy | Array, Bit Manipulation | XOR is its own inverse: rebuild each element from the previous one |
| 1725 | [Number Of Rectangles That Can Form The Largest Square](1725-number-of-rectangles-that-can-form-the-largest-square/solution.md) | Easy | Array | One pass tracking the maximum and its count |
| 1732 | [Find the Highest Altitude](1732-find-the-highest-altitude/solution.md) | Easy | Array, Prefix Sum | Running prefix sum with a maximum |
| 1736 | [Latest Time by Replacing Hidden Digits](1736-latest-time-by-replacing-hidden-digits/solution.md) | Easy | String, Greedy | Greedy digit by digit, largest digit that keeps a valid time |
| 1742 | [Maximum Number of Balls in a Box](1742-maximum-number-of-balls-in-a-box/solution.md) | Easy | Hash Table, Math, Counting | Count by digit sum |
| 1748 | [Sum of Unique Elements](1748-sum-of-unique-elements/solution.md) | Easy | Array, Hash Table, Counting | Frequency count |
| 1752 | [Check if Array Is Sorted and Rotated](1752-check-if-array-is-sorted-and-rotated/solution.md) | Easy | Array | Count descents around the circle |
| 1758 | [Minimum Changes To Make Alternating Binary String](1758-minimum-changes-to-make-alternating-binary-string/solution.md) | Easy | String | Count mismatches against one alternating pattern |
| 1763 | [Longest Nice Substring](1763-longest-nice-substring/solution.md) | Easy | Hash Table, String, Divide and Conquer, Bit Manipulation, Sliding Window | Divide and conquer on characters missing their other case |
| 1768 | [Merge Strings Alternately](1768-merge-strings-alternately/solution.md) | Easy | Two Pointers, String | Two pointers taking one character from each string in turn |
| 1773 | [Count Items Matching a Rule](1773-count-items-matching-a-rule/solution.md) | Easy | Array, String | Map the rule key to a column index and count |
| 1779 | [Find Nearest Point That Has the Same X or Y Coordinate](1779-find-nearest-point-that-has-the-same-x-or-y-coordinate/solution.md) | Easy | Array | Linear scan keeping the best index |
| 1784 | [Check if Binary String Has at Most One Segment of Ones](1784-check-if-binary-string-has-at-most-one-segment-of-ones/solution.md) | Easy | String | Look for the pattern "01" |
| 1790 | [Check if One String Swap Can Make Strings Equal](1790-check-if-one-string-swap-can-make-strings-equal/solution.md) | Easy | Hash Table, String, Counting | Collect mismatched positions |
| 1791 | [Find Center of Star Graph](1791-find-center-of-star-graph/solution.md) | Easy | Graph Theory | Common endpoint of two edges |
| 1796 | [Second Largest Digit in a String](1796-second-largest-digit-in-a-string/solution.md) | Easy | Hash Table, String | Track the top two distinct values |
| 1800 | [Maximum Ascending Subarray Sum](1800-maximum-ascending-subarray-sum/solution.md) | Easy | Array | One pass, reset the running sum on a non-increase |
| 1805 | [Number of Different Integers in a String](1805-number-of-different-integers-in-a-string/solution.md) | Easy | Hash Table, String | Split on letters, strip leading zeros, hash set |
| 1812 | [Determine Color of a Chessboard Square](1812-determine-color-of-a-chessboard-square/solution.md) | Easy | Math, String | Parity of file plus rank |
| 1816 | [Truncate Sentence](1816-truncate-sentence/solution.md) | Easy | Array, String | Count spaces until the k-th one |
| 1822 | [Sign of the Product of an Array](1822-sign-of-the-product-of-an-array/solution.md) | Easy | Array, Math | Track the sign only, never the product |
| 1827 | [Minimum Operations to Make the Array Increasing](1827-minimum-operations-to-make-the-array-increasing/solution.md) | Easy | Array, Greedy | Greedy: raise each element to just above its predecessor |
| 1832 | [Check if the Sentence Is Pangram](1832-check-if-the-sentence-is-pangram/solution.md) | Easy | Hash Table, String | 26-bit letter mask |
| 1837 | [Sum of Digits in Base K](1837-sum-of-digits-in-base-k/solution.md) | Easy | Math | Repeated division by the base |
| 1844 | [Replace All Digits with Characters](1844-replace-all-digits-with-characters/solution.md) | Easy | String | Simulation: shift the previous letter by the digit |
| 1848 | [Minimum Distance to the Target Element](1848-minimum-distance-to-the-target-element/solution.md) | Easy | Array | Expand outwards from start until the target is hit |
| 1854 | [Maximum Population Year](1854-maximum-population-year/solution.md) | Easy | Array, Counting, Prefix Sum | Difference array over years |
| 1859 | [Sorting the Sentence](1859-sorting-the-sentence/solution.md) | Easy | String, Sorting, Bubble Sort | Place words by their index digit |
| 1863 | [Sum of All Subset XOR Totals](1863-sum-of-all-subset-xor-totals/solution.md) | Easy | Array, Math, Backtracking, Bit Manipulation, Combinatorics, Enumeration | Bitwise OR times 2^(n-1) |
| 1869 | [Longer Contiguous Segments of Ones than Zeros](1869-longer-contiguous-segments-of-ones-than-zeros/solution.md) | Easy | String | One pass tracking the current run length |
| 1876 | [Substrings of Size Three with Distinct Characters](1876-substrings-of-size-three-with-distinct-characters/solution.md) | Easy | Hash Table, String, Sliding Window, Counting | Fixed-size sliding window |
| 1880 | [Check if Word Equals Summation of Two Words](1880-check-if-word-equals-summation-of-two-words/solution.md) | Easy | String | Read each word as a base-10 number (Horner's rule) |
| 1886 | [Determine Whether Matrix Can Be Obtained By Rotation](1886-determine-whether-matrix-can-be-obtained-by-rotation/solution.md) | Easy | Array, Matrix | Compare all four rotations through index formulas in one pass |
| 1893 | [Check if All the Integers in a Range Are Covered](1893-check-if-all-the-integers-in-a-range-are-covered/solution.md) | Easy | Array, Hash Table, Prefix Sum | Difference array with a running prefix sum |
| 1897 | [Redistribute Characters to Make All Strings Equal](1897-redistribute-characters-to-make-all-strings-equal/solution.md) | Easy | Hash Table, String, Counting | Count letters, check divisibility by the word count |
| 1903 | [Largest Odd Number in String](1903-largest-odd-number-in-string/solution.md) | Easy | Math, String, Greedy | Scan from the right for the last odd digit |
| 1909 | [Remove One Element to Make the Array Strictly Increasing](1909-remove-one-element-to-make-the-array-strictly-increasing/solution.md) | Easy | Array | One pass, decide which side of the first drop to remove |
| 1913 | [Maximum Product Difference Between Two Pairs](1913-maximum-product-difference-between-two-pairs/solution.md) | Easy | Array, Sorting, Quicksort | One pass tracking the two largest and two smallest |
| 1920 | [Build Array from Permutation](1920-build-array-from-permutation/solution.md) | Easy | Array, Simulation | In-place encoding of two values per slot |
| 1925 | [Count Square Sum Triples](1925-count-square-sum-triples/solution.md) | Easy | Math, Enumeration | Enumerate (a, b) and test c with an integer square root |
| 1929 | [Concatenation of Array](1929-concatenation-of-array/solution.md) | Easy | Array, Simulation | Fill ans[i] and ans[i + n] in one pass |
| 1935 | [Maximum Number of Words You Can Type](1935-maximum-number-of-words-you-can-type/solution.md) | Easy | Hash Table, String | Set of broken letters, check each word |
| 1941 | [Check if All Characters Have Equal Number of Occurrences](1941-check-if-all-characters-have-equal-number-of-occurrences/solution.md) | Easy | Hash Table, String, Counting | Count letters, then check the non-zero counts are all equal |
| 1945 | [Sum of Digits of String After Convert](1945-sum-of-digits-of-string-after-convert/solution.md) | Easy | String, Simulation | Simulation with digit sums, skipping the long digit string |
| 1952 | [Three Divisors](1952-three-divisors/solution.md) | Easy | Math, Enumeration, Number Theory, Prime Factorization, Sieve Theory | Square of a prime check |
| 1957 | [Delete Characters to Make Fancy String](1957-delete-characters-to-make-fancy-string/solution.md) | Easy | String | Greedy one-pass build, compare with last two kept |
| 1961 | [Check If String Is a Prefix of Array](1961-check-if-string-is-a-prefix-of-array/solution.md) | Easy | Array, Two Pointers, String | Match words one by one with a position pointer |
| 1967 | [Number of Strings That Appear as Substrings in Word](1967-number-of-strings-that-appear-as-substrings-in-word/solution.md) | Easy | Array, String | Substring search for each pattern |
| 1971 | [Find if Path Exists in Graph](1971-find-if-path-exists-in-graph/solution.md) | Easy | Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Union-Find connectivity |
| 1974 | [Minimum Time to Type Word Using Special Typewriter](1974-minimum-time-to-type-word-using-special-typewriter/solution.md) | Easy | String, Greedy | Greedy: shorter arc on a circle of 26 letters |
| 1979 | [Find Greatest Common Divisor of Array](1979-find-greatest-common-divisor-of-array/solution.md) | Easy | Array, Math, Number Theory, Euclidean Algorithm, Greatest Common Divisor | Euclid's algorithm on the minimum and maximum |
| 1984 | [Minimum Difference Between Highest and Lowest of K Scores](1984-minimum-difference-between-highest-and-lowest-of-k-scores/solution.md) | Easy | Array, Sliding Window, Sorting | Sort, then slide a window of k consecutive values |
| 1991 | [Find the Middle Index in Array](1991-find-the-middle-index-in-array/solution.md) | Easy | Array, Prefix Sum | Running prefix sum compared with total minus prefix |
| 1995 | [Count Special Quadruplets](1995-count-special-quadruplets/solution.md) | Easy | Array, Hash Table, Enumeration | Meet in the middle: count d - c, match a + b |
| 2000 | [Reverse Prefix of Word](2000-reverse-prefix-of-word/solution.md) | Easy | Two Pointers, String, Stack | Find first occurrence, reverse the prefix |
| 2006 | [Count Number of Pairs With Absolute Difference K](2006-count-number-of-pairs-with-absolute-difference-k/solution.md) | Easy | Array, Hash Table, Counting | Hash map counting of value plus and minus k |
| 2011 | [Final Value of Variable After Performing Operations](2011-final-value-of-variable-after-performing-operations/solution.md) | Easy | Array, String, Simulation | Simulation by the middle character |
| 2016 | [Maximum Difference Between Increasing Elements](2016-maximum-difference-between-increasing-elements/solution.md) | Easy | Array | One pass keeping the running minimum |
| 2022 | [Convert 1D Array Into 2D Array](2022-convert-1d-array-into-2d-array/solution.md) | Easy | Array, Matrix, Simulation | Size check, then slice row by row (index r * n + c) |
| 2027 | [Minimum Moves to Convert String](2027-minimum-moves-to-convert-string/solution.md) | Easy | String, Greedy | Greedy: start a 3-wide move at the leftmost remaining X |
| 2032 | [Two Out of Three](2032-two-out-of-three/solution.md) | Easy | Array, Hash Table, Bit Manipulation | Bitmask of source arrays per value |
| 2037 | [Minimum Number of Moves to Seat Everyone](2037-minimum-number-of-moves-to-seat-everyone/solution.md) | Easy | Array, Greedy, Sorting, Counting Sort | Sort both and pair in order |
| 2042 | [Check if Numbers Are Ascending in a Sentence](2042-check-if-numbers-are-ascending-in-a-sentence/solution.md) | Easy | String | Split into tokens and track the previous number |
| 2047 | [Number of Valid Words in a Sentence](2047-number-of-valid-words-in-a-sentence/solution.md) | Easy | String | Split into tokens and validate each with one scan |
| 2053 | [Kth Distinct String in an Array](2053-kth-distinct-string-in-an-array/solution.md) | Easy | Array, Hash Table, String, Counting | Count occurrences, then scan in order |
| 2057 | [Smallest Index With Equal Value](2057-smallest-index-with-equal-value/solution.md) | Easy | Array | Linear scan with a modulo check |
| 2062 | [Count Vowel Substrings of a String](2062-count-vowel-substrings-of-a-string/solution.md) | Easy | Hash Table, String | One pass tracking the last index of each vowel and of the last consonant |
| 2068 | [Check Whether Two Strings are Almost Equivalent](2068-check-whether-two-strings-are-almost-equivalent/solution.md) | Easy | Hash Table, String, Counting | One 26-slot array of count differences |
| 2073 | [Time Needed to Buy Tickets](2073-time-needed-to-buy-tickets/solution.md) | Easy | Array, Queue, Simulation | Count each person's purchases before person k finishes, in one pass |
| 2078 | [Two Furthest Houses With Different Colors](2078-two-furthest-houses-with-different-colors/solution.md) | Easy | Array, Greedy | Greedy: pair each house with the first or last house |
| 2085 | [Count Common Words With One Occurrence](2085-count-common-words-with-one-occurrence/solution.md) | Easy | Array, Hash Table, String, Counting | Two frequency maps |
| 2089 | [Find Target Indices After Sorting Array](2089-find-target-indices-after-sorting-array/solution.md) | Easy | Array, Binary Search, Sorting | Counting smaller and equal values instead of sorting |
| 2094 | [Finding 3-Digit Even Numbers](2094-finding-3-digit-even-numbers/solution.md) | Easy | Array, Hash Table, Recursion, Sorting, Enumeration | Enumerate the 450 candidates and check digit counts |
| 2099 | [Find Subsequence of Length K With the Largest Sum](2099-find-subsequence-of-length-k-with-the-largest-sum/solution.md) | Easy | Array, Hash Table, Sorting, Heap (Priority Queue) | Pick the k largest by index, then restore original order |
| 2103 | [Rings and Rods](2103-rings-and-rods/solution.md) | Easy | Hash Table, String | Colour bitmask per rod |
| 2108 | [Find First Palindromic String in the Array](2108-find-first-palindromic-string-in-the-array/solution.md) | Easy | Array, Two Pointers, String | Two-pointer palindrome check |
| 2114 | [Maximum Number of Words Found in Sentences](2114-maximum-number-of-words-found-in-sentences/solution.md) | Easy | Array, String | Count spaces per sentence |
| 2119 | [A Number After a Double Reversal](2119-a-number-after-a-double-reversal/solution.md) | Easy | Math | Trailing-zero check |
| 2124 | [Check if All A's Appears Before All B's](2124-check-if-all-as-appears-before-all-bs/solution.md) | Easy | String | Look for the pattern "ba" |
| 2129 | [Capitalize the Title](2129-capitalize-the-title/solution.md) | Easy | String | Split, normalise case per word, join |
| 2133 | [Check if Every Row and Column Contains All Numbers](2133-check-if-every-row-and-column-contains-all-numbers/solution.md) | Easy | Array, Hash Table, Matrix | Seen-array per row and column |
| 2138 | [Divide a String Into Groups of Size k](2138-divide-a-string-into-groups-of-size-k/solution.md) | Easy | String, Simulation | Chunk by k, pad the last chunk |
| 2144 | [Minimum Cost of Buying Candies With Discount](2144-minimum-cost-of-buying-candies-with-discount/solution.md) | Easy | Array, Greedy, Sorting | Sort descending, every third item is free |
| 2148 | [Count Elements With Strictly Smaller and Greater Elements](2148-count-elements-with-strictly-smaller-and-greater-elements/solution.md) | Easy | Array, Sorting, Counting | Count values strictly between the minimum and maximum |
| 2154 | [Keep Multiplying Found Values by Two](2154-keep-multiplying-found-values-by-two/solution.md) | Easy | Array, Hash Table, Sorting, Simulation | Hash set lookup while doubling |
| 2160 | [Minimum Sum of Four Digit Number After Splitting Digits](2160-minimum-sum-of-four-digit-number-after-splitting-digits/solution.md) | Easy | Math, Greedy, Sorting | Sort digits, smallest two in the tens places |
| 2164 | [Sort Even and Odd Indices Independently](2164-sort-even-and-odd-indices-independently/solution.md) | Easy | Array, Sorting | Split by index parity, sort, interleave |
| 2169 | [Count Operations to Obtain Zero](2169-count-operations-to-obtain-zero/solution.md) | Easy | Math, Simulation | Euclid-style division instead of repeated subtraction |
| 2176 | [Count Equal and Divisible Pairs in an Array](2176-count-equal-and-divisible-pairs-in-an-array/solution.md) | Easy | Array | Check every pair |
| 2180 | [Count Integers With Even Digit Sum](2180-count-integers-with-even-digit-sum/solution.md) | Easy | Math, Simulation | Simulate: sum the digits of every number |
| 2185 | [Counting Words With a Given Prefix](2185-counting-words-with-a-given-prefix/solution.md) | Easy | Array, String, String Matching | Check each word's prefix directly |
| 2190 | [Most Frequent Number Following Key In an Array](2190-most-frequent-number-following-key-in-an-array/solution.md) | Easy | Array, Hash Table, Counting | Count the successors of key with a hash map |
| 2194 | [Cells in a Range on an Excel Sheet](2194-cells-in-a-range-on-an-excel-sheet/solution.md) | Easy | String | Nested loops over column and row characters |
| 2200 | [Find All K-Distant Indices in an Array](2200-find-all-k-distant-indices-in-an-array/solution.md) | Easy | Array, Two Pointers | Merge the windows around each key with a moving pointer |
| 2206 | [Divide Array Into Equal Pairs](2206-divide-array-into-equal-pairs/solution.md) | Easy | Array, Hash Table, Bit Manipulation, Counting | Counting: every value must occur an even number of times |
| 2210 | [Count Hills and Valleys in an Array](2210-count-hills-and-valleys-in-an-array/solution.md) | Easy | Array | One pass, comparing each run of equal values with its neighbours |
| 2215 | [Find the Difference of Two Arrays](2215-find-the-difference-of-two-arrays/solution.md) | Easy | Array, Hash Table | Hash sets |
| 2220 | [Minimum Bit Flips to Convert Number](2220-minimum-bit-flips-to-convert-number/solution.md) | Easy | Bit Manipulation | XOR then count set bits |
| 2224 | [Minimum Number of Operations to Convert Time](2224-minimum-number-of-operations-to-convert-time/solution.md) | Easy | String, Greedy | Greedy with the largest step first |
| 2231 | [Largest Number After Digit Swaps by Parity](2231-largest-number-after-digit-swaps-by-parity/solution.md) | Easy | Sorting, Heap (Priority Queue) | Sort each parity's digits descending and refill their positions |
| 2235 | [Add Two Integers](2235-add-two-integers/solution.md) | Easy | Math | Direct arithmetic |
| 2236 | [Root Equals Sum of Children](2236-root-equals-sum-of-children/solution.md) | Easy | Tree, Binary Tree | Direct comparison of the root with its two children |
| 2239 | [Find Closest Number to Zero](2239-find-closest-number-to-zero/solution.md) | Easy | Array | Single pass keeping the best by (absolute value, then larger value) |
| 2243 | [Calculate Digit Sum of a String](2243-calculate-digit-sum-of-a-string/solution.md) | Easy | String, Simulation | Simulate rounds of grouping and summing digits |
| 2248 | [Intersection of Multiple Arrays](2248-intersection-of-multiple-arrays/solution.md) | Easy | Array, Hash Table, Sorting, Counting | Count occurrences over all arrays; keep values seen in every array |
| 2255 | [Count Prefixes of a Given String](2255-count-prefixes-of-a-given-string/solution.md) | Easy | Array, String | Check each word with a prefix test |
| 2259 | [Remove Digit From Number to Maximize Result](2259-remove-digit-from-number-to-maximize-result/solution.md) | Easy | String, Greedy, Enumeration | Greedy: first occurrence followed by a larger digit, else the last one |
| 2264 | [Largest 3-Same-Digit Number in String](2264-largest-3-same-digit-number-in-string/solution.md) | Easy | String | Scan every window of three characters |
| 2269 | [Find the K-Beauty of a Number](2269-find-the-k-beauty-of-a-number/solution.md) | Easy | Math, String, Sliding Window | Fixed-size window over the decimal digits |
| 2273 | [Find Resultant Array After Removing Anagrams](2273-find-resultant-array-after-removing-anagrams/solution.md) | Easy | Array, Hash Table, String, Sorting | Compare sorted-letter keys with the last kept word |
| 2278 | [Percentage of Letter in String](2278-percentage-of-letter-in-string/solution.md) | Easy | String | Count then integer division |
| 2283 | [Check if Number Has Equal Digit Count and Digit Value](2283-check-if-number-has-equal-digit-count-and-digit-value/solution.md) | Easy | Hash Table, String, Counting | Digit frequency array compared position by position |
| 2287 | [Rearrange Characters to Make Target String](2287-rearrange-characters-to-make-target-string/solution.md) | Easy | Hash Table, String, Counting | Letter counts, minimum ratio over needed letters |
| 2293 | [Min Max Game](2293-min-max-game/solution.md) | Easy | Array, Simulation | In-place round-by-round simulation |
| 2299 | [Strong Password Checker II](2299-strong-password-checker-ii/solution.md) | Easy | String | Single scan with category flags |
| 2303 | [Calculate Amount Paid in Taxes](2303-calculate-amount-paid-in-taxes/solution.md) | Easy | Array, Simulation | Walk the brackets, taxing each slice of income |
| 2309 | [Greatest English Letter in Upper and Lower Case](2309-greatest-english-letter-in-upper-and-lower-case/solution.md) | Easy | Hash Table, String, Enumeration | Character set, scan letters from Z down |
| 2315 | [Count Asterisks](2315-count-asterisks/solution.md) | Easy | String | Single scan with an inside-pair flag |
| 2319 | [Check if Matrix Is X-Matrix](2319-check-if-matrix-is-x-matrix/solution.md) | Easy | Array, Matrix | Cell-by-cell diagonal check |
| 2325 | [Decode the Message](2325-decode-the-message/solution.md) | Easy | Hash Table, String | Hash map built from first occurrences |
| 2331 | [Evaluate Boolean Binary Tree](2331-evaluate-boolean-binary-tree/solution.md) | Easy | Tree, Depth-First Search, Binary Tree | Post-order DFS |
| 2335 | [Minimum Amount of Time to Fill Cups](2335-minimum-amount-of-time-to-fill-cups/solution.md) | Easy | Array, Greedy, Sorting, Heap (Priority Queue) | Greedy lower bound: max(largest, ceil(sum / 2)) |
| 2341 | [Maximum Number of Pairs in Array](2341-maximum-number-of-pairs-in-array/solution.md) | Easy | Array, Hash Table, Counting | Count occurrences, pairs = sum of count / 2 |
| 2347 | [Best Poker Hand](2347-best-poker-hand/solution.md) | Easy | Array, Hash Table, Counting | Check suits, then the highest rank count |
| 2351 | [First Letter to Appear Twice](2351-first-letter-to-appear-twice/solution.md) | Easy | Hash Table, String, Bit Manipulation, Counting | Seen-set as a 26-bit mask |
| 2357 | [Make Array Zero by Subtracting Equal Amounts](2357-make-array-zero-by-subtracting-equal-amounts/solution.md) | Easy | Array, Hash Table, Greedy, Sorting, Heap (Priority Queue), Simulation | Count distinct positive values |
| 2363 | [Merge Similar Items](2363-merge-similar-items/solution.md) | Easy | Array, Hash Table, Sorting, Ordered Set | Counting array indexed by value |
| 2367 | [Number of Arithmetic Triplets](2367-number-of-arithmetic-triplets/solution.md) | Easy | Array, Hash Table, Two Pointers, Enumeration | Hash set lookup of x - diff and x - 2*diff |
| 2373 | [Largest Local Values in a Matrix](2373-largest-local-values-in-a-matrix/solution.md) | Easy | Array, Matrix | Scan every 3x3 window |
| 2379 | [Minimum Recolors to Get K Consecutive Black Blocks](2379-minimum-recolors-to-get-k-consecutive-black-blocks/solution.md) | Easy | String, Sliding Window | Fixed-size sliding window counting white blocks |
| 2383 | [Minimum Hours of Training to Win a Competition](2383-minimum-hours-of-training-to-win-a-competition/solution.md) | Easy | Array, Greedy | Greedy: energy from the total, experience topped up just in time |
| 2389 | [Longest Subsequence With Limited Sum](2389-longest-subsequence-with-limited-sum/solution.md) | Easy | Array, Binary Search, Greedy, Sorting, Prefix Sum | Sort, prefix sums, upper-bound binary search |
| 2395 | [Find Subarrays With Equal Sum](2395-find-subarrays-with-equal-sum/solution.md) | Easy | Array, Hash Table | Hash set of adjacent pair sums |
| 2399 | [Check Distances Between Same Letters](2399-check-distances-between-same-letters/solution.md) | Easy | Array, Hash Table, String | Remember each letter's first index |
| 2404 | [Most Frequent Even Element](2404-most-frequent-even-element/solution.md) | Easy | Array, Hash Table, Counting | Counting with a hash map, ties to the smallest |
| 2409 | [Count Days Spent Together](2409-count-days-spent-together/solution.md) | Easy | Math, String | Convert dates to day-of-year, intersect ranges |
| 2413 | [Smallest Even Multiple](2413-smallest-even-multiple/solution.md) | Easy | Math, Number Theory | Parity check (lcm with 2) |
| 2418 | [Sort the People](2418-sort-the-people/solution.md) | Easy | Array, Hash Table, String, Sorting | Sort indexes by height in descending order |
| 2423 | [Remove Letter To Equalize Frequency](2423-remove-letter-to-equalize-frequency/solution.md) | Easy | Hash Table, String, Counting | Count letters, then try removing each letter once |
| 2427 | [Number of Common Factors](2427-number-of-common-factors/solution.md) | Easy | Math, Enumeration, Number Theory, Euclidean Algorithm, Greatest Common Divisor | Count divisors of the GCD up to its square root |
| 2432 | [The Employee That Worked on the Longest Task](2432-the-employee-that-worked-on-the-longest-task/solution.md) | Easy | Array | One pass tracking the previous end time |
| 2437 | [Number of Valid Clock Times](2437-number-of-valid-clock-times/solution.md) | Easy | String, Enumeration | Count matching hours and minutes separately, then multiply |
| 2441 | [Largest Positive Integer That Exists With Its Negative](2441-largest-positive-integer-that-exists-with-its-negative/solution.md) | Easy | Array, Hash Table, Two Pointers, Sorting | Hash set lookup |
| 2446 | [Determine if Two Events Have Conflict](2446-determine-if-two-events-have-conflict/solution.md) | Easy | Array, String | Interval overlap via string comparison |
| 2451 | [Odd String Difference](2451-odd-string-difference/solution.md) | Easy | Array, Hash Table, String | Difference arrays as hash keys, find the unique one |
| 2455 | [Average Value of Even Numbers That Are Divisible by Three](2455-average-value-of-even-numbers-that-are-divisible-by-three/solution.md) | Easy | Array, Math | Filter multiples of 6 and average |
| 2460 | [Apply Operations to an Array](2460-apply-operations-to-an-array/solution.md) | Easy | Array, Two Pointers, Simulation | Simulation then stable zero compaction |
| 2465 | [Number of Distinct Averages](2465-number-of-distinct-averages/solution.md) | Easy | Array, Hash Table, Two Pointers, Sorting | Sort, pair ends with two pointers, set of sums |
| 2469 | [Convert the Temperature](2469-convert-the-temperature/solution.md) | Easy | Math | Direct formulas |
| 2475 | [Number of Unequal Triplets in Array](2475-number-of-unequal-triplets-in-array/solution.md) | Easy | Array, Hash Table, Sorting | Count values, then before x group x after for each group |
| 2481 | [Minimum Cuts to Divide a Circle](2481-minimum-cuts-to-divide-a-circle/solution.md) | Easy | Math, Geometry | Parity case analysis: diameters for even n, radii for odd n |
| 2485 | [Find the Pivot Integer](2485-find-the-pivot-integer/solution.md) | Easy | Math, Prefix Sum | Algebra: the pivot is the square root of n(n+1)/2 |
| 2490 | [Circular Sentence](2490-circular-sentence/solution.md) | Easy | String | Check characters around each space |
| 2496 | [Maximum Value of a String in an Array](2496-maximum-value-of-a-string-in-an-array/solution.md) | Easy | Array, String | Direct evaluation |
| 2500 | [Delete Greatest Value in Each Row](2500-delete-greatest-value-in-each-row/solution.md) | Easy | Array, Sorting, Heap (Priority Queue), Matrix, Simulation | Sort each row, sum column maxima |
| 2506 | [Count Pairs Of Similar Strings](2506-count-pairs-of-similar-strings/solution.md) | Easy | Array, Hash Table, String, Bit Manipulation, Counting | Bitmask of letters + counting equal masks |
| 2511 | [Maximum Enemy Forts That Can Be Captured](2511-maximum-enemy-forts-that-can-be-captured/solution.md) | Easy | Array, Two Pointers | One pass remembering the last non-zero cell |
| 2515 | [Shortest Distance to Target String in a Circular Array](2515-shortest-distance-to-target-string-in-a-circular-array/solution.md) | Easy | Array, String | Linear scan with circular distance min(d, n - d) |
| 2520 | [Count the Digits That Divide a Number](2520-count-the-digits-that-divide-a-number/solution.md) | Easy | Math | Peel digits with % 10 and test divisibility |
| 2525 | [Categorize Box According to Criteria](2525-categorize-box-according-to-criteria/solution.md) | Easy | Math | Two boolean flags, 64-bit volume |
| 2529 | [Maximum Count of Positive Integer and Negative Integer](2529-maximum-count-of-positive-integer-and-negative-integer/solution.md) | Easy | Array, Binary Search, Counting | Two lower-bound binary searches (for 0 and for 1) |
| 2535 | [Difference Between Element Sum and Digit Sum of an Array](2535-difference-between-element-sum-and-digit-sum-of-an-array/solution.md) | Easy | Array, Math | Digit extraction with % 10 and / 10 |
| 2540 | [Minimum Common Value](2540-minimum-common-value/solution.md) | Easy | Array, Hash Table, Two Pointers, Binary Search | Two pointers on sorted arrays |
| 2544 | [Alternating Digit Sum](2544-alternating-digit-sum/solution.md) | Easy | Math | Digit extraction with an alternating sign |
| 2549 | [Count Distinct Numbers on Board](2549-count-distinct-numbers-on-board/solution.md) | Easy | Array, Hash Table, Math, Simulation | Math: x - 1 always divides x mod (x - 1) = 1 |
| 2553 | [Separate the Digits in an Array](2553-separate-the-digits-in-an-array/solution.md) | Easy | Array, Simulation | Simulation: digits via decimal string |
| 2558 | [Take Gifts From the Richest Pile](2558-take-gifts-from-the-richest-pile/solution.md) | Easy | Array, Heap (Priority Queue), Simulation | Max-heap simulation |
| 2562 | [Find the Array Concatenation Value](2562-find-the-array-concatenation-value/solution.md) | Easy | Array, Two Pointers, Simulation | Two pointers from both ends |
| 2566 | [Maximum Difference by Remapping a Digit](2566-maximum-difference-by-remapping-a-digit/solution.md) | Easy | Math, Greedy | Greedy: change the most significant digit that can still change |
| 2570 | [Merge Two 2D Arrays by Summing Values](2570-merge-two-2d-arrays-by-summing-values/solution.md) | Easy | Array, Hash Table, Two Pointers | Two pointers merge of sorted lists |
| 2574 | [Left and Right Sum Differences](2574-left-and-right-sum-differences/solution.md) | Easy | Array, Prefix Sum | Running left sum and remaining right sum |
| 2578 | [Split With Minimum Sum](2578-split-with-minimum-sum/solution.md) | Easy | Math, Greedy, Sorting | Sort digits and deal them alternately |
| 2582 | [Pass the Pillow](2582-pass-the-pillow/solution.md) | Easy | Math, Simulation | Divide time into sweeps of length n - 1 |
| 2586 | [Count the Number of Vowel Strings in Range](2586-count-the-number-of-vowel-strings-in-range/solution.md) | Easy | Array, String, Counting | Linear scan checking first and last character |
| 2591 | [Distribute Money to Maximum Children](2591-distribute-money-to-maximum-children/solution.md) | Easy | Math, Greedy | Greedy: give 1 each, then 7 more, fix two corner cases |
| 2595 | [Number of Even and Odd Bits](2595-number-of-even-and-odd-bits/solution.md) | Easy | Bit Manipulation | Bit scan with index parity |
| 2600 | [K Items With the Maximum Sum](2600-k-items-with-the-maximum-sum/solution.md) | Easy | Math, Greedy | Greedy: ones, then zeros, then minus ones |
| 2605 | [Form Smallest Number From Two Digit Arrays](2605-form-smallest-number-from-two-digit-arrays/solution.md) | Easy | Array, Hash Table, Enumeration | Common digit if any, otherwise the two minimum digits |
| 2609 | [Find the Longest Balanced Substring of a Binary String](2609-find-the-longest-balanced-substring-of-a-binary-string/solution.md) | Easy | String | Scan runs of zeros followed by ones |
| 2614 | [Prime In Diagonal](2614-prime-in-diagonal/solution.md) | Easy | Array, Math, Matrix, Number Theory | Trial division on both diagonals |
| 2639 | [Find the Width of Columns of a Grid](2639-find-the-width-of-columns-of-a-grid/solution.md) | Easy | Array, Matrix | Column-wise maximum of string lengths |
| 2643 | [Row With Maximum Ones](2643-row-with-maximum-ones/solution.md) | Easy | Array, Matrix | Count ones per row, keep the first maximum |
| 2644 | [Find the Maximum Divisibility Score](2644-find-the-maximum-divisibility-score/solution.md) | Easy | Array | Brute-force count per divisor with tie-break |
| 2651 | [Calculate Delayed Arrival Time](2651-calculate-delayed-arrival-time/solution.md) | Easy | Math | Modulo 24 arithmetic |
| 2652 | [Sum Multiples](2652-sum-multiples/solution.md) | Easy | Math | Inclusion-exclusion with arithmetic series |
| 2656 | [Maximum Sum With Exactly K Elements](2656-maximum-sum-with-exactly-k-elements/solution.md) | Easy | Array, Greedy | Greedy: always take the maximum (arithmetic series) |
| 2660 | [Determine the Winner of a Bowling Game](2660-determine-the-winner-of-a-bowling-game/solution.md) | Easy | Array, Simulation | Simulation with a look-back of two turns |
| 2670 | [Find the Distinct Difference Array](2670-find-the-distinct-difference-array/solution.md) | Easy | Array, Hash Table | Prefix and suffix distinct counts with sets |
| 2678 | [Number of Senior Citizens](2678-number-of-senior-citizens/solution.md) | Easy | Array, String | Parse fixed-position digits |
| 2682 | [Find the Losers of the Circular Game](2682-find-the-losers-of-the-circular-game/solution.md) | Easy | Array, Hash Table, Simulation | Simulation with a visited array |
| 2696 | [Minimum String Length After Removing Substrings](2696-minimum-string-length-after-removing-substrings/solution.md) | Easy | String, Stack, Simulation | Stack cancels matching pairs |
| 2697 | [Lexicographically Smallest Palindrome](2697-lexicographically-smallest-palindrome/solution.md) | Easy | Two Pointers, String, Greedy | Two pointers, keep the smaller letter of each pair |
| 2706 | [Buy Two Chocolates](2706-buy-two-chocolates/solution.md) | Easy | Array, Greedy, Sorting | One pass for the two smallest values |
| 2710 | [Remove Trailing Zeros From a String](2710-remove-trailing-zeros-from-a-string/solution.md) | Easy | String | Scan from the end past the zeros |
| 2716 | [Minimize String Length](2716-minimize-string-length/solution.md) | Easy | Hash Table, String | Count distinct characters with a set |
| 2717 | [Semi-Ordered Permutation](2717-semi-ordered-permutation/solution.md) | Easy | Array, Simulation | Find positions of 1 and n; subtract one swap when they cross |
| 2729 | [Check if The Number is Fascinating](2729-check-if-the-number-is-fascinating/solution.md) | Easy | Hash Table, Math | Concatenate n, 2n, 3n and check the digits 1-9 appear once |
| 2733 | [Neither Minimum nor Maximum](2733-neither-minimum-nor-maximum/solution.md) | Easy | Array, Sorting | Median of the first three elements |
| 2739 | [Total Distance Traveled](2739-total-distance-traveled/solution.md) | Easy | Math, Simulation | Simulate in steps of five litres |
| 2744 | [Find Maximum Number of String Pairs](2744-find-maximum-number-of-string-pairs/solution.md) | Easy | Array, Hash Table, String, Simulation | Hash set of words seen, look up each reversal |
| 2748 | [Number of Beautiful Pairs](2748-number-of-beautiful-pairs/solution.md) | Easy | Array, Hash Table, Math, Counting, Number Theory | Count leading digits seen so far, check gcd against the last digit |
| 2760 | [Longest Even Odd Subarray With Threshold](2760-longest-even-odd-subarray-with-threshold/solution.md) | Easy | Array, Sliding Window | One pass tracking the valid run ending here |
| 2765 | [Longest Alternating Subarray](2765-longest-alternating-subarray/solution.md) | Easy | Array, Enumeration | Linear scan over maximal +1/-1 runs |
| 2769 | [Find the Maximum Achievable Number](2769-find-the-maximum-achievable-number/solution.md) | Easy | Math | Math: the gap closes by 2 per step |
| 2778 | [Sum of Squares of Special Elements](2778-sum-of-squares-of-special-elements/solution.md) | Easy | Array, Enumeration | Enumerate the divisors of n |
| 2784 | [Check if Array is Good](2784-check-if-array-is-good/solution.md) | Easy | Array, Hash Table, Sorting | Counting with the length fixing the maximum |
| 2788 | [Split Strings by Separator](2788-split-strings-by-separator/solution.md) | Easy | Array, String | Split each string and drop empty pieces |
| 2798 | [Number of Employees Who Met the Target](2798-number-of-employees-who-met-the-target/solution.md) | Easy | Array | Single pass count |
| 2806 | [Account Balance After Rounded Purchase](2806-account-balance-after-rounded-purchase/solution.md) | Easy | Math | Round half up to a multiple of 10 with integer division |
| 2810 | [Faulty Keyboard](2810-faulty-keyboard/solution.md) | Easy | String, Simulation | Lazy reversal: double-ended buffer plus a direction flag |
| 2815 | [Max Pair Sum in an Array](2815-max-pair-sum-in-an-array/solution.md) | Easy | Array, Hash Table | Bucket by largest digit, keep the best value per bucket |
| 2824 | [Count Pairs Whose Sum is Less than Target](2824-count-pairs-whose-sum-is-less-than-target/solution.md) | Easy | Array, Two Pointers, Binary Search, Sorting | Sort, then two pointers counting pairs in bulk |
| 2828 | [Check if a String Is an Acronym of Words](2828-check-if-a-string-is-an-acronym-of-words/solution.md) | Easy | Array, String | Length check, then compare first letters |
| 2833 | [Furthest Point From Origin](2833-furthest-point-from-origin/solution.md) | Easy | String, Counting | Count L, R and wildcards; wildcards follow the majority |
| 2839 | [Check if Strings Can be Made Equal With Operations I](2839-check-if-strings-can-be-made-equal-with-operations-i/solution.md) | Easy | String | Compare the even and odd index pairs |
| 2843 | [Count Symmetric Integers](2843-count-symmetric-integers/solution.md) | Easy | Math, Enumeration | Enumerate and compare half digit sums |
| 2848 | [Points That Intersect With Cars](2848-points-that-intersect-with-cars/solution.md) | Easy | Array, Hash Table, Prefix Sum | Difference array over the number line |
| 2855 | [Minimum Right Shifts to Sort the Array](2855-minimum-right-shifts-to-sort-the-array/solution.md) | Easy | Array | Find the single descent of a rotated sorted array |
| 2859 | [Sum of Values at Indices With K Set Bits](2859-sum-of-values-at-indices-with-k-set-bits/solution.md) | Easy | Array, Bit Manipulation | Popcount of each index |
| 2864 | [Maximum Odd Binary Number](2864-maximum-odd-binary-number/solution.md) | Easy | Math, String, Greedy | Greedy: count the ones, keep one for the last bit |
| 2869 | [Minimum Operations to Collect Elements](2869-minimum-operations-to-collect-elements/solution.md) | Easy | Array, Hash Table, Bit Manipulation | Scan from the end with a set of collected values |
| 2873 | [Maximum Value of an Ordered Triplet I](2873-maximum-value-of-an-ordered-triplet-i/solution.md) | Easy | Array, Prefix Sum | One pass tracking best prefix max and best difference |
| 2894 | [Divisible and Non-divisible Sums Difference](2894-divisible-and-non-divisible-sums-difference/solution.md) | Easy | Math | Arithmetic series: total minus twice the multiples |
| 2899 | [Last Visited Integers](2899-last-visited-integers/solution.md) | Easy | Array, Simulation | Simulation with a run counter |
| 2900 | [Longest Unequal Adjacent Groups Subsequence I](2900-longest-unequal-adjacent-groups-subsequence-i/solution.md) | Easy | Array, String, Dynamic Programming, Greedy | Greedy: one word per run of equal groups |
| 2903 | [Find Indices With Index and Value Difference I](2903-find-indices-with-index-and-value-difference-i/solution.md) | Easy | Array, Two Pointers | Sliding gap with running min/max index |
| 2908 | [Minimum Sum of Mountain Triplets I](2908-minimum-sum-of-mountain-triplets-i/solution.md) | Easy | Array | Fix the peak, take the smallest value on each side |
| 2913 | [Subarrays Distinct Element Sum of Squares I](2913-subarrays-distinct-element-sum-of-squares-i/solution.md) | Easy | Array, Hash Table, Binary Indexed Tree, Segment Tree | Brute force over all subarrays with a set |
| 2917 | [Find the K-or of an Array](2917-find-the-k-or-of-an-array/solution.md) | Easy | Array, Bit Manipulation | Count set bits per position |
| 2923 | [Find Champion I](2923-find-champion-i/solution.md) | Easy | Array, Matrix | Candidate elimination in one pass |
| 2928 | [Distribute Candies Among Children I](2928-distribute-candies-among-children-i/solution.md) | Easy | Math, Combinatorics, Enumeration | Stars and bars with inclusion-exclusion |
| 2932 | [Maximum Strong Pair XOR I](2932-maximum-strong-pair-xor-i/solution.md) | Easy | Array, Hash Table, Bit Manipulation, Trie, Sliding Window | Brute force over all pairs |
| 2937 | [Make Three Strings Equal](2937-make-three-strings-equal/solution.md) | Easy | String | Longest common prefix |
| 2942 | [Find Words Containing Character](2942-find-words-containing-character/solution.md) | Easy | Array, String | Linear scan |
| 2946 | [Matrix Similarity After Cyclic Shifts](2946-matrix-similarity-after-cyclic-shifts/solution.md) | Easy | Array, Math, Matrix, Simulation | Compare each element with the one k places ahead, cyclically |
| 2951 | [Find the Peaks](2951-find-the-peaks/solution.md) | Easy | Array, Enumeration | Single linear scan comparing each element with both neighbours |
| 2956 | [Find Common Elements Between Two Arrays](2956-find-common-elements-between-two-arrays/solution.md) | Easy | Array, Hash Table | Hash sets for membership counts |
| 2960 | [Count Tested Devices After Test Operations](2960-count-tested-devices-after-test-operations/solution.md) | Easy | Array, Simulation, Counting | Lazy decrement: compare each value with the tested count |
| 2965 | [Find Missing and Repeated Values](2965-find-missing-and-repeated-values/solution.md) | Easy | Array, Hash Table, Math, Matrix | Counting array over 1..n^2 |
| 2970 | [Count the Number of Incremovable Subarrays I](2970-count-the-number-of-incremovable-subarrays-i/solution.md) | Easy | Array, Two Pointers, Binary Search, Enumeration | Increasing prefix and suffix with two pointers |
| 2974 | [Minimum Number Game](2974-minimum-number-game/solution.md) | Easy | Array, Sorting, Heap (Priority Queue), Simulation | Sort, then swap each adjacent pair |
| 2980 | [Check if Bitwise OR Has Trailing Zeros](2980-check-if-bitwise-or-has-trailing-zeros/solution.md) | Easy | Array, Bit Manipulation | Count even numbers |
| 2996 | [Smallest Missing Integer Greater Than Sequential Prefix Sum](2996-smallest-missing-integer-greater-than-sequential-prefix-sum/solution.md) | Easy | Array, Hash Table, Sorting | Scan prefix, then hash set lookup |
| 3000 | [Maximum Area of Longest Diagonal Rectangle](3000-maximum-area-of-longest-diagonal-rectangle/solution.md) | Easy | Array | Single pass comparing squared diagonals |
| 3005 | [Count Elements With Maximum Frequency](3005-count-elements-with-maximum-frequency/solution.md) | Easy | Array, Hash Table, Counting | Frequency counting |
| 3010 | [Divide an Array Into Subarrays With Minimum Cost I](3010-divide-an-array-into-subarrays-with-minimum-cost-i/solution.md) | Easy | Array, Sorting, Enumeration | Pick the two smallest after the first |
| 3014 | [Minimum Number of Pushes to Type Word I](3014-minimum-number-of-pushes-to-type-word-i/solution.md) | Easy | Math, String, Greedy | Greedy fill of eight keys |
| 3019 | [Number of Changing Keys](3019-number-of-changing-keys/solution.md) | Easy | String | Compare case-folded neighbours |
| 3024 | [Type of Triangle](3024-type-of-triangle/solution.md) | Easy | Array, Math, Sorting, Polygons | Sort the sides, triangle inequality, compare equal sides |
| 3028 | [Ant on the Boundary](3028-ant-on-the-boundary/solution.md) | Easy | Array, Simulation, Prefix Sum | Running prefix sum, count zeros |
| 3033 | [Modify the Matrix](3033-modify-the-matrix/solution.md) | Easy | Array, Matrix | Column maximum, then fill |
| 3038 | [Maximum Number of Operations With the Same Score I](3038-maximum-number-of-operations-with-the-same-score-i/solution.md) | Easy | Array, Simulation | Simulation over consecutive pairs |
| 3042 | [Count Prefix and Suffix Pairs I](3042-count-prefix-and-suffix-pairs-i/solution.md) | Easy | Array, String, Trie, Rolling Hash, String Matching, Hash Function | Check every pair |
| 3046 | [Split the Array](3046-split-the-array/solution.md) | Easy | Array, Hash Table, Counting | Count occurrences, each value at most twice |
| 3065 | [Minimum Operations to Exceed Threshold Value I](3065-minimum-operations-to-exceed-threshold-value-i/solution.md) | Easy | Array | Count values below the threshold |
| 3069 | [Distribute Elements Into Two Arrays I](3069-distribute-elements-into-two-arrays-i/solution.md) | Easy | Array, Two Pointers, Simulation | Direct simulation |
| 3074 | [Apple Redistribution into Boxes](3074-apple-redistribution-into-boxes/solution.md) | Easy | Array, Greedy, Sorting | Greedy: largest boxes first |
| 3079 | [Find the Sum of Encrypted Integers](3079-find-the-sum-of-encrypted-integers/solution.md) | Easy | Array, Math | Digit manipulation |
| 3083 | [Existence of a Substring in a String and Its Reverse](3083-existence-of-a-substring-in-a-string-and-its-reverse/solution.md) | Easy | Hash Table, String | Hash set of adjacent pairs |
| 3090 | [Maximum Length Substring With Two Occurrences](3090-maximum-length-substring-with-two-occurrences/solution.md) | Easy | Hash Table, String, Sliding Window | Sliding window with counts |
| 3095 | [Shortest Subarray With OR at Least K I](3095-shortest-subarray-with-or-at-least-k-i/solution.md) | Easy | Array, Bit Manipulation, Sliding Window | Extend each start until the OR reaches k |
| 3099 | [Harshad Number](3099-harshad-number/solution.md) | Easy | Math | Digit sum and a divisibility check |
| 3105 | [Longest Strictly Increasing or Strictly Decreasing Subarray](3105-longest-strictly-increasing-or-strictly-decreasing-subarray/solution.md) | Easy | Array | One pass tracking increasing and decreasing run lengths |
| 3110 | [Score of a String](3110-score-of-a-string/solution.md) | Easy | String | Single pass over adjacent pairs |
| 3114 | [Latest Time You Can Obtain After Replacing Characters](3114-latest-time-you-can-obtain-after-replacing-characters/solution.md) | Easy | String, Enumeration | Enumerate all 720 times from latest to earliest |
| 3120 | [Count the Number of Special Characters I](3120-count-the-number-of-special-characters-i/solution.md) | Easy | Hash Table, String | Set of seen characters, check both cases per letter |
| 3127 | [Make a Square with the Same Color](3127-make-a-square-with-the-same-color/solution.md) | Easy | Array, Matrix, Enumeration | Count colors in each 2x2 block |
| 3131 | [Find the Integer Added to Array I](3131-find-the-integer-added-to-array-i/solution.md) | Easy | Array | Difference of minimums |
| 3136 | [Valid Word](3136-valid-word/solution.md) | Easy | String | Single scan with character classes |
| 3142 | [Check if Grid Satisfies Conditions](3142-check-if-grid-satisfies-conditions/solution.md) | Easy | Array, Matrix | Compare each cell with its lower and right neighbour |
| 3146 | [Permutation Difference between Two Strings](3146-permutation-difference-between-two-strings/solution.md) | Easy | Hash Table, String | Store each letter's index, sum the index gaps |
| 3151 | [Special Array I](3151-special-array-i/solution.md) | Easy | Array | Check parity of each adjacent pair |
| 3158 | [Find the XOR of Numbers Which Appear Twice](3158-find-the-xor-of-numbers-which-appear-twice/solution.md) | Easy | Array, Hash Table, Bit Manipulation | Hash set with XOR accumulation |
| 3162 | [Find the Number of Good Pairs I](3162-find-the-number-of-good-pairs-i/solution.md) | Easy | Array, Hash Table | Brute force over all pairs |
| 3168 | [Minimum Number of Chairs in a Waiting Room](3168-minimum-number-of-chairs-in-a-waiting-room/solution.md) | Easy | String, Simulation | Running balance simulation |
| 3174 | [Clear Digits](3174-clear-digits/solution.md) | Easy | String, Stack, Simulation | Stack of letters |
| 3178 | [Find the Child Who Has the Ball After K Seconds](3178-find-the-child-who-has-the-ball-after-k-seconds/solution.md) | Easy | Math, Simulation | Reduce modulo the round-trip period |
| 3184 | [Count Pairs That Form a Complete Day I](3184-count-pairs-that-form-a-complete-day-i/solution.md) | Easy | Array, Hash Table, Counting | Count remainders mod 24 |
| 3190 | [Find Minimum Operations to Make All Elements Divisible by Three](3190-find-minimum-operations-to-make-all-elements-divisible-by-three/solution.md) | Easy | Array, Math | Count non-multiples of 3 |
| 3194 | [Minimum Average of Smallest and Largest Elements](3194-minimum-average-of-smallest-and-largest-elements/solution.md) | Easy | Array, Two Pointers, Sorting | Sort, then pair ends with two pointers |
| 3200 | [Maximum Height of a Triangle](3200-maximum-height-of-a-triangle/solution.md) | Easy | Array, Enumeration | Simulate both starting colours |
| 3206 | [Alternating Groups I](3206-alternating-groups-i/solution.md) | Easy | Array, Sliding Window | Check each tile against its circular neighbours |
| 3210 | [Find the Encrypted String](3210-find-the-encrypted-string/solution.md) | Easy | String | Left rotation by k mod n |
| 3216 | [Lexicographically Smallest String After a Swap](3216-lexicographically-smallest-string-after-a-swap/solution.md) | Easy | String, Greedy | Greedy: first same-parity descent, swap it |
| 3222 | [Find the Winning Player in Coin Game](3222-find-the-winning-player-in-coin-game/solution.md) | Easy | Math, Simulation, Game Theory | Count the number of moves |
| 3226 | [Number of Bit Changes to Make Two Integers Equal](3226-number-of-bit-changes-to-make-two-integers-equal/solution.md) | Easy | Bit Manipulation | Bit masks: subset test and popcount |
| 3232 | [Find if Digit Game Can Be Won](3232-find-if-digit-game-can-be-won/solution.md) | Easy | Array, Math | Compare two sums |
| 3238 | [Find the Number of Winning Players](3238-find-the-number-of-winning-players/solution.md) | Easy | Array, Hash Table, Counting | Count balls per player and color |
| 3242 | [Design Neighbor Sum Service](3242-design-neighbor-sum-service/solution.md) | Easy | Array, Hash Table, Design, Matrix, Simulation | Map each value to its cell, then sum the in-grid neighbours |
| 3248 | [Snake in Matrix](3248-snake-in-matrix/solution.md) | Easy | Array, String, Simulation | Simulate row and column moves |
| 3258 | [Count Substrings That Satisfy K-Constraint I](3258-count-substrings-that-satisfy-k-constraint-i/solution.md) | Easy | String, Sliding Window | Sliding window counting valid starts per end |
| 3264 | [Final Array State After K Multiplication Operations I](3264-final-array-state-after-k-multiplication-operations-i/solution.md) | Easy | Array, Math, Heap (Priority Queue), Simulation | Simulation: multiply the first minimum k times |
| 3270 | [Find the Key of the Numbers](3270-find-the-key-of-the-numbers/solution.md) | Easy | Math | Digit-by-digit minimum with % 10 and / 10 |
| 3274 | [Check if Two Chessboard Squares Have the Same Color](3274-check-if-two-chessboard-squares-have-the-same-color/solution.md) | Easy | Math, String | Parity of coordinates |
| 3280 | [Convert Date to Binary](3280-convert-date-to-binary/solution.md) | Easy | Math, String | Split and convert to binary |
| 3285 | [Find Indices of Stable Mountains](3285-find-indices-of-stable-mountains/solution.md) | Easy | Array | Single pass |
| 3289 | [The Two Sneaky Numbers of Digitville](3289-the-two-sneaky-numbers-of-digitville/solution.md) | Easy | Array, Hash Table, Math | Seen array to spot repeats |
| 3300 | [Minimum Element After Replacement With Digit Sum](3300-minimum-element-after-replacement-with-digit-sum/solution.md) | Easy | Array, Math | Digit sum by repeated division |
| 3304 | [Find the K-th Character in String Game I](3304-find-the-k-th-character-in-string-game-i/solution.md) | Easy | Math, Bit Manipulation, Recursion, Simulation | Popcount of k - 1 |
| 3314 | [Construct the Minimum Bitwise Array I](3314-construct-the-minimum-bitwise-array-i/solution.md) | Easy | Array, Bit Manipulation | Clear the top bit of the trailing ones |
| 3318 | [Find X-Sum of All K-Long Subarrays I](3318-find-x-sum-of-all-k-long-subarrays-i/solution.md) | Easy | Array, Hash Table, Sliding Window, Heap (Priority Queue) | Brute-force frequency count per window |
| 3330 | [Find the Original Typed String I](3330-find-the-original-typed-string-i/solution.md) | Easy | String | Count adjacent equal letters |
| 3340 | [Check Balanced String](3340-check-balanced-string/solution.md) | Easy | String | Alternating digit sum |
| 3345 | [Smallest Divisible Digit Product I](3345-smallest-divisible-digit-product-i/solution.md) | Easy | Math, Enumeration | Brute-force search upward |
| 3349 | [Adjacent Increasing Subarrays Detection I](3349-adjacent-increasing-subarrays-detection-i/solution.md) | Easy | Array | Increasing run lengths |
| 3354 | [Make Array Elements Equal to Zero](3354-make-array-elements-equal-to-zero/solution.md) | Easy | Array, Simulation, Prefix Sum | Prefix sums: compare the totals on both sides of each zero |
| 3360 | [Stone Removal Game](3360-stone-removal-game/solution.md) | Easy | Math, Simulation | Direct simulation |
| 3364 | [Minimum Positive Sum Subarray](3364-minimum-positive-sum-subarray/solution.md) | Easy | Array, Sliding Window, Prefix Sum | Enumerate all subarrays with running sums |
| 3370 | [Smallest Number With All Set Bits](3370-smallest-number-with-all-set-bits/solution.md) | Easy | Math, Bit Manipulation | Next all-ones bit pattern |
| 3375 | [Minimum Operations to Make Array Values Equal to K](3375-minimum-operations-to-make-array-values-equal-to-k/solution.md) | Easy | Array, Hash Table | Count distinct values above k |
| 3379 | [Transformed Array](3379-transformed-array/solution.md) | Easy | Array, Simulation | Circular index arithmetic |
| 3386 | [Button with Longest Push Time](3386-button-with-longest-push-time/solution.md) | Easy | Array | Single pass over consecutive time differences |
| 3392 | [Count Subarrays of Length Three With a Condition](3392-count-subarrays-of-length-three-with-a-condition/solution.md) | Easy | Array | Sliding window of size three |
| 3396 | [Minimum Number of Operations to Make Elements in Array Distinct](3396-minimum-number-of-operations-to-make-elements-in-array-distinct/solution.md) | Easy | Array, Hash Table | Scan from the right for the last duplicate |
| 3402 | [Minimum Operations to Make Columns Strictly Increasing](3402-minimum-operations-to-make-columns-strictly-increasing/solution.md) | Easy | Array, Greedy, Matrix | Greedy: raise each cell to just above the one above it |
| 3407 | [Substring Matching Pattern](3407-substring-matching-pattern/solution.md) | Easy | String, String Matching | Greedy: earliest match of the left part, then search the right part after it |
| 3411 | [Maximum Subarray With Equal Products](3411-maximum-subarray-with-equal-products/solution.md) | Easy | Array, Math, Sliding Window, Enumeration, Number Theory | Enumerate subarrays with running gcd, lcm and product, stop when the product is too big |
| 3417 | [Zigzag Grid Traversal With Skip](3417-zigzag-grid-traversal-with-skip/solution.md) | Easy | Array, Matrix, Simulation | Simulate the snake order with one global take/skip flag |
| 3423 | [Maximum Difference Between Adjacent Elements in a Circular Array](3423-maximum-difference-between-adjacent-elements-in-a-circular-array/solution.md) | Easy | Array | Single pass with wrap-around index |
| 3427 | [Sum of Variable Length Subarrays](3427-sum-of-variable-length-subarrays/solution.md) | Easy | Array, Prefix Sum | Prefix sums |
| 3432 | [Count Partitions with Even Sum Difference](3432-count-partitions-with-even-sum-difference/solution.md) | Easy | Array, Math, Prefix Sum | Parity of the total sum |
| 3438 | [Find Valid Pair of Adjacent Digits in String](3438-find-valid-pair-of-adjacent-digits-in-string/solution.md) | Easy | Hash Table, String, Counting | Frequency count, then scan adjacent pairs |
| 3442 | [Maximum Difference Between Even and Odd Frequency I](3442-maximum-difference-between-even-and-odd-frequency-i/solution.md) | Easy | Hash Table, String, Counting | Frequency count |
| 3452 | [Sum of Good Numbers](3452-sum-of-good-numbers/solution.md) | Easy | Array | Direct scan |
| 3456 | [Find Special Substring of Length K](3456-find-special-substring-of-length-k/solution.md) | Easy | String | Scan maximal runs |
| 3461 | [Check If Digits Are Equal in String After Operations I](3461-check-if-digits-are-equal-in-string-after-operations-i/solution.md) | Easy | Math, String, Simulation, Combinatorics, Number Theory | Simulation |
| 3467 | [Transform Array by Parity](3467-transform-array-by-parity/solution.md) | Easy | Array, Sorting, Counting | Count the evens |
| 3471 | [Find the Largest Almost Missing Integer](3471-find-the-largest-almost-missing-integer/solution.md) | Easy | Array, Hash Table | Case analysis on k with counting |
| 3477 | [Fruits Into Baskets II](3477-fruits-into-baskets-ii/solution.md) | Easy | Array, Binary Search, Segment Tree, Simulation, Ordered Set | Simulation with a used-basket scan |
| 3483 | [Unique 3-Digit Even Numbers](3483-unique-3-digit-even-numbers/solution.md) | Easy | Array, Hash Table, Recursion, Enumeration | Enumerate candidates against digit counts |
| 3487 | [Maximum Unique Subarray Sum After Deletion](3487-maximum-unique-subarray-sum-after-deletion/solution.md) | Easy | Array, Hash Table, Greedy | Greedy sum of distinct positives |
| 3492 | [Maximum Containers on a Ship](3492-maximum-containers-on-a-ship/solution.md) | Easy | Math | Minimum of two limits |
| 3498 | [Reverse Degree of a String](3498-reverse-degree-of-a-string/solution.md) | Easy | String, Simulation | Single pass with weighted sum |
| 3502 | [Minimum Cost to Reach Every Position](3502-minimum-cost-to-reach-every-position/solution.md) | Easy | Array | Running prefix minimum |
| 3507 | [Minimum Pair Removal to Sort Array I](3507-minimum-pair-removal-to-sort-array-i/solution.md) | Easy | Array, Hash Table, Linked List, Heap (Priority Queue), Simulation, Doubly-Linked List, Ordered Set | Direct simulation |
| 3512 | [Minimum Operations to Make Array Sum Divisible by K](3512-minimum-operations-to-make-array-sum-divisible-by-k/solution.md) | Easy | Array, Math | Remainder of the sum |
| 3516 | [Find Closest Person](3516-find-closest-person/solution.md) | Easy | Math | Compare absolute distances |
| 3536 | [Maximum Product of Two Digits](3536-maximum-product-of-two-digits/solution.md) | Easy | Math, Sorting | Track the two largest digits |
| 3541 | [Find Most Frequent Vowel and Consonant](3541-find-most-frequent-vowel-and-consonant/solution.md) | Easy | Hash Table, String, Counting | Letter counting |
| 3545 | [Minimum Deletions for At Most K Distinct Characters](3545-minimum-deletions-for-at-most-k-distinct-characters/solution.md) | Easy | Hash Table, String, Greedy, Sorting, Counting | Greedy: delete the rarest letters |
| 3550 | [Smallest Index With Digit Sum Equal to Index](3550-smallest-index-with-digit-sum-equal-to-index/solution.md) | Easy | Array, Math | Digit sum scan |
| 3560 | [Find Minimum Log Transportation Cost](3560-find-minimum-log-transportation-cost/solution.md) | Easy | Math | Case analysis: cut the long log into k and the rest |
| 3582 | [Generate Tag for Video Caption](3582-generate-tag-for-video-caption/solution.md) | Easy | String, Simulation | String building and filtering |
| 3591 | [Check if Any Element Has Prime Frequency](3591-check-if-any-element-has-prime-frequency/solution.md) | Easy | Array, Hash Table, Math, Counting, Number Theory | Frequency count plus trial-division primality |
| 3602 | [Hexadecimal and Hexatrigesimal Conversion](3602-hexadecimal-and-hexatrigesimal-conversion/solution.md) | Easy | Math, String | Base conversion by repeated division |
| 3606 | [Coupon Code Validator](3606-coupon-code-validator/solution.md) | Easy | Array, Hash Table, String, Sorting | Filter then sort by (category rank, code) |
| 3622 | [Check Divisibility by Digit Sum and Product](3622-check-divisibility-by-digit-sum-and-product/solution.md) | Easy | Math | Digit extraction |
| 3633 | [Earliest Finish Time for Land and Water Rides I](3633-earliest-finish-time-for-land-and-water-rides-i/solution.md) | Easy | Array, Two Pointers, Binary Search, Greedy, Sorting | Greedy: earliest finish of the first kind, then scan the second |
| 3637 | [Trionic Array I](3637-trionic-array-i/solution.md) | Easy | Array | Walk the three runs |
| 3643 | [Flip Square Submatrix Vertically](3643-flip-square-submatrix-vertically/solution.md) | Easy | Array, Two Pointers, Matrix | Two pointers on rows |
| 3658 | [GCD of Odd and Even Sums](3658-gcd-of-odd-and-even-sums/solution.md) | Easy | Math, Number Theory | Closed-form sums |
| 3663 | [Find The Least Frequent Digit](3663-find-the-least-frequent-digit/solution.md) | Easy | Array, Hash Table, Math, Counting | Digit counting |
| 3668 | [Restore Finishing Order](3668-restore-finishing-order/solution.md) | Easy | Array, Hash Table | Hash set filter |
| 3674 | [Minimum Operations to Equalize Array](3674-minimum-operations-to-equalize-array/solution.md) | Easy | Array, Bit Manipulation, Brainteaser | Observation: one whole-array AND suffices |
| 3678 | [Smallest Absent Positive Greater Than Average](3678-smallest-absent-positive-greater-than-average/solution.md) | Easy | Array, Hash Table | Hash set and a scan upward from floor(average) + 1 |
| 3683 | [Earliest Time to Finish One Task](3683-earliest-time-to-finish-one-task/solution.md) | Easy | Array | Minimum of start plus duration |
| 3684 | [Maximize Sum of At Most K Distinct Elements](3684-maximize-sum-of-at-most-k-distinct-elements/solution.md) | Easy | Array, Hash Table, Greedy, Sorting | Deduplicate, sort descending, take k |
| 3688 | [Bitwise OR of Even Numbers in an Array](3688-bitwise-or-of-even-numbers-in-an-array/solution.md) | Easy | Array, Bit Manipulation, Simulation | Single pass with a running OR |
| 3692 | [Majority Frequency Characters](3692-majority-frequency-characters/solution.md) | Easy | Hash Table, String, Counting | Count letters, then group letters by count |
| 3697 | [Compute Decimal Representation](3697-compute-decimal-representation/solution.md) | Easy | Array, Math | Digit extraction with a place value |
| 3701 | [Compute Alternating Sum](3701-compute-alternating-sum/solution.md) | Easy | Array, Simulation | Single pass with a sign by index parity |
| 3707 | [Equal Score Substrings](3707-equal-score-substrings/solution.md) | Easy | String, Prefix Sum | Prefix sum split |
| 3712 | [Sum of Elements With Frequency Divisible by K](3712-sum-of-elements-with-frequency-divisible-by-k/solution.md) | Easy | Array, Hash Table, Counting | Frequency counting |
| 3718 | [Smallest Missing Multiple of K](3718-smallest-missing-multiple-of-k/solution.md) | Easy | Array, Hash Table | Hash set scan of multiples |
| 3726 | [Remove Zeros in Decimal Representation](3726-remove-zeros-in-decimal-representation/solution.md) | Easy | Math, Simulation | Digit-by-digit rebuild |
| 3731 | [Find Missing Elements](3731-find-missing-elements/solution.md) | Easy | Array, Hash Table, Sorting | Hash set scan between min and max |
| 3736 | [Minimum Moves to Equal Array Elements III](3736-minimum-moves-to-equal-array-elements-iii/solution.md) | Easy | Array, Math | Sum of gaps to the maximum |
| 3740 | [Minimum Distance Between Three Equal Elements I](3740-minimum-distance-between-three-equal-elements-i/solution.md) | Easy | Array, Hash Table | Group indices by value, consecutive triples |
| 3745 | [Maximize Expression of Three Elements](3745-maximize-expression-of-three-elements/solution.md) | Easy | Array, Greedy, Sorting, Enumeration | Two largest minus the smallest |
| 3750 | [Minimum Number of Flips to Reverse Binary String](3750-minimum-number-of-flips-to-reverse-binary-string/solution.md) | Easy | Math, Two Pointers, String, Bit Manipulation | Compare mirrored bits |
| 3754 | [Concatenate Non-Zero Digits and Multiply by Sum I](3754-concatenate-non-zero-digits-and-multiply-by-sum-i/solution.md) | Easy | Math | Digit scan |
| 3769 | [Sort Integers by Binary Reflection](3769-sort-integers-by-binary-reflection/solution.md) | Easy | Array, Sorting | Sort by a computed key (reversed bits) |
| 3774 | [Absolute Difference Between Maximum and Minimum K Elements](3774-absolute-difference-between-maximum-and-minimum-k-elements/solution.md) | Easy | Array, Sorting | Sort, then sum both ends |
| 3783 | [Mirror Distance of an Integer](3783-mirror-distance-of-an-integer/solution.md) | Easy | Math | Reverse the digits |
| 3794 | [Reverse String Prefix](3794-reverse-string-prefix/solution.md) | Easy | Two Pointers, String | Two-pointer reversal of a prefix |
| 3798 | [Largest Even Number](3798-largest-even-number/solution.md) | Easy | String | Cut after the last even digit |
| 3803 | [Count Residue Prefixes](3803-count-residue-prefixes/solution.md) | Easy | Hash Table, String | One pass with a set of seen letters |
| 3813 | [Vowel-Consonant Score](3813-vowel-consonant-score/solution.md) | Easy | String, Simulation | Count vowels and consonants, skipping digits and spaces |
| 3823 | [Reverse Letters Then Special Characters in a String](3823-reverse-letters-then-special-characters-in-a-string/solution.md) | Easy | Two Pointers, String, Simulation | Split by type, refill each slot from the end of its group |
| 3827 | [Count Monobit Integers](3827-count-monobit-integers/solution.md) | Easy | Bit Manipulation, Enumeration | Enumerate the all-ones numbers 2^b - 1 |
| 3833 | [Count Dominant Indices](3833-count-dominant-indices/solution.md) | Easy | Array, Enumeration | Right-to-left running suffix sum |
| 3838 | [Weighted Word Mapping](3838-weighted-word-mapping/solution.md) | Easy | Array, String, Simulation | Direct simulation with modular mapping |
| 3842 | [Toggle Light Bulbs](3842-toggle-light-bulbs/solution.md) | Easy | Array, Hash Table, Sorting, Simulation | Parity toggling in a fixed-size array |
| 3852 | [Smallest Pair With Different Frequencies](3852-smallest-pair-with-different-frequencies/solution.md) | Easy | Array, Hash Table, Counting | Frequency count and sorted scan |
| 3856 | [Trim Trailing Vowels](3856-trim-trailing-vowels/solution.md) | Easy | String | Scan back from the end |
| 3861 | [Minimum Capacity Box](3861-minimum-capacity-box/solution.md) | Easy | Array | Single scan keeping the best fitting index |
| 3866 | [First Unique Even Element](3866-first-unique-even-element/solution.md) | Easy | Array, Hash Table, Counting | Count frequencies, then scan in order |
| 3870 | [Count Commas in Range](3870-count-commas-in-range/solution.md) | Easy | Math | Count per comma position |
| 3875 | [Construct Uniform Parity Array I](3875-construct-uniform-parity-array-i/solution.md) | Easy | Array, Math | Parity case analysis |
| 3880 | [Minimum Absolute Difference Between Two Values](3880-minimum-absolute-difference-between-two-values/solution.md) | Easy | Array, Enumeration | One pass tracking the last position of each value |
| 3884 | [First Matching Character From Both Ends](3884-first-matching-character-from-both-ends/solution.md) | Easy | Two Pointers, String | Two pointers from both ends |
| 3894 | [Traffic Signal Color](3894-traffic-signal-color/solution.md) | Easy | Math, String, Simulation | Simple conditionals |
| 3898 | [Find the Degree of Each Vertex](3898-find-the-degree-of-each-vertex/solution.md) | Easy | Array, Graph Theory, Matrix | Row sums of the adjacency matrix |
| 3903 | [Smallest Stable Index I](3903-smallest-stable-index-i/solution.md) | Easy | Array, Prefix Sum | Prefix maximum and suffix minimum |
| 3908 | [Valid Digit Number](3908-valid-digit-number/solution.md) | Easy | Math | Check the decimal string |
| 3912 | [Valid Elements in an Array](3912-valid-elements-in-an-array/solution.md) | Easy | Array | Prefix and suffix maximum |
| 3917 | [Count Indices With Opposite Parity](3917-count-indices-with-opposite-parity/solution.md) | Easy | Array | Suffix parity counts |
| 3921 | [Score Validator](3921-score-validator/solution.md) | Easy | Array, String, Simulation | Direct simulation |
| 3925 | [Concatenate Array With Reverse](3925-concatenate-array-with-reverse/solution.md) | Easy | Array, Simulation | Array construction |
| 3931 | [Check Adjacent Digit Differences](3931-check-adjacent-digit-differences/solution.md) | Easy | String | Single pass over neighbours |
| 3936 | [Minimum Swaps to Move Zeros to End](3936-minimum-swaps-to-move-zeros-to-end/solution.md) | Easy | Array, Two Pointers | Count zeros in the target prefix |
| 3940 | [Limit Occurrences in Sorted Array](3940-limit-occurrences-in-sorted-array/solution.md) | Easy | Array, Two Pointers | Read/write pointers, compare with k-th kept item |
| 3945 | [Digit Frequency Score](3945-digit-frequency-score/solution.md) | Easy | Hash Table, Math | Digit sum |
| 3950 | [Exactly One Consecutive Set Bits Pair](3950-exactly-one-consecutive-set-bits-pair/solution.md) | Easy | Bit Manipulation | n & (n >> 1), then power-of-two test |
| 3954 | [Sum of Compatible Numbers in Range I](3954-sum-of-compatible-numbers-in-range-i/solution.md) | Easy | Dynamic Programming, Bit Manipulation, Enumeration | Brute force over the range with bitwise AND |
| 3959 | [Check Good Integer](3959-check-good-integer/solution.md) | Easy | Math, Simulation | Digit extraction |
| 3963 | [Create Grid With Exactly One Path](3963-create-grid-with-exactly-one-path/solution.md) | Easy |  | Construction: open first row and last column |
| 3978 | [Unique Middle Element](3978-unique-middle-element/solution.md) | Easy | Array, Counting | Count occurrences of the middle value |
| 3982 | [Sum of Integers with Maximum Digit Range](3982-sum-of-integers-with-maximum-digit-range/solution.md) | Easy | Array, Math | Digit extraction with a running maximum and sum |
| 3986 | [Number of Elapsed Seconds Between Two Times](3986-number-of-elapsed-seconds-between-two-times/solution.md) | Easy | Math, String | Convert to seconds since midnight |
| 3992 | [Rearrange String to Avoid Character Pair](3992-rearrange-string-to-avoid-character-pair/solution.md) | Easy | Two Pointers, String, Sorting | Counting: y block, others, x block |
| 3996 | [Even Number of Knight Moves](3996-even-number-of-knight-moves/solution.md) | Easy | Array, Math | Board colouring parity |
| 4000 | [Largest Integer With Given Digit Sum](4000-largest-integer-with-given-digit-sum/solution.md) | Easy | Math, Greedy | Greedy: nines first |
| 4006 | [Count Valid Prefixes](4006-count-valid-prefixes/solution.md) | Easy | String, Counting | Running balance of zeros minus ones |
| 4010 | [Maximize Pair Strength Using GCD](4010-maximize-pair-strength-using-gcd/solution.md) | Easy | Array, Math, Enumeration, Number Theory | Enumerate pairs, product of gcd cofactors |
| 4020 | [Elevator Requests I](4020-elevator-requests-i/solution.md) | Easy | Array, Simulation | Simulation |
| 4024 | [Nearest Available Drone](4024-nearest-available-drone/solution.md) | Easy | Array, Enumeration | Linear scan |
| 4030 | [Check ASCII Palindromic](4030-check-ascii-palindromic/solution.md) | Easy | Two Pointers, String, Bit Manipulation | Two pointers + bit reversal |
| 4038 | [Count Integers Appearing in a Single Block](4038-count-integers-appearing-in-a-single-block/solution.md) | Easy | Array, Hash Table, Counting | First/last occurrence span versus count |
| 4043 | [Count Rotations With Exactly K Equal Adjacent Pairs](4043-count-rotations-with-exactly-k-equal-adjacent-pairs/solution.md) | Easy | String, Sliding Window, Enumeration | Cyclic equal-pair count minus the cut pair |
| 4048 | [Count Values With Equally Spaced Occurrences I](4048-count-values-with-equally-spaced-occurrences-i/solution.md) | Easy | Array, Hash Table | Group indices by value |
| 4052 | [Cyclically Shift Rows and Columns](4052-cyclically-shift-rows-and-columns/solution.md) | Easy | Array, Matrix, Simulation | Index arithmetic modulo n |
| 4056 | [Number of Intersecting Interval Pairs I](4056-number-of-intersecting-interval-pairs-i/solution.md) | Easy | Array, Binary Search, Sorting, Enumeration | Check every pair |
| 4061 | [Minimum Queen Moves to Reach Target](4061-minimum-queen-moves-to-reach-target/solution.md) | Easy | Array, Math | Case analysis on row, column and diagonal |
| 4065 | [Rearrange Array by Removing Distinct Values](4065-rearrange-array-by-removing-distinct-values/solution.md) | Easy | Array, Hash Table, Sorting, Heap (Priority Queue), Simulation, Counting, Ordered Set | Counting, then round-by-round output |
| 4070 | [Minimum Rotations to Dial a Number I](4070-minimum-rotations-to-dial-a-number-i/solution.md) | Easy |  | Circular distance simulation |
| 4074 | [Maximum Product Pair With Target Sum](4074-maximum-product-pair-with-target-sum/solution.md) | Easy |  | Hash map of value to first index |
| 4078 | [Three Fibonacci Sum](4078-three-fibonacci-sum/solution.md) | Easy | Math | Sliding window over Fibonacci numbers |
| 4083 | [Minimum Deletions to Make Array Sharp](4083-minimum-deletions-to-make-array-sharp/solution.md) | Easy | Array, Greedy, Bit Manipulation | Count equal neighbours |
| 4088 | [Difference Between Peaks and Valleys](4088-difference-between-peaks-and-valleys/solution.md) | Easy | Array | Single pass |
| 4092 | [Binary Digit Score](4092-binary-digit-score/solution.md) | Easy |  | Popcount and a case split |
| 4097 | [Minimum Value of Merged Integers](4097-minimum-value-of-merged-integers/solution.md) | Easy |  | Simulation with string concatenation |
| 4111 | [Count Consistent Subarrays I](4111-count-consistent-subarrays-i/solution.md) | Easy |  | All subarrays with running AND and min |
| 4116 | [Assign Umbrella on Rainy Days](4116-assign-umbrella-on-rainy-days/solution.md) | Easy |  | Day-by-day simulation with two counters |
| 4120 | [Count Dominant Elements](4120-count-dominant-elements/solution.md) | Easy |  | Single pass, compare without division |
| 4125 | [Find the Mirror Exception](4125-find-the-mirror-exception/solution.md) | Easy | Array, Hash Table, Math | Hash set lookup of each reversed value |
| 4134 | [K-Step Array Simulation](4134-k-step-array-simulation/solution.md) | Easy | Array, Simulation | Step-by-step simulation with a fresh copy per step |
| 4139 | [Longest Subsequence With Prime Differences I](4139-longest-subsequence-with-prime-differences-i/solution.md) | Easy | Array, Math, Dynamic Programming, Number Theory | O(n^2) DP over index gaps |
| 4144 | [Sum of Subarray Extremum Ratios I](4144-sum-of-subarray-extremum-ratios-i/solution.md) | Easy | Array, Math, Enumeration | Enumerate subarrays with running max/min |
| 4148 | [Total Character Score](4148-total-character-score/solution.md) | Easy | Hash Table, String, Counting | Count letters, cap by limit |
