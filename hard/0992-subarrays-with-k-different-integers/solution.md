# 992. Subarrays with K Different Integers

**Difficulty:** Hard · **Tags:** Array, Hash Table, Sliding Window, Counting · [Problem on LeetCode](https://leetcode.com/problems/subarrays-with-k-different-integers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the contiguous subarrays that contain exactly `k` distinct values.

## Idea

"Exactly k" is awkward for a sliding window: for a fixed right end, the valid left ends form a range whose both edges move, and the window cannot tell you both at once. "At most k" is easy: for a fixed right end, every left end from the smallest valid one up to `right` works, so it adds `right - left + 1` subarrays, and the smallest valid `left` only moves forward.

Then count by subtraction: subarrays with exactly `k` distinct values = (at most `k`) − (at most `k − 1`).

## Steps

1. Write `atMost(k)`: grow the window to the right, keep a count of each value in it, and while there are more than `k` distinct values, drop values from the left. Add the window length for each right end.
2. Return `atMost(k) - atMost(k - 1)`.

## Complexity

- **Time:** O(n): each pointer moves at most n steps in each of the two passes.
- **Space:** O(n) for the value counts (O(k) distinct values live at once).
