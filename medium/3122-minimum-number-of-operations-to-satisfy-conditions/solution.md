# 3122. Minimum Number of Operations to Satisfy Conditions

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-operations-to-satisfy-conditions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Change as few cells as possible so that every column holds a single value and neighbouring columns hold different values (all values are digits 0-9).

## Idea

Once the rules hold, each column is described by one digit, so the grid becomes a row of digits with no two neighbours equal. Making column `j` all equal to `v` costs the number of cells in that column that are not `v`. That is a path through columns where the only coupling is between neighbours, which is a small DP with 10 states per column.

## Steps

1. For each column count how often each digit appears; turning the column into digit `v` costs `m - count[v]`.
2. `dp[v]` is the cheapest cost for the columns so far with the last column equal to `v`. For the first column it is just the cost.
3. For the next column, `new[v] = cost(v) + min(dp[u] for u != v)`.
4. The answer is the smallest `dp[v]` after the last column.

## Complexity

- **Time:** O(m * n + n * 10 * 10).
- **Space:** O(1) beyond the input (two arrays of 10).
