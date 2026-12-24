# 4017. Peaks in Array II

**Difficulty:** Hard · **Tags:** Array, Divide and Conquer, Segment Tree · [Problem on LeetCode](https://leetcode.com/problems/peaks-in-array-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Process point updates and range queries on an array; a query asks how many subarrays inside `[l, r]` (length at least 3) contain an index strictly inside them that is larger than both its neighbours.

## Idea
Mark position `k` as a peak when `nums[k]` beats both neighbours. A subarray `[i, j]` counts when some peak lies strictly between `i` and `j`. A peak at `l` or `r` can never be strictly inside a subarray of `[l, r]`, so we can use the global peak marks without trimming.

Count good pairs `(i, j)` with a segment tree. A node stores its good pair count and its first and last peak. Merging a left part A with a right part B: pairs inside A or inside B are already counted; a crossing pair `(i in A, j in B)` is bad only when no peak lies in `(i, end of A]` and none in `[start of B, j)`. The bad `i` are those at or after A's last peak (all of A if it has none), the bad `j` those at or before B's first peak (all of B if none), so the good crossing pairs are `|A| * |B| - badI * badJ`.

An update changes only the peak marks of `index - 1`, `index` and `index + 1`, so three point updates keep the tree correct. A range query combines O(log n) nodes with the same merge.

## Steps
1. Build a segment tree whose leaves hold `(0, peak?, peak?)`.
2. Merge nodes with the crossing formula above.
3. For an update, set the value and refresh leaves `index - 1..index + 1`.
4. For a query, merge the covering nodes of `[l, r]` and report the count.

## Complexity
- **Time:** O((n + q) log n).
- **Space:** O(n).
