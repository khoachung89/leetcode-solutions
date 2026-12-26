# 1262. Greatest Sum Divisible by Three

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/greatest-sum-divisible-by-three/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick any subset of positive integers so that its sum is divisible by 3, making that sum as large as possible.

## Idea

Only the remainder of a sum mod 3 decides how it can still be completed. Keep `best[r]`, the largest sum seen so far with remainder `r` (or "none"). Each new number `x` either is skipped or is added to one of the three best sums, landing in remainder `(best[r] + x) % 3`. Keeping only the largest sum per remainder is safe because a larger sum with the same remainder is at least as good for any future choice.

## Steps

1. Start with `best = [0, none, none]` (the empty subset has sum 0).
2. For each `x`, copy `best` to `next`; for every existing `best[r]`, try `best[r] + x` in slot `(best[r] + x) % 3` of `next`.
3. Replace `best` with `next`; return `best[0]` at the end.

## Complexity

- **Time:** O(n).
- **Space:** O(1).

A greedy alternative takes the total and removes the smallest one or two numbers needed to fix the remainder; the DP avoids those case distinctions.
