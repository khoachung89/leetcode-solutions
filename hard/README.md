# Hard problems

244 solved. Back to the [main index](../README.md).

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
| 115 | [Distinct Subsequences](0115-distinct-subsequences/solution.md) | Hard | String, Dynamic Programming | Prefix-count DP on a 1D array, updated right to left |
| 123 | [Best Time to Buy and Sell Stock III](0123-best-time-to-buy-and-sell-stock-iii/solution.md) | Hard | Array, Dynamic Programming | State-machine DP with four running balances |
| 124 | [Binary Tree Maximum Path Sum](0124-binary-tree-maximum-path-sum/solution.md) | Hard | Dynamic Programming, Tree, Depth-First Search, Binary Tree, DP on Trees | Post-order DFS: best downward gain per node, answer bends at some node |
| 126 | [Word Ladder II](0126-word-ladder-ii/solution.md) | Hard | Hash Table, String, Backtracking, Breadth-First Search, Bidirectional Search | Level BFS recording parents, then backtrack from the end word |
| 127 | [Word Ladder](0127-word-ladder/solution.md) | Hard | Hash Table, String, Breadth-First Search, Bidirectional Search | Bidirectional BFS over one-letter changes |
| 132 | [Palindrome Partitioning II](0132-palindrome-partitioning-ii/solution.md) | Hard | String, Dynamic Programming | Prefix DP on minimum cuts, palindromes found by expanding around centers |
| 135 | [Candy](0135-candy/solution.md) | Hard | Array, Greedy | Two greedy passes, left-to-right then right-to-left |
| 140 | [Word Break II](0140-word-break-ii/solution.md) | Hard | Array, Hash Table, String, Dynamic Programming, Backtracking, Trie, Memoization | Backtracking with memoization on the suffix start index |
| 149 | [Max Points on a Line](0149-max-points-on-a-line/solution.md) | Hard | Array, Hash Table, Math, Geometry, Euclidean Algorithm, Greatest Common Divisor | Fix an anchor point and count reduced slopes in a hash map |
| 154 | [Find Minimum in Rotated Sorted Array II](0154-find-minimum-in-rotated-sorted-array-ii/solution.md) | Hard | Array, Binary Search | Binary search against the right end, shrinking by one on ties |
| 174 | [Dungeon Game](0174-dungeon-game/solution.md) | Hard | Array, Dynamic Programming, Matrix | Backward DP from the goal, one row of state |
| 188 | [Best Time to Buy and Sell Stock IV](0188-best-time-to-buy-and-sell-stock-iv/solution.md) | Hard | Array, Dynamic Programming | State-machine DP with k buy/sell pairs |
| 212 | [Word Search II](0212-word-search-ii/solution.md) | Hard | Array, String, Backtracking, Trie, Matrix | Trie-guided backtracking with branch pruning |
| 214 | [Shortest Palindrome](0214-shortest-palindrome/solution.md) | Hard | String, Rolling Hash, String Matching, Hash Function, Manacher, Z Algorithm, Knuth–Morris–Pratt Algorithm | KMP failure function on s + '#' + reverse(s) |
| 218 | [The Skyline Problem](0218-the-skyline-problem/solution.md) | Hard | Array, Divide and Conquer, Binary Indexed Tree, Segment Tree, Sweep Line, Sorting, Heap (Priority Queue), Ordered Set | Divide and conquer: merge two skylines like merge sort |
| 220 | [Contains Duplicate III](0220-contains-duplicate-iii/solution.md) | Hard | Array, Sliding Window, Sorting, Bucket Sort, Ordered Set | Sliding window of value buckets of width valueDiff + 1 |
| 224 | [Basic Calculator](0224-basic-calculator/solution.md) | Hard | Math, String, Stack, Recursion | Running sum with a stack saving (result, sign) at each parenthesis |
| 233 | [Number of Digit One](0233-number-of-digit-one/solution.md) | Hard | Math, Dynamic Programming, Recursion | Count ones per decimal position from the high, current and low parts |
| 239 | [Sliding Window Maximum](0239-sliding-window-maximum/solution.md) | Hard | Array, Queue, Sliding Window, Heap (Priority Queue), Monotonic Queue, Range Minimum/Maximum Query | Monotonic deque of indices with decreasing values |
| 273 | [Integer to English Words](0273-integer-to-english-words/solution.md) | Hard | Math, String, Recursion | Split into 3-digit groups with scale words |
| 282 | [Expression Add Operators](0282-expression-add-operators/solution.md) | Hard | Math, String, Backtracking | Backtracking that tracks the running value and the last term |
| 295 | [Find Median from Data Stream](0295-find-median-from-data-stream/solution.md) | Hard | Two Pointers, Design, Sorting, Heap (Priority Queue), Data Stream | Two heaps: max-heap for the lower half, min-heap for the upper half |
| 297 | [Serialize and Deserialize Binary Tree](0297-serialize-and-deserialize-binary-tree/solution.md) | Hard | String, Tree, Depth-First Search, Breadth-First Search, Design, Binary Tree | Level-order encoding with a null marker, rebuilt with a queue |
| 301 | [Remove Invalid Parentheses](0301-remove-invalid-parentheses/solution.md) | Hard | String, Backtracking, Breadth-First Search | Count the required removals, then backtrack keep/drop with a set |
| 312 | [Burst Balloons](0312-burst-balloons/solution.md) | Hard | Array, Dynamic Programming | Interval DP choosing the last balloon burst in each interval |
| 315 | [Count of Smaller Numbers After Self](0315-count-of-smaller-numbers-after-self/solution.md) | Hard | Array, Binary Search, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Ordered Set, Treap | Right-to-left scan with a Fenwick tree over compressed values |
| 321 | [Create Maximum Number](0321-create-maximum-number/solution.md) | Hard | Array, Two Pointers, Stack, Greedy, Monotonic Stack | Split k, monotonic-stack pick, greedy suffix merge |
| 327 | [Count of Range Sum](0327-count-of-range-sum/solution.md) | Hard | Array, Binary Search, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Ordered Set, Treap | Merge sort on prefix sums, counting across halves |
| 329 | [Longest Increasing Path in a Matrix](0329-longest-increasing-path-in-a-matrix/solution.md) | Hard | Array, Dynamic Programming, Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Memoization, Matrix, Directed Acyclic Graph | Topological sort by layers on the cell DAG |
| 330 | [Patching Array](0330-patching-array/solution.md) | Hard | Array, Greedy | Greedy reach of covered sums [1, miss) |
| 332 | [Reconstruct Itinerary](0332-reconstruct-itinerary/solution.md) | Hard | Array, String, Depth-First Search, Graph Theory, Sorting, Heap (Priority Queue), Eulerian Circuit, Eulerian Path, Semi-Eulerian Graph | Hierholzer's Eulerian path with sorted adjacency |
| 335 | [Self Crossing](0335-self-crossing/solution.md) | Hard | Array, Math, Geometry | Check the three local crossing patterns |
| 336 | [Palindrome Pairs](0336-palindrome-pairs/solution.md) | Hard | Array, Hash Table, String, Trie, Hash Function | Hash map of reversed words, split each word at every cut |
| 352 | [Data Stream as Disjoint Intervals](0352-data-stream-as-disjoint-intervals/solution.md) | Hard | Hash Table, Binary Search, Union-Find, Design, Data Stream, Ordered Set | Sorted list of disjoint intervals, binary search and merge with neighbours |
| 354 | [Russian Doll Envelopes](0354-russian-doll-envelopes/solution.md) | Hard | Array, Binary Search, Dynamic Programming, Sorting, Longest Increasing Subsequence | Sort by width asc / height desc, then LIS on heights with binary search |
| 363 | [Max Sum of Rectangle No Larger Than K](0363-max-sum-of-rectangle-no-larger-than-k/solution.md) | Hard | Array, Binary Search, Matrix, Prefix Sum, Ordered Set | Row band compression + sorted prefix sums with binary search |
| 381 | [Insert Delete GetRandom O(1) - Duplicates allowed](0381-insert-delete-getrandom-o1-duplicates-allowed/solution.md) | Hard | Array, Hash Table, Math, Design, Randomized | Array plus value-to-index-set map, swap with last on delete |
| 391 | [Perfect Rectangle](0391-perfect-rectangle/solution.md) | Hard | Array, Hash Table, Math, Geometry, Sweep Line | Area sum plus odd-corner set |
| 403 | [Frog Jump](0403-frog-jump/solution.md) | Hard | Array, Dynamic Programming | DP over (stone, last jump) with hash sets |
| 407 | [Trapping Rain Water II](0407-trapping-rain-water-ii/solution.md) | Hard | Array, Breadth-First Search, Heap (Priority Queue), Matrix | Min-heap flood fill from the border inward |
| 410 | [Split Array Largest Sum](0410-split-array-largest-sum/solution.md) | Hard | Array, Binary Search, Dynamic Programming, Greedy, Prefix Sum | Binary search on the answer with a greedy check |
| 420 | [Strong Password Checker](0420-strong-password-checker/solution.md) | Hard | String, Greedy, Heap (Priority Queue) | Case analysis on length with greedy deletions on runs by length mod 3 |
| 432 | [All O`one Data Structure](0432-all-oone-data-structure/solution.md) | Hard | Hash Table, Linked List, Design, Doubly-Linked List | Hash map into a doubly linked list of count buckets |
| 440 | [K-th Smallest in Lexicographical Order](0440-k-th-smallest-in-lexicographical-order/solution.md) | Hard | Trie | Walk an implicit denary trie, skipping whole subtrees by size |
| 446 | [Arithmetic Slices II - Subsequence](0446-arithmetic-slices-ii-subsequence/solution.md) | Hard | Array, Dynamic Programming | DP over (end index, difference) with hash maps |
| 458 | [Poor Pigs](0458-poor-pigs/solution.md) | Hard | Math, Dynamic Programming, Combinatorics | Math: each pig is a base-(T+1) digit |
| 460 | [LFU Cache](0460-lfu-cache/solution.md) | Hard | Hash Table, Linked List, Design, Doubly-Linked List | Hash maps of key nodes and frequency lists |
| 466 | [Count The Repetitions](0466-count-the-repetitions/solution.md) | Hard | Two Pointers, String, Dynamic Programming | Greedy matching with cycle detection on the position in s2 |
| 472 | [Concatenated Words](0472-concatenated-words/solution.md) | Hard | Array, String, Dynamic Programming, Depth-First Search, Trie, Sorting | Sort by length, then word-break DP against shorter words |
| 479 | [Largest Palindrome Product](0479-largest-palindrome-product/solution.md) | Hard | Math, Enumeration | Enumerate palindromes from the top and solve a quadratic for the factors |
| 480 | [Sliding Window Median](0480-sliding-window-median/solution.md) | Hard | Array, Hash Table, Sliding Window, Heap (Priority Queue), Treap | Two heaps with lazy deletion |
| 483 | [Smallest Good Base](0483-smallest-good-base/solution.md) | Hard | Math, Binary Search | Try each digit count, binary search the base |
| 488 | [Zuma Game](0488-zuma-game/solution.md) | Hard | String, Dynamic Programming, Stack, Breadth-First Search, Memoization | BFS over board states with pruned insertions |
| 493 | [Reverse Pairs](0493-reverse-pairs/solution.md) | Hard | Array, Binary Search, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Ordered Set, Treap | Merge sort counting across halves |
| 502 | [IPO](0502-ipo/solution.md) | Hard | Array, Greedy, Sorting, Heap (Priority Queue) | Greedy: sort by capital, max-heap of affordable profits |
| 514 | [Freedom Trail](0514-freedom-trail/solution.md) | Hard | String, Dynamic Programming, Depth-First Search, Breadth-First Search | DP over key letters and ring positions of each letter |
| 517 | [Super Washing Machines](0517-super-washing-machines/solution.md) | Hard | Array, Greedy | Greedy bound on boundary flow and per-machine surplus |
| 546 | [Remove Boxes](0546-remove-boxes/solution.md) | Hard | Array, Dynamic Programming, Memoization | Interval DP with an extra 'glued boxes' dimension (memoized) |
| 552 | [Student Attendance Record II](0552-student-attendance-record-ii/solution.md) | Hard | Dynamic Programming | Bottom-up DP over (absences, trailing lates) states |
| 564 | [Find the Closest Palindrome](0564-find-the-closest-palindrome/solution.md) | Hard | Math, String | Candidate palindromes from the mirrored left half |
| 587 | [Erect the Fence](0587-erect-the-fence/solution.md) | Hard | Array, Math, Geometry, Convex Hull, Polygons | Andrew's monotone chain keeping collinear points |
| 591 | [Tag Validator](0591-tag-validator/solution.md) | Hard | String, Stack | Left-to-right parser with a stack of open tags |
| 600 | [Non-negative Integers without Consecutive Ones](0600-non-negative-integers-without-consecutive-ones/solution.md) | Hard | Dynamic Programming | Digit DP on bits with Fibonacci counts |
| 629 | [K Inverse Pairs Array](0629-k-inverse-pairs-array/solution.md) | Hard | Dynamic Programming | DP over inserting the largest number, with a sliding-window sum |
| 630 | [Course Schedule III](0630-course-schedule-iii/solution.md) | Hard | Array, Greedy, Sorting, Heap (Priority Queue) | Sort by deadline, max-heap of durations, drop the longest when late |
| 632 | [Smallest Range Covering Elements from K Lists](0632-smallest-range-covering-elements-from-k-lists/solution.md) | Hard | Array, Hash Table, Greedy, Sliding Window, Sorting, Heap (Priority Queue) | K-way merge with a min-heap and a running maximum |
| 639 | [Decode Ways II](0639-decode-ways-ii/solution.md) | Hard | String, Dynamic Programming | Linear DP with per-character and per-pair counts |
| 664 | [Strange Printer](0664-strange-printer/solution.md) | Hard | String, Dynamic Programming | Interval DP: the last letter joins the turn of an earlier equal letter |
| 668 | [Kth Smallest Number in Multiplication Table](0668-kth-smallest-number-in-multiplication-table/solution.md) | Hard | Math, Binary Search | Binary search on the answer, counting entries <= mid row by row |
| 675 | [Cut Off Trees for Golf Event](0675-cut-off-trees-for-golf-event/solution.md) | Hard | Array, Breadth-First Search, Heap (Priority Queue), Matrix | Sort trees by height, then BFS for the shortest walk between consecutive targets |
| 679 | [24 Game](0679-24-game/solution.md) | Hard | Array, Math, Backtracking | Backtracking: merge any two numbers with any operation until one value is left |
| 685 | [Redundant Connection II](0685-redundant-connection-ii/solution.md) | Hard | Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Two-parent candidates plus union-find cycle check |
| 689 | [Maximum Sum of 3 Non-Overlapping Subarrays](0689-maximum-sum-of-3-non-overlapping-subarrays/solution.md) | Hard | Array, Dynamic Programming, Sliding Window, Prefix Sum | Window sums with best-left and best-right arrays |
| 691 | [Stickers to Spell Word](0691-stickers-to-spell-word/solution.md) | Hard | Array, Hash Table, String, Dynamic Programming, Backtracking, Bit Manipulation, Memoization, Bitmask | Bitmask DP over covered target positions |
| 699 | [Falling Squares](0699-falling-squares/solution.md) | Hard | Array, Segment Tree, Ordered Set | Coordinate compression + segment tree with range assign / range max |
| 710 | [Random Pick with Blacklist](0710-random-pick-with-blacklist/solution.md) | Hard | Array, Hash Table, Math, Binary Search, Sorting, Randomized | Draw from a shrunk range and remap blacklisted numbers to the tail |
| 715 | [Range Module](0715-range-module/solution.md) | Hard | Design, Segment Tree, Ordered Set | Sorted disjoint intervals, merge on add and split on remove |
| 719 | [Find K-th Smallest Pair Distance](0719-find-k-th-smallest-pair-distance/solution.md) | Hard | Array, Two Pointers, Binary Search, Sorting | Binary search on the answer with a sliding-window count |
| 726 | [Number of Atoms](0726-number-of-atoms/solution.md) | Hard | Hash Table, String, Stack, Sorting | Stack of counters for nested groups |
| 730 | [Count Different Palindromic Subsequences](0730-count-different-palindromic-subsequences/solution.md) | Hard | String, Dynamic Programming | Interval DP over distinct palindromes |
| 732 | [My Calendar III](0732-my-calendar-iii/solution.md) | Hard | Binary Search, Design, Segment Tree, Prefix Sum, Ordered Set | Sweep line over a sorted map of +1/-1 events |
| 736 | [Parse Lisp Expression](0736-parse-lisp-expression/solution.md) | Hard | Hash Table, String, Stack, Recursion | Recursive descent parser with a scope stack |
| 741 | [Cherry Pickup](0741-cherry-pickup/solution.md) | Hard | Array, Dynamic Programming, Matrix | DP on two simultaneous walkers by step count |
| 745 | [Prefix and Suffix Search](0745-prefix-and-suffix-search/solution.md) | Hard | Array, Hash Table, String, Design, Trie | Hash map of every prefix#suffix pair |
| 749 | [Contain Virus](0749-contain-virus/solution.md) | Hard | Array, Depth-First Search, Breadth-First Search, Matrix, Simulation | Repeated flood fill simulation |
| 753 | [Cracking the Safe](0753-cracking-the-safe/solution.md) | Hard | String, Depth-First Search, Graph Theory, Eulerian Circuit, Eulerian Path, Eulerian Graph | Euler circuit on the de Bruijn graph (Hierholzer) |
| 757 | [Set Intersection Size At Least Two](0757-set-intersection-size-at-least-two/solution.md) | Hard | Array, Greedy, Sorting | Greedy by right end, keeping the two largest chosen points |
| 761 | [Special Binary String](0761-special-binary-string/solution.md) | Hard | String, Divide and Conquer, Sorting | Divide and conquer: split into top-level special blocks, recurse, sort descending |
| 765 | [Couples Holding Hands](0765-couples-holding-hands/solution.md) | Hard | Greedy, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Greedy swap with a position index (cycles of couples) |
| 768 | [Max Chunks To Make Sorted II](0768-max-chunks-to-make-sorted-ii/solution.md) | Hard | Array, Stack, Greedy, Sorting, Monotonic Stack | Monotonic stack of chunk maxima |
| 770 | [Basic Calculator IV](0770-basic-calculator-iv/solution.md) | Hard | Hash Table, Math, String, Stack, Recursion | Recursive descent parser over polynomials keyed by sorted variable lists |
| 773 | [Sliding Puzzle](0773-sliding-puzzle/solution.md) | Hard | Array, Dynamic Programming, Backtracking, Breadth-First Search, Memoization, Matrix, Heuristic Search, Bidirectional Search, A* Search | BFS over board states |
| 778 | [Swim in Rising Water](0778-swim-in-rising-water/solution.md) | Hard | Array, Binary Search, Depth-First Search, Breadth-First Search, Union-Find, Minimax, Heap (Priority Queue), Matrix, Dijkstra's Algorithm | Union-find, flooding cells in order of elevation |
| 780 | [Reaching Points](0780-reaching-points/solution.md) | Hard | Math, Euclidean Algorithm, Greatest Common Divisor | Work backwards with modulo (Euclid style) |
| 782 | [Transform to Chessboard](0782-transform-to-chessboard/solution.md) | Hard | Array, Math, Bit Manipulation, Matrix | Row/column pattern checks and mismatch counting |
| 793 | [Preimage Size of Factorial Zeroes Function](0793-preimage-size-of-factorial-zeroes-function/solution.md) | Hard | Math, Binary Search | Binary search on a monotone function (lower bounds of k and k + 1) |
| 798 | [Smallest Rotation with Highest Score](0798-smallest-rotation-with-highest-score/solution.md) | Hard | Array, Prefix Sum | Difference array over rotations (each element scores on a cyclic range of k) |
| 801 | [Minimum Swaps To Make Sequences Increasing](0801-minimum-swaps-to-make-sequences-increasing/solution.md) | Hard | Array, Dynamic Programming | DP with two states per index: keep or swap |
| 803 | [Bricks Falling When Hit](0803-bricks-falling-when-hit/solution.md) | Hard | Array, Union-Find, Matrix | Reverse the hits and union-find with a roof node |
| 805 | [Split Array With Same Average](0805-split-array-with-same-average/solution.md) | Hard | Array, Hash Table, Math, Dynamic Programming, Bit Manipulation, Meet in the Middle, Bitmask | Meet in the middle on shifted subset sums |
| 810 | [Chalkboard XOR Game](0810-chalkboard-xor-game/solution.md) | Hard | Array, Math, Bit Manipulation, Brainteaser, Game Theory, Zero-Sum Game, Impartial Game | Parity argument (game theory) |
| 815 | [Bus Routes](0815-bus-routes/solution.md) | Hard | Array, Hash Table, Breadth-First Search | Level BFS where one level is one bus ride; each route expanded once |
| 818 | [Race Car](0818-race-car/solution.md) | Hard | Dynamic Programming, Heuristic Search, A* Search | Bottom-up DP over distance: overshoot to 2^n - 1 or stop at 2^(n-1) - 1 and back up |
| 827 | [Making A Large Island](0827-making-a-large-island/solution.md) | Hard | Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix | Label islands with their sizes, then try each water cell with its distinct neighbours |
| 828 | [Count Unique Characters of All Substrings of a Given String](0828-count-unique-characters-of-all-substrings-of-a-given-string/solution.md) | Hard | Hash Table, String, Dynamic Programming | Contribution counting with previous and next occurrence |
| 829 | [Consecutive Numbers Sum](0829-consecutive-numbers-sum/solution.md) | Hard | Math, Enumeration | Enumerate the length of the run up to sqrt(2n) |
| 834 | [Sum of Distances in Tree](0834-sum-of-distances-in-tree/solution.md) | Hard | Dynamic Programming, Tree, Depth-First Search, Graph Theory, DP on Trees | Re-rooting DP with subtree sizes |
| 839 | [Similar String Groups](0839-similar-string-groups/solution.md) | Hard | Array, Hash Table, String, Depth-First Search, Breadth-First Search, Union-Find | Union-find over all similar pairs |
| 843 | [Guess the Word](0843-guess-the-word/solution.md) | Hard | Array, Math, String, Minimax, Interactive, Game Theory | Minimax guess, then keep only words consistent with the reply |
| 847 | [Shortest Path Visiting All Nodes](0847-shortest-path-visiting-all-nodes/solution.md) | Hard | Dynamic Programming, Bit Manipulation, Breadth-First Search, Graph Theory, Bitmask | Multi-source BFS over (node, visited bitmask) states |
| 850 | [Rectangle Area II](0850-rectangle-area-ii/solution.md) | Hard | Array, Segment Tree, Sweep Line, Ordered Set | Sweep line over x with coordinate-compressed y coverage counts |
| 854 | [K-Similar Strings](0854-k-similar-strings/solution.md) | Hard | Hash Table, String, Breadth-First Search | BFS over strings, only swapping to fix the first wrong position |
| 857 | [Minimum Cost to Hire K Workers](0857-minimum-cost-to-hire-k-workers/solution.md) | Hard | Array, Greedy, Sorting, Heap (Priority Queue) | Sort by wage/quality ratio, max-heap keeps the k smallest qualities |
| 862 | [Shortest Subarray with Sum at Least K](0862-shortest-subarray-with-sum-at-least-k/solution.md) | Hard | Array, Binary Search, Queue, Sliding Window, Heap (Priority Queue), Prefix Sum, Monotonic Queue | Prefix sums with a monotonic deque of increasing prefix values |
| 864 | [Shortest Path to Get All Keys](0864-shortest-path-to-get-all-keys/solution.md) | Hard | Array, Bit Manipulation, Breadth-First Search, Matrix | BFS over (cell, collected-keys bitmask) states |
| 871 | [Minimum Number of Refueling Stops](0871-minimum-number-of-refueling-stops/solution.md) | Hard | Array, Dynamic Programming, Greedy, Heap (Priority Queue) | Greedy with a max-heap of passed stations |
| 878 | [Nth Magical Number](0878-nth-magical-number/solution.md) | Hard | Math, Binary Search, Least Common Multiple, Inclusion-Exclusion Principle | Binary search on the answer with inclusion-exclusion |
| 879 | [Profitable Schemes](0879-profitable-schemes/solution.md) | Hard | Array, Dynamic Programming, Knapsack Problem, 0-1 Knapsack | 0/1 knapsack DP with capped profit |
| 882 | [Reachable Nodes In Subdivided Graph](0882-reachable-nodes-in-subdivided-graph/solution.md) | Hard | Graph Theory, Heap (Priority Queue), Shortest Path, Dijkstra's Algorithm | Dijkstra, then count partial walks along each edge |
| 887 | [Super Egg Drop](0887-super-egg-drop/solution.md) | Hard | Math, Binary Search, Dynamic Programming | Reverse DP: floors coverable with m moves and j eggs |
| 891 | [Sum of Subsequence Widths](0891-sum-of-subsequence-widths/solution.md) | Hard | Array, Math, Sorting | Sort, then count each element's contribution as max minus as min with powers of two |
| 895 | [Maximum Frequency Stack](0895-maximum-frequency-stack/solution.md) | Hard | Hash Table, Stack, Design, Ordered Set | One stack per frequency level plus a count map |
| 899 | [Orderly Queue](0899-orderly-queue/solution.md) | Hard | Math, String, Sorting, Lexicographically Minimal String Rotation | Case split: k = 1 gives the minimal rotation, k >= 2 allows sorting |
| 902 | [Numbers At Most N Given Digit Set](0902-numbers-at-most-n-given-digit-set/solution.md) | Hard | Array, Math, String, Binary Search, Dynamic Programming | Count shorter numbers by powers, then walk the digits of n |
| 903 | [Valid Permutations for DI Sequence](0903-valid-permutations-for-di-sequence/solution.md) | Hard | String, Dynamic Programming, Prefix Sum | DP over the rank of the last element with prefix sums |
| 906 | [Super Palindromes](0906-super-palindromes/solution.md) | Hard | Math, String, Enumeration | Enumerate palindromic roots from their halves and test the squares |
| 913 | [Cat and Mouse](0913-cat-and-mouse/solution.md) | Hard | Math, Dynamic Programming, Graph Theory, Topological Sort, Memoization, Minimax, Game Theory, Zero-Sum Game | Retrograde BFS over (mouse, cat, turn) states |
| 920 | [Number of Music Playlists](0920-number-of-music-playlists/solution.md) | Hard | Math, Dynamic Programming, Combinatorics | DP over length and distinct songs used |
| 924 | [Minimize Malware Spread](0924-minimize-malware-spread/solution.md) | Hard | Array, Hash Table, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Union-find components, count infected per component |
| 927 | [Three Equal Parts](0927-three-equal-parts/solution.md) | Hard | Array, Math | Count ones, align three pointers from each part's first one |
| 928 | [Minimize Malware Spread II](0928-minimize-malware-spread-ii/solution.md) | Hard | Array, Hash Table, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory | Union-find on clean nodes, count infected neighbours per component |
| 936 | [Stamping The Sequence](0936-stamping-the-sequence/solution.md) | Hard | String, Stack, Greedy, Queue | Reverse greedy: un-stamp matching windows with a queue |
| 940 | [Distinct Subsequences II](0940-distinct-subsequences-ii/solution.md) | Hard | String, Dynamic Programming | DP counting distinct subsequences by last letter |
| 943 | [Find the Shortest Superstring](0943-find-the-shortest-superstring/solution.md) | Hard | Array, String, Dynamic Programming, Bit Manipulation, Bitmask, Hamiltonian Path | Bitmask DP over (used words, last word) maximizing overlap |
| 952 | [Largest Component Size by Common Factor](0952-largest-component-size-by-common-factor/solution.md) | Hard | Array, Hash Table, Math, Union-Find, Number Theory, Prime Factorization | Union-find through prime factors |
| 956 | [Tallest Billboard](0956-tallest-billboard/solution.md) | Hard | Array, Dynamic Programming, Meet in the Middle, Knapsack Problem, 0-1 Knapsack | DP over height difference (0-1 knapsack) |
| 960 | [Delete Columns to Make Sorted III](0960-delete-columns-to-make-sorted-iii/solution.md) | Hard | Array, String, Dynamic Programming | Longest increasing subsequence over columns |
| 964 | [Least Operators to Express Number](0964-least-operators-to-express-number/solution.md) | Hard | Math, Dynamic Programming, Memoization | Digit DP in base x with exact and carry states |
| 968 | [Binary Tree Cameras](0968-binary-tree-cameras/solution.md) | Hard | Dynamic Programming, Tree, Depth-First Search, Binary Tree, DP on Trees | Greedy post-order with three node states |
| 972 | [Equal Rational Numbers](0972-equal-rational-numbers/solution.md) | Hard | Math, String | Convert each decimal to an exact reduced fraction |
| 975 | [Odd Even Jump](0975-odd-even-jump/solution.md) | Hard | Array, Dynamic Programming, Stack, Sorting, Monotonic Stack, Ordered Set | Next-jump targets via sorted indices and a monotonic stack, then DP from the right |
| 980 | [Unique Paths III](0980-unique-paths-iii/solution.md) | Hard | Array, Backtracking, Bit Manipulation, Matrix, Hamiltonian Path | Backtracking DFS counting the cells still to visit |
| 982 | [Triples with Bitwise AND Equal To Zero](0982-triples-with-bitwise-and-equal-to-zero/solution.md) | Hard | Array, Hash Table, Bit Manipulation | Count pair ANDs, then sum over subsets for the third element |
| 987 | [Vertical Order Traversal of a Binary Tree](0987-vertical-order-traversal-of-a-binary-tree/solution.md) | Hard | Hash Table, Tree, Depth-First Search, Breadth-First Search, Sorting, Binary Tree | DFS with coordinates, then sort by (column, row, value) |
| 992 | [Subarrays with K Different Integers](0992-subarrays-with-k-different-integers/solution.md) | Hard | Array, Hash Table, Sliding Window, Counting | Sliding window: atMost(k) - atMost(k - 1) |
| 995 | [Minimum Number of K Consecutive Bit Flips](0995-minimum-number-of-k-consecutive-bit-flips/solution.md) | Hard | Array, Bit Manipulation, Queue, Sliding Window, Prefix Sum, Brute-Force Search | Greedy left-to-right flips with a difference array of active flips |
| 996 | [Number of Squareful Arrays](0996-number-of-squareful-arrays/solution.md) | Hard | Array, Hash Table, Math, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask | Backtracking over distinct permutations with square-sum pruning |
| 1000 | [Minimum Cost to Merge Stones](1000-minimum-cost-to-merge-stones/solution.md) | Hard | Array, Dynamic Programming, Prefix Sum | Interval DP with splits stepping by k - 1 and prefix sums |
| 1001 | [Grid Illumination](1001-grid-illumination/solution.md) | Hard | Array, Hash Table | Hash counters per row, column and both diagonals |
| 1012 | [Numbers With Repeated Digits](1012-numbers-with-repeated-digits/solution.md) | Hard | Math, Dynamic Programming | Digit counting: count numbers with all distinct digits, subtract |
| 1028 | [Recover a Tree From Preorder Traversal](1028-recover-a-tree-from-preorder-traversal/solution.md) | Hard | String, Tree, Depth-First Search, Binary Tree | Stack of the current path indexed by depth |
| 1032 | [Stream of Characters](1032-stream-of-characters/solution.md) | Hard | Array, String, Design, Trie, Data Stream, Aho–Corasick Algorithm | Trie of reversed words, walked from the newest letter |
| 1036 | [Escape a Large Maze](1036-escape-a-large-maze/solution.md) | Hard | Array, Hash Table, Depth-First Search, Breadth-First Search, Bidirectional Search | BFS capped by the largest area the blocks can enclose, from both ends |
| 1044 | [Longest Duplicate Substring](1044-longest-duplicate-substring/solution.md) | Hard | String, Binary Search, Sliding Window, Rolling Hash, Suffix Array, Hash Function, Suffix Automaton, Suffix Tree, Z Algorithm, Boyer–Moore String-Search Algorithm | Binary search on length with a Rabin-Karp rolling hash |
| 1074 | [Number of Submatrices That Sum to Target](1074-number-of-submatrices-that-sum-to-target/solution.md) | Hard | Array, Hash Table, Matrix, Prefix Sum | Fix a row band, then count 1D subarray sums with prefix sums and a hash map |
| 1092 | [Shortest Common Supersequence](1092-shortest-common-supersequence/solution.md) | Hard | String, Dynamic Programming, Longest Common Subsequence | LCS table and reconstruction |
| 1095 | [Find in Mountain Array](1095-find-in-mountain-array/solution.md) | Hard | Array, Binary Search, Interactive, Ternary Search | Three binary searches |
| 1096 | [Brace Expansion II](1096-brace-expansion-ii/solution.md) | Hard | Hash Table, String, Backtracking, Stack, Breadth-First Search, Sorting | Recursive descent parser: union of concatenation products of sets |
| 1106 | [Parsing A Boolean Expression](1106-parsing-a-boolean-expression/solution.md) | Hard | String, Stack, Recursion | Stack: reduce each group when its ')' arrives |
| 1125 | [Smallest Sufficient Team](1125-smallest-sufficient-team/solution.md) | Hard | Array, Dynamic Programming, Bit Manipulation, Bitmask | Bitmask DP over covered skill sets with parent pointers |
| 1147 | [Longest Chunked Palindrome Decomposition](1147-longest-chunked-palindrome-decomposition/solution.md) | Hard | Two Pointers, String, Dynamic Programming, Greedy, Rolling Hash, Hash Function | Greedy: match the shortest equal prefix and suffix, then recurse inward |
| 1157 | [Online Majority Element In Subarray](1157-online-majority-element-in-subarray/solution.md) | Hard | Array, Binary Search, Design, Binary Indexed Tree, Segment Tree, Sqrt Decomposition, Boyer–Moore Majority Vote Algorithm | Segment tree of Boyer-Moore votes + binary search on positions |
| 1163 | [Last Substring in Lexicographical Order](1163-last-substring-in-lexicographical-order/solution.md) | Hard | Two Pointers, String, Lyndon Factorization | Two candidate starts with skip-ahead comparison |
| 1172 | [Dinner Plate Stacks](1172-dinner-plate-stacks/solution.md) | Hard | Hash Table, Stack, Design, Heap (Priority Queue) | List of stacks plus a lazy min-heap of indexes with room |
| 1178 | [Number of Valid Words for Each Puzzle](1178-number-of-valid-words-for-each-puzzle/solution.md) | Hard | Array, Hash Table, String, Bit Manipulation, Trie | Letter bitmasks counted in a hash map, then subset enumeration per puzzle |
| 1187 | [Make Array Strictly Increasing](1187-make-array-strictly-increasing/solution.md) | Hard | Array, Binary Search, Dynamic Programming, Sorting, Longest Increasing Subsequence | DP over last value with binary search in sorted arr2 |
| 1192 | [Critical Connections in a Network](1192-critical-connections-in-a-network/solution.md) | Hard | Depth-First Search, Graph Theory, Biconnected Component, Bridge (Graph) | Tarjan's bridge finding (discovery time and low-link, iterative DFS) |
| 1203 | [Sort Items by Groups Respecting Dependencies](1203-sort-items-by-groups-respecting-dependencies/solution.md) | Hard | Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Directed Acyclic Graph | Two-level topological sort (groups, then items) |
| 1206 | [Design Skiplist](1206-design-skiplist/solution.md) | Hard | Linked List, Design | Skip list with randomized tower heights |
| 1210 | [Minimum Moves to Reach Target with Rotations](1210-minimum-moves-to-reach-target-with-rotations/solution.md) | Hard | Array, Breadth-First Search, Matrix | BFS over (row, col, orientation) states |
| 1220 | [Count Vowels Permutation](1220-count-vowels-permutation/solution.md) | Hard | Dynamic Programming | DP over the last letter (5 rolling counters) |
| 1223 | [Dice Roll Simulation](1223-dice-roll-simulation/solution.md) | Hard | Array, Dynamic Programming | DP over (last face, current run length) |
| 1224 | [Maximum Equal Frequency](1224-maximum-equal-frequency/solution.md) | Hard | Array, Hash Table | Counts of counts, checking three shapes per prefix |
| 1235 | [Maximum Profit in Job Scheduling](1235-maximum-profit-in-job-scheduling/solution.md) | Hard | Array, Binary Search, Dynamic Programming, Sorting | DP over jobs sorted by end time with binary search |
| 1240 | [Tiling a Rectangle with the Fewest Squares](1240-tiling-a-rectangle-with-the-fewest-squares/solution.md) | Hard | Backtracking | Skyline backtracking with branch-and-bound pruning |
| 1250 | [Check If It Is a Good Array](1250-check-if-it-is-a-good-array/solution.md) | Hard | Array, Math, Number Theory, Bézout's Lemma, Euclidean Algorithm, Greatest Common Divisor, Extended Euclidean Algorithm | GCD of all numbers (Bezout's identity) |
| 1255 | [Maximum Score Words Formed by Letters](1255-maximum-score-words-formed-by-letters/solution.md) | Hard | Array, Hash Table, String, Dynamic Programming, Backtracking, Bit Manipulation, Counting, Bitmask | Backtracking over subsets of words with letter counts |
| 1263 | [Minimum Moves to Move a Box to Their Target Location](1263-minimum-moves-to-move-a-box-to-their-target-location/solution.md) | Hard | Array, Breadth-First Search, Heap (Priority Queue), Matrix | 0-1 BFS over (box, player) states |
| 1269 | [Number of Ways to Stay in the Same Place After Some Steps](1269-number-of-ways-to-stay-in-the-same-place-after-some-steps/solution.md) | Hard | Dynamic Programming | Position DP over steps, width capped at steps / 2 + 1 |
| 1278 | [Palindrome Partitioning III](1278-palindrome-partitioning-iii/solution.md) | Hard | String, Dynamic Programming | Interval cost table plus partition DP over (parts, prefix) |
| 1284 | [Minimum Number of Flips to Convert Binary Matrix to Zero Matrix](1284-minimum-number-of-flips-to-convert-binary-matrix-to-zero-matrix/solution.md) | Hard | Array, Hash Table, Bit Manipulation, Breadth-First Search, Matrix | BFS over bitmask states |
| 1289 | [Minimum Falling Path Sum II](1289-minimum-falling-path-sum-ii/solution.md) | Hard | Array, Dynamic Programming, Matrix | Row-by-row DP keeping the two smallest sums |
| 1293 | [Shortest Path in a Grid with Obstacles Elimination](1293-shortest-path-in-a-grid-with-obstacles-elimination/solution.md) | Hard | Array, Breadth-First Search, Matrix | BFS over (cell, eliminations left) |
| 1298 | [Maximum Candies You Can Get from Boxes](1298-maximum-candies-you-can-get-from-boxes/solution.md) | Hard | Array, Breadth-First Search, Graph Theory | BFS that opens a box once it is both held and unlockable |
| 1301 | [Number of Paths with Max Score](1301-number-of-paths-with-max-score/solution.md) | Hard | Array, Dynamic Programming, Matrix | Grid DP storing (best score, count of best paths) |
| 1307 | [Verbal Arithmetic Puzzle](1307-verbal-arithmetic-puzzle/solution.md) | Hard | Array, Math, String, Backtracking | Column-by-column backtracking with carry, result digit forced |
| 1312 | [Minimum Insertion Steps to Make a String Palindrome](1312-minimum-insertion-steps-to-make-a-string-palindrome/solution.md) | Hard | String, Dynamic Programming | Interval DP on s[i..j] with a 1D rolling array |
| 1316 | [Distinct Echo Substrings](1316-distinct-echo-substrings/solution.md) | Hard | String, Trie, Rolling Hash, Suffix Array, Hash Function, Suffix Automaton, Suffix Tree | Longest-common-prefix DP with first-occurrence test |
| 1320 | [Minimum Distance to Type a Word Using Two Fingers](1320-minimum-distance-to-type-a-word-using-two-fingers/solution.md) | Hard | String, Dynamic Programming | DP over the idle finger's position |
| 1326 | [Minimum Number of Taps to Open to Water a Garden](1326-minimum-number-of-taps-to-open-to-water-a-garden/solution.md) | Hard | Array, Dynamic Programming, Greedy | Interval cover as Jump Game II greedy |
| 1330 | [Reverse Subarray To Maximize Array Value](1330-reverse-subarray-to-maximize-array-value/solution.md) | Hard | Array, Math, Greedy | Boundary-pair gain analysis (max of mins vs min of maxes) |
| 1335 | [Minimum Difficulty of a Job Schedule](1335-minimum-difficulty-of-a-job-schedule/solution.md) | Hard | Array, Dynamic Programming | Partition DP over days with a running max |
| 1340 | [Jump Game V](1340-jump-game-v/solution.md) | Hard | Array, Dynamic Programming, Sorting | DP over indices sorted by height |
| 1345 | [Jump Game IV](1345-jump-game-iv/solution.md) | Hard | Array, Hash Table, Breadth-First Search | BFS, clearing each value group after its first use |
| 1349 | [Maximum Students Taking Exam](1349-maximum-students-taking-exam/solution.md) | Hard | Array, Dynamic Programming, Bit Manipulation, Matrix, Bitmask, Maximum Flow, Maximum Matching, Bipartite Graph, Edmonds–Karp Algorithm, MPM Algorithm, Push-Relabel Algorithm, Minimum Cut, Matching (Graph), Flow Network, Dinic's Algorithm | Row-by-row bitmask DP |
| 1354 | [Construct Target Array With Multiple Sums](1354-construct-target-array-with-multiple-sums/solution.md) | Hard | Array, Heap (Priority Queue) | Reverse simulation with a max-heap and modulo |
| 1359 | [Count All Valid Pickup and Delivery Options](1359-count-all-valid-pickup-and-delivery-options/solution.md) | Hard | Math, Dynamic Programming, Combinatorics | Counting by insertion: product of i(2i-1) |
| 1363 | [Largest Multiple of Three](1363-largest-multiple-of-three/solution.md) | Hard | Array, Math, Dynamic Programming, Greedy, Sorting | Digit counting with greedy removal by remainder mod 3 |
| 1368 | [Minimum Cost to Make at Least One Valid Path in a Grid](1368-minimum-cost-to-make-at-least-one-valid-path-in-a-grid/solution.md) | Hard | Array, Breadth-First Search, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path, 0-1 BFS, Dijkstra's Algorithm | 0-1 BFS (deque shortest path with edge weights 0 and 1) |
| 1373 | [Maximum Sum BST in Binary Tree](1373-maximum-sum-bst-in-binary-tree/solution.md) | Hard | Dynamic Programming, Tree, Depth-First Search, Binary Search Tree, Binary Tree, DP on Trees | Post-order DP returning (is BST, min, max, sum) per subtree |
| 1377 | [Frog Position After T Seconds](1377-frog-position-after-t-seconds/solution.md) | Hard | Tree, Depth-First Search, Breadth-First Search, Graph Theory | BFS with path probabilities |
| 1383 | [Maximum Performance of a Team](1383-maximum-performance-of-a-team/solution.md) | Hard | Array, Greedy, Sorting, Heap (Priority Queue) | Sort by efficiency and keep top-k speeds in a min-heap |
| 1388 | [Pizza With 3n Slices](1388-pizza-with-3n-slices/solution.md) | Hard | Array, Dynamic Programming, Greedy, Heap (Priority Queue) | Circular DP choosing non-adjacent slices |
| 1392 | [Longest Happy Prefix](1392-longest-happy-prefix/solution.md) | Hard | String, Rolling Hash, String Matching, Hash Function, Z Algorithm, Knuth–Morris–Pratt Algorithm | KMP prefix function |
| 1397 | [Find All Good Strings](1397-find-all-good-strings/solution.md) | Hard | String, Dynamic Programming, String Matching | Digit DP with a KMP automaton |
| 1402 | [Reducing Dishes](1402-reducing-dishes/solution.md) | Hard | Array, Dynamic Programming, Greedy, Sorting | Sort descending, add dishes while the running suffix sum stays positive |
| 1406 | [Stone Game III](1406-stone-game-iii/solution.md) | Hard | Array, Math, Dynamic Programming, Minimax, Game Theory, Zero-Sum Game | Suffix DP on score difference (minimax) |
| 1411 | [Number of Ways to Paint N × 3 Grid](1411-number-of-ways-to-paint-n-3-grid/solution.md) | Hard | Dynamic Programming, Graph Coloring | Row-pattern DP with two classes (ABA and ABC) |
| 1416 | [Restore The Array](1416-restore-the-array/solution.md) | Hard | String, Dynamic Programming | Suffix DP trying every next number of at most len(k) digits |
| 1420 | [Build Array Where You Can Find The Maximum Exactly K Comparisons](1420-build-array-where-you-can-find-the-maximum-exactly-k-comparisons/solution.md) | Hard | Dynamic Programming, Prefix Sum | DP over (length, current max, cost) with a running prefix sum over smaller maxima |
| 1425 | [Constrained Subsequence Sum](1425-constrained-subsequence-sum/solution.md) | Hard | Array, Dynamic Programming, Queue, Sliding Window, Heap (Priority Queue), Monotonic Queue | DP with a monotonic deque giving the best dp value in the last k positions |
| 1434 | [Number of Ways to Wear Different Hats to Each Other](1434-number-of-ways-to-wear-different-hats-to-each-other/solution.md) | Hard | Array, Dynamic Programming, Bit Manipulation, Bitmask, Bipartite Graph, Matching (Graph), Perfect Matching | Bitmask DP over people, iterating over hats |
| 1439 | [Find the Kth Smallest Sum of a Matrix With Sorted Rows](1439-find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows/solution.md) | Hard | Array, Binary Search, Heap (Priority Queue), Matrix | Merge rows one by one, keeping only the k smallest partial sums |
| 1444 | [Number of Ways of Cutting a Pizza](1444-number-of-ways-of-cutting-a-pizza/solution.md) | Hard | Array, Dynamic Programming, Memoization, Matrix, Prefix Sum | DP over remaining bottom-right piece with suffix apple counts |
| 1449 | [Form Largest Integer With Digits That Add up to Target](1449-form-largest-integer-with-digits-that-add-up-to-target/solution.md) | Hard | Array, Dynamic Programming, Knapsack Problem, Complete Knapsack | Complete knapsack for max digit count, then greedy rebuild |
| 1453 | [Maximum Number of Darts Inside of a Circular Dartboard](1453-maximum-number-of-darts-inside-of-a-circular-dartboard/solution.md) | Hard | Array, Math, Geometry | Candidate circles through pairs of points |
| 1458 | [Max Dot Product of Two Subsequences](1458-max-dot-product-of-two-subsequences/solution.md) | Hard | Array, Dynamic Programming, Longest Common Subsequence | LCS-style 2D DP with rolling rows |
| 1463 | [Cherry Pickup II](1463-cherry-pickup-ii/solution.md) | Hard | Array, Dynamic Programming, Matrix | Row-by-row DP over both robots' columns |
| 1467 | [Probability of a Two Boxes Having The Same Number of Distinct Balls](1467-probability-of-a-two-boxes-having-the-same-number-of-distinct-balls/solution.md) | Hard | Array, Math, Dynamic Programming, Backtracking, Combinatorics, Probability and Statistics | Counting DP over colours with binomial weights |
| 1473 | [Paint House III](1473-paint-house-iii/solution.md) | Hard | Array, Dynamic Programming | DP over (house, colour, neighbourhoods) with best/second-best |
| 1478 | [Allocate Mailboxes](1478-allocate-mailboxes/solution.md) | Hard | Array, Math, Dynamic Programming, Sorting | Interval DP with median cost per group |
| 1483 | [Kth Ancestor of a Tree Node](1483-kth-ancestor-of-a-tree-node/solution.md) | Hard | Binary Search, Dynamic Programming, Bit Manipulation, Tree, Depth-First Search, Breadth-First Search, Design, Binary Lifting | Binary lifting (jump pointers by powers of two) |
| 1489 | [Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree](1489-find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/solution.md) | Hard | Union-Find, Graph Theory, Sorting, Minimum Spanning Tree, Strongly Connected Component, Prim's Algorithm, Kruskal's Algorithm, Borůvka's Algorithm | Kruskal rerun per edge with that edge removed, then forced |
| 1494 | [Parallel Courses II](1494-parallel-courses-ii/solution.md) | Hard | Dynamic Programming, Bit Manipulation, Graph Theory, Bitmask, Directed Acyclic Graph | Bitmask DP over finished courses, taking all ready courses or a k-subset of them |
| 1499 | [Max Value of Equation](1499-max-value-of-equation/solution.md) | Hard | Array, Queue, Sliding Window, Heap (Priority Queue), Monotonic Queue | Monotonic deque of y - x over a window of width k |
