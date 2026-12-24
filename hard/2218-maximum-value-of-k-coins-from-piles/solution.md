# 2218. Maximum Value of K Coins From Piles

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-value-of-k-coins-from-piles/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Several stacks of coins are given, each listed from top to bottom. You may only take a coin from the top of a stack. Taking exactly `k` coins in total, maximise the sum of their values.

## Idea

Because coins come off the top, what we take from one pile is always a prefix of it, and the only decision per pile is *how many* coins to take. That is a group knapsack: each pile is a group whose options are "take the top `t` coins" with weight `t` and value equal to the prefix sum. Process the piles one by one, keeping `dp[j]` = the best total with exactly `j` coins from the piles so far.

## Steps

1. `dp[0] = 0`, every other `dp[j] = -infinity`.
2. For each pile, build `next` from `dp`: for every `j` from 1 to `k` and every `t` from 1 to `min(len(pile), j)`, try `dp[j - t] + (sum of the top t coins)`. Keep the running prefix sum inside the `t` loop.
3. Replace `dp` with `next` (copying keeps one pile from being used twice).
4. Return `dp[k]`; the total number of coins is guaranteed to be at least `k`.

## Complexity

- **Time:** O(k * S), where `S` is the total number of coins (each coin is a choice `t` for every `j`).
- **Space:** O(k).
