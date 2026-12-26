# 198. House Robber

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/house-robber/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given the amount of money in each house along a street, pick a set of houses with no two neighbours so that the total picked is as large as possible, and return that total.

## Idea

Look at the last house of a prefix. Either we skip it, and the best total is the best for the prefix one shorter, or we take it, and then its neighbour is forbidden, so the best is its value plus the best for the prefix two shorter:

`best[i] = max(best[i-1], best[i-2] + nums[i])`

Each value depends only on the two before it, so two variables are enough.

## Steps

1. `prev2 = 0` (best up to two houses back), `prev1 = 0` (best up to the previous house).
2. For each value `x`: `cur = max(prev1, prev2 + x)`, then shift: `prev2 = prev1`, `prev1 = cur`.
3. Return `prev1`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
