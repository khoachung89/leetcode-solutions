# 1595. Minimum Cost to Connect Two Groups of Points

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Bit Manipulation, Matrix, Bitmask, Bipartite Graph, Successive Shortest Path Algorithm, Matching (Graph), Minimum-Cost Flow, Flow Network · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-connect-two-groups-of-points/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

There are two groups of points and a cost for linking any point of the first group to any point of the second. Choose links so that every point in both groups has at least one link, at the lowest total cost.

## Idea

In an optimal answer, every link can be explained in one of two ways: it is the one link a first-group point "chose", or it is the link a second-group point needs because no first-group point chose it, and then that point simply uses its cheapest link. So:

- give each first-group point (a row) exactly one chosen column, tracking with a bitmask which columns have been reached so far (the second group has at most 12 points, so 4096 masks);
- at the end, every column missing from the mask is joined to its cheapest row.

`dp[mask]` after processing rows `0..i` is the cheapest way to give each of them one link so that exactly the columns in `mask` are reached. Adding row `i` with column `j` moves to `mask | (1 << j)`.

## Steps

1. Precompute `minCol[j]`, the smallest cost in column `j`.
2. Start with `dp[0] = 0`, every other mask infinite.
3. For each row, build a new table: for each reachable `mask` and each column `j`, relax `new[mask | 1<<j]` with `dp[mask] + cost[i][j]`.
4. The answer is the minimum over masks of `dp[mask]` plus `minCol[j]` for every column `j` not in `mask`.

## Complexity

- **Time:** O(m · 2^n · n) with `n ≤ 12` the size of the second group.
- **Space:** O(2^n) for two rolling tables.
