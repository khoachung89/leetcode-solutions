# 3105. Longest Strictly Increasing or Strictly Decreasing Subarray

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/longest-strictly-increasing-or-strictly-decreasing-subarray/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the length of the longest subarray that is strictly increasing or strictly decreasing.

## Idea

Track two run lengths ending at the current element: `inc` grows when the element is bigger than the previous one and resets to 1 otherwise; `dec` does the same for smaller. Equal neighbours reset both. The answer is the largest value either run reaches.

## Steps

1. `best = inc = dec = 1`.
2. For each `i >= 1`, update `inc` and `dec` from the comparison with `nums[i - 1]` and update `best`.
3. Return `best`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
