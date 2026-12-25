# 2952. Minimum Number of Coins to be Added

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-coins-to-be-added/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given some coins, add as few new coins as possible so that every amount from 1 to `target` can be paid with a subset of the coins.

## Idea

Keep `reach`: every amount in `1..reach` is already payable. With coins sorted, the next coin `c` extends the range to `1..reach + c` as long as `c <= reach + 1`. If the next coin is larger (or none is left), the amount `reach + 1` can never be formed, so a coin must be added; the most useful one is exactly `reach + 1`, which doubles the range to `1..2 * reach + 1`. This is the same greedy as "Patching Array".

## Steps

1. Sort the coins; set `reach = 0`, `added = 0`.
2. While `reach < target`: if the next coin is at most `reach + 1`, use it (`reach += coin`); otherwise add a coin `reach + 1` (`reach = 2 * reach + 1`, `added++`).
3. Return `added`.

## Complexity

- **Time:** O(n log n + log target): sorting, then each step uses a coin or doubles the range.
- **Space:** O(1) extra (sorting in place).
