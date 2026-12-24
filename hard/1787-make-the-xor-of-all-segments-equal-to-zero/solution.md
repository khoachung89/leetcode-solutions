# 1787. Make the XOR of All Segments Equal to Zero

**Difficulty:** Hard · **Tags:** Array, Hash Table, Dynamic Programming, Bit Manipulation, Counting · [Problem on LeetCode](https://leetcode.com/problems/make-the-xor-of-all-segments-equal-to-zero/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Change as few array entries as possible so that every window of length `k` has XOR equal to zero. Return that smallest number of changes.

## Idea

Two neighbouring windows differ by dropping `nums[i]` and adding `nums[i + k]`. If both XOR to zero, then `nums[i] == nums[i + k]`. So the final array is periodic with period `k`: all positions with the same index mod `k` (a "group") hold one common value, and the `k` group values must XOR to zero.

For each group we choose one value. Choosing value `v` for a group costs `size - count(v)` changes. Process the groups one by one with `dp[x]` = fewest changes so far when the chosen values XOR to `x` (all values are below 1024, so `x` has 1024 states).

The key pruning: if a group takes a value that does not appear in it, the whole group is rewritten anyway, so the cost is `size` and the value can be anything. That reaches every `x` from the best previous state: `min(dp) + size`. Only the values that do occur in the group need individual transitions.

## Steps

1. `dp = [0, inf, inf, ...]` over 1024 XOR values.
2. For each group `g` (indexes `g, g + k, ...`), count its values and its size.
3. Start `new[x] = min(dp) + size` for every `x`.
4. For every `x` and every value `v` present in the group, relax `new[x]` with `dp[x ^ v] + size - count(v)`.
5. Replace `dp` with `new`. The answer is `dp[0]` after the last group.

## Complexity

- **Time:** O(1024 * n) in total, since the distinct values over all groups sum to at most `n`.
- **Space:** O(1024 + n / k) for the two DP rows and one group's counts.
