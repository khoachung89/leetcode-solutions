# 3186. Maximum Total Damage With Spell Casting

**Difficulty:** Medium · **Tags:** Array, Hash Table, Two Pointers, Binary Search, Dynamic Programming, Sorting, Counting · [Problem on LeetCode](https://leetcode.com/problems/maximum-total-damage-with-spell-casting/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each spell has a damage value. Choosing a spell of value `v` forbids choosing any spell whose value is `v-2`, `v-1`, `v+1` or `v+2` (equal values are fine). Maximise the total damage of the chosen spells.

## Idea

Spells with the same value never conflict, so if we take value `v` at all we take every copy: it is worth `v * count(v)`. Now it is House Robber on the sorted distinct values, except that "adjacent" means "differs by at most 2". Let `dp[i]` be the best total using the first `i` distinct values. For value `vals[i]`, either skip it (`dp[i]`) or take it and combine with the best over all values `< vals[i] - 2`, which is `dp[j]` where `j` is the first index with `vals[j] >= vals[i] - 2`. Because values are sorted, `j` only moves forward, so a lagging pointer finds it.

## Steps

1. Count each value; sort the distinct values.
2. `dp[0] = 0`; pointer `j = 0`.
3. For each `i`: advance `j` while `vals[j] < vals[i] - 2`; set `dp[i+1] = max(dp[i], dp[j] + vals[i] * count)`.
4. Return the last entry (64-bit).

## Complexity

- **Time:** O(n log n) for sorting; the DP is linear.
- **Space:** O(n) for the counts and the DP array.
