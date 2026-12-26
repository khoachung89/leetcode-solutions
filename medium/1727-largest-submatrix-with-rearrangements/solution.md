# 1727. Largest Submatrix With Rearrangements

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting, Matrix · [Problem on LeetCode](https://leetcode.com/problems/largest-submatrix-with-rearrangements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a 0/1 matrix you may reorder the columns freely. Return the largest area of an all-ones rectangle you can obtain after the best reordering.

## Idea

Fix the bottom row of the rectangle. For each column, the run of consecutive 1s ending at that row (its "height") is all that matters, and the row order never changes, so heights are computed exactly as in the histogram problems. Since columns can be permuted, we may line them up from tallest to shortest. Then a rectangle using the `k + 1` tallest columns has height equal to the `(k + 1)`-th tallest, giving area `ordered[k] * (k + 1)`; trying every `k` covers every useful choice for this bottom row.

## Steps

1. Keep `heights[c]`: reset to 0 on a 0 cell, otherwise add 1.
2. After updating a row, sort a copy of `heights` in descending order.
3. For each position `k` while the height is positive, update the answer with `ordered[k] * (k + 1)`.
4. Return the best area over all rows.

## Complexity

- **Time:** O(m * n log n), one sort per row.
- **Space:** O(n) for the heights.
