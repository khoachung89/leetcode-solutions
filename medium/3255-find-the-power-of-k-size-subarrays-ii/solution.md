# 3255. Find the Power of K-Size Subarrays II

**Difficulty:** Medium · **Tags:** Array, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/find-the-power-of-k-size-subarrays-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every window of `k` consecutive elements, report its largest element if the window climbs by exactly 1 at every step (like `4, 5, 6`), and `-1` otherwise.

## Idea

A window qualifies exactly when the run of `+1` steps that ends at its last element is at least `k` long. Keep that run length while scanning: it grows by one when `nums[i] == nums[i-1] + 1` and restarts at 1 otherwise. When the window qualifies, its largest element is its last element, because the window is increasing.

## Steps

1. `run = 0`.
2. For each index `i`: if `i > 0` and `nums[i] == nums[i-1] + 1`, increase `run`; otherwise set `run = 1`.
3. Once `i >= k - 1`, append `nums[i]` if `run >= k`, else `-1`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1) besides the output.
