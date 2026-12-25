# 2386. Find the K-Sum of an Array

**Difficulty:** Hard · **Tags:** Array, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/find-the-k-sum-of-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among the sums of all `2^n` subsequences of an integer array (the empty one counts, with sum 0), return the `k`-th largest, counting repeated sums separately.

## Idea

The largest sum takes every positive number. Every other subsequence differs from it by a *loss*: leaving out a positive `x` or taking a negative `x` both lower the sum by `|x|`. So the subsequences correspond one-to-one to subsets of the values `|x|`, and the k-th largest sum is `maxSum` minus the k-th smallest subset sum of those costs.

To list subset sums of sorted non-negative costs in increasing order, use a min-heap of `(sum, i)` where `i` is the largest index used. From `(s, i)` two children are generated: add the next cost (`s + c[i+1]`) or replace the last one with the next (`s - c[i] + c[i+1]`). Every non-empty subset is reached exactly once this way, and a child is never smaller than its parent, so popping `k - 1` times gives the k-th smallest (the empty subset, sum 0, is the first).

## Steps

1. `maxSum` = sum of positive values; `c` = sorted absolute values.
2. Push `(c[0], 0)`; set `loss = 0`.
3. Repeat `k - 1` times: pop `(s, i)`, set `loss = s`, and if `i + 1 < n` push `(s + c[i+1], i+1)` and `(s - c[i] + c[i+1], i+1)`.
4. Return `maxSum - loss`. Use 64-bit integers.

## Complexity

- **Time:** O(n log n + k log k).
- **Space:** O(n + k).
