# 2240. Number of Ways to Buy Pens and Pencils

**Difficulty:** Medium · **Tags:** Math, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/number-of-ways-to-buy-pens-and-pencils/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

With a budget `total`, pens costing `cost1` and pencils costing `cost2`, count the distinct pairs (number of pens, number of pencils) we can afford, buying zero of either allowed and not necessarily spending everything.

## Idea

Two nested loops over both counts would take up to about 10^12 steps. But once the number of pens `p` is fixed, the money left is `total - p * cost1`, and the pencil count can be any value from 0 to `(total - p * cost1) div cost2`. That is `(total - p * cost1) div cost2 + 1` choices, computed in O(1). So only the pen count is enumerated, from 0 to `total div cost1`.

The answer can reach about 5 * 10^11, so it needs a 64-bit integer.

## Steps

1. `ways = 0`.
2. For `left = total, total - cost1, total - 2*cost1, ...` while `left >= 0`: add `left div cost2 + 1`.
3. Return `ways`.

## Complexity

- **Time:** O(total / cost1), at most about 10^6 iterations.
- **Space:** O(1).
