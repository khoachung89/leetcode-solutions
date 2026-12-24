# 2945. Find Maximum Non-decreasing Array Length

**Difficulty:** Hard · **Tags:** Array, Binary Search, Dynamic Programming, Stack, Queue, Monotonic Stack, Prefix Sum, Monotonic Queue · [Problem on LeetCode](https://leetcode.com/problems/find-maximum-non-decreasing-array-length/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We may replace any contiguous block of a positive array by its sum, as often as we like. Return the greatest length the array can have once it is non-decreasing. Equivalently: cut the array into the most contiguous pieces whose sums never decrease from left to right.

## Idea

Let `pre` be the prefix sums, `f[i]` the most pieces for the first `i` values and `last[i]` the sum of the final piece. Two facts drive the solution:

1. **Greedy on the last piece.** Among splits of a prefix, the best one is the one that has the most pieces and, among those, the smallest last piece. A smaller last piece only makes it easier to append the next one. And `f` never decreases as the prefix grows (merge the extra values into the last piece).
2. **Pick the latest valid split point.** A split at `j` can be extended by the piece `nums[j..i)` when `pre[i] - pre[j] >= last[j]`, i.e. `pre[i] >= pre[j] + last[j]`. Because `f` is non-decreasing, the latest such `j` gives the most pieces and also the smallest new piece `pre[i] - pre[j]`.

Call `key[j] = pre[j] + last[j]`. If an earlier `j1` has `key[j1] >= key[j2]` for a later `j2`, then `j1` is never better: whenever `j1` qualifies, `j2` does too and is later. So keep a monotonic queue of split points with strictly increasing keys. Since `pre[i]` only grows, every point that qualifies stays qualified: advance the head while the *next* point qualifies, use the head as `j`, then push `i` after dropping tail points whose key is at least `key[i]`.

Sums reach about `10^10`, so use 64-bit integers in C#.

## Steps

1. Build `pre`. Queue starts with `0` (`f[0] = last[0] = 0`).
2. For `i = 1..n`: move the head forward while the second entry satisfies `key <= pre[i]`; let `j` be the head; set `f[i] = f[j] + 1`, `last[i] = pre[i] - pre[j]`; pop tail entries with `key >= key[i]`, push `i`.
3. Return `f[n]`.

## Complexity

- **Time:** O(n); each index enters and leaves the queue once.
- **Space:** O(n).
