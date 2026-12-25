# 2830. Maximize the Profit as the Salesman

**Difficulty:** Medium · **Tags:** Array, Hash Table, Binary Search, Dynamic Programming, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximize-the-profit-as-the-salesman/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Houses are numbered `0..n-1`. Each offer wants to buy a contiguous block of houses for some gold. A house can be sold at most once and some may stay unsold. Find the most gold you can earn.

## Idea

This is weighted interval scheduling on a line whose positions are small (house numbers), so no sorting or binary search is needed. Let `dp[i]` be the best gold using only houses `0..i-1`. For house `i` there are two choices: leave it unsold (`dp[i]`), or it is the last house of some accepted offer `[start, i]`, which then earns `dp[start] + gold` because houses before `start` are independent. Grouping offers by their end house lets each `dp[i + 1]` look only at the offers ending at `i`.

## Steps

1. Bucket offers by end house.
2. `dp[0] = 0`. For `i = 0..n-1`: `dp[i+1] = max(dp[i], max over offers [s, i, g] of dp[s] + g)`.
3. Return `dp[n]`.

## Complexity

- **Time:** O(n + m) for n houses and m offers.
- **Space:** O(n + m).
