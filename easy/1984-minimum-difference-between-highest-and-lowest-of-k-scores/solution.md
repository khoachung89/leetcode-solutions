# 1984. Minimum Difference Between Highest and Lowest of K Scores

**Difficulty:** Easy · **Tags:** Array, Sliding Window, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-difference-between-highest-and-lowest-of-k-scores/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Choose `k` of the scores so that the gap between the largest and smallest chosen score is as small as possible, and return that gap.

## Idea

After sorting, an optimal choice can always be taken as `k` **adjacent** values: if a chosen group skipped a value between its min and max, swapping that value in does not widen the range. So the answer is the smallest `a[i + k - 1] - a[i]` over all windows of length `k`.

## Steps

1. Sort a copy of the scores.
2. For every `i` from `0` to `n - k`, compute `a[i + k - 1] - a[i]`.
3. Return the minimum (0 when `k = 1`).

## Complexity

- **Time:** O(n log n) for sorting; the window scan is O(n).
- **Space:** O(n) for the sorted copy (O(1) extra if sorting in place).
