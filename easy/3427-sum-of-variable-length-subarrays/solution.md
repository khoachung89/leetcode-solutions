# 3427. Sum of Variable Length Subarrays

**Difficulty:** Easy · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/sum-of-variable-length-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each index `i` defines a window ending at `i` that reaches back `nums[i]` positions (clipped at index 0). Add up the sums of all these windows.

## Idea

Every window is a contiguous range `[max(0, i - nums[i]), i]`, so with prefix sums each window sum is one subtraction. That turns the O(n^2) double loop into a single pass.

## Steps

1. Build `prefix` with `prefix[j]` = sum of the first `j` elements.
2. For each `i`, `start = max(0, i - nums[i])`; add `prefix[i + 1] - prefix[start]`.
3. Return the total.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the prefix array.
