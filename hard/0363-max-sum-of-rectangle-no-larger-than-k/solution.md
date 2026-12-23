# 363. Max Sum of Rectangle No Larger Than K

**Difficulty:** Hard · **Tags:** Array, Binary Search, Matrix, Prefix Sum, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/max-sum-of-rectangle-no-larger-than-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all axis-aligned sub-rectangles of an integer grid, find the largest rectangle sum that still does not exceed a given bound `k`. At least one rectangle qualifies.

## Idea

Fix the top and bottom rows of the rectangle. Adding up each column between them turns the band into a one-dimensional array, and any rectangle inside the band is a contiguous slice of that array. So the 2D problem becomes, for each band, "largest subarray sum that is `<= k`".

For a subarray ending at position `j`, its sum is `P[j] - P[i]` for an earlier prefix sum `P[i]`. We want `P[j] - P[i] <= k`, i.e. `P[i] >= P[j] - k`, and we want `P[i]` as small as possible. Keeping the earlier prefix sums in sorted order lets a binary search find that smallest qualifying `P[i]`.

Kadane's algorithm does not work here because the bound breaks its greedy choice; the sorted set of prefixes replaces it.

## Steps

1. If there are more rows than columns, transpose so the band runs over the shorter side.
2. For every top row, keep an array `sums` of column totals, and extend it row by row down to each bottom row.
3. For each band, walk `sums` with a running prefix sum. Keep a sorted list `seen` starting with `0`.
4. At each step, binary-search `seen` for the first value `>= prefix - k`. If it exists, `prefix - value` is a candidate; keep the best.
5. Insert `prefix` into `seen` in sorted position. Stop early if the best equals `k`, since nothing can beat it.

## Complexity

With `m` the shorter side and `n` the longer side:

- **Time:** O(m² · n log n) with a balanced ordered set. This code uses a sorted array, whose insert costs O(n), so it is O(m² · n²) in the worst case, which is fast enough for grids of size 100 x 100.
- **Space:** O(n) for the column sums and the prefix list.
