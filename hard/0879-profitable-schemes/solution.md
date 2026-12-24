# 879. Profitable Schemes

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Knapsack Problem, 0-1 Knapsack · [Problem on LeetCode](https://leetcode.com/problems/profitable-schemes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

There are `n` members and a list of crimes, each needing some members and producing some profit; a member can join at most one crime. Count the subsets of crimes that use at most `n` members in total and earn at least `minProfit`, modulo 1e9 + 7.

## Idea

This is a 0/1 knapsack with two dimensions: members used (a hard limit) and profit (a lower bound). The trick is the profit dimension: once a subset has earned `minProfit`, any extra profit is irrelevant, so cap it at `minProfit`. Then `dp[m][p]` = number of subsets using exactly `m` members with capped profit `p` is a table of size `(n+1) x (minProfit+1)`. Each crime is added once, iterating `m` downward so a crime is never reused in the same round.

## Steps

1. `dp[0][0] = 1`.
2. For each crime `(g, gain)`: for `m` from `n` down to `g`, for every `p`: add `dp[m-g][p]` to `dp[m][min(minProfit, p + gain)]` (mod).
3. Return the sum of `dp[m][minProfit]` over all `m`.

## Complexity

- **Time:** O(k * n * minProfit) for k crimes.
- **Space:** O(n * minProfit).
