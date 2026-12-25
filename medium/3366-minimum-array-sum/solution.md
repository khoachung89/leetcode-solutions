# 3366. Minimum Array Sum

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/minimum-array-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may halve elements (rounding up) at most `op1` times and subtract `k` from elements that are at least `k` at most `op2` times, each operation at most once per element (both may hit the same element). Minimize the final sum.

## Idea

Every element ends in one of four states: untouched, halved, reduced by `k` (only if it is at least `k`), or both. For "both" the order matters, so take the better valid order: halve then subtract (needs `ceil(x/2) >= k`) or subtract then halve (needs `x >= k`). The only coupling between elements is the budget, so a knapsack-style DP over the elements with state "halvings used, subtractions used" gives the minimum sum: `dp[a][b]` is the smallest sum of the elements seen so far using `a` halvings and `b` subtractions.

## Steps

1. `dp[0][0] = 0`, all else infinity.
2. For each `x`, compute the four candidate values and fill a fresh table: from `dp[a][b]` move to `[a][b]`, `[a+1][b]`, `[a][b+1]`, `[a+1][b+1]` when the budget and the option allow.
3. Return the smallest value in the final table.

## Complexity

- **Time:** O(n * op1 * op2).
- **Space:** O(op1 * op2).
