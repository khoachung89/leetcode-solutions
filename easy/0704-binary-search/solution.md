# 704. Binary Search

**Difficulty:** Easy · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/binary-search/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a sorted array of distinct integers, return the index of a target value, or `-1` if it is absent, in logarithmic time.

## Idea

Keep a window `[lo, hi]` that must contain the target if it exists at all. Comparing the middle element with the target tells us which half cannot hold it, so each step throws away half of the window.

## Steps

1. Set `lo = 0`, `hi = n - 1`.
2. While `lo <= hi`, take `mid` halfway between them.
3. If `nums[mid]` equals the target, return `mid`.
4. If it is smaller, the target can only be right of `mid`: set `lo = mid + 1`. Otherwise set `hi = mid - 1`.
5. When the window is empty, return `-1`.

## Complexity

- **Time:** O(log n), the window halves each step.
- **Space:** O(1).
