# 3382. Maximum Area Rectangle With Point Constraints II

**Difficulty:** Hard · **Tags:** Array, Math, Binary Indexed Tree, Segment Tree, Geometry, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-area-rectangle-with-point-constraints-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same task as part I (largest empty rectangle whose corners are given points, nothing else inside or on the border), but now with up to 200,000 points.

## Idea

A valid rectangle has its left side made of two points that are **neighbours** in their column (nothing between them on that column), and the same for its right side with the same pair of `y` values. Sweep columns left to right; for each neighbouring pair `(y1, y2)` in the current column, the only candidate left side is the most recent earlier column where `(y1, y2)` was also a neighbouring pair (an older one would have that column's points inside). Finally, nothing may lie strictly between the two columns in the band `[y1, y2]`: a Fenwick tree over compressed `y` counts all points with `x` up to the current column in that band. Storing that count when the left side was recorded, the rectangle is empty exactly when the count grew by 2 (the two right corners).

## Steps

1. Compress the `y` values; sort points by `x`, then `y`.
2. Process one column at a time: first add all its points to the Fenwick tree.
3. For each pair of neighbouring points `(y1, y2)` in the column, let `cnt` be the number of points so far in `[y1, y2]`.
4. If the pair was recorded at column `px` with count `pcnt` and `cnt - pcnt == 2`, update the answer with `(x - px) * (y2 - y1)`.
5. Record the pair as `(x, cnt)` and move on; return the best area or `-1`.

## Complexity

- **Time:** O(n log n) for sorting and Fenwick queries.
- **Space:** O(n).
