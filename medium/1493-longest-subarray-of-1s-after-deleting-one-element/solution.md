# 1493. Longest Subarray of 1's After Deleting One Element

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a binary array you must delete exactly one element. Return the length of the longest run of consecutive 1s that can remain afterwards (0 if none).

## Idea

After deleting one element, a run of 1s is a contiguous window of the original array that contains at most one zero, minus the deleted element. So find the longest window with at most one zero and subtract one. If the window has no zero (the whole array is 1s), we still must delete something, so subtracting one is right there too.

## Steps

1. Grow the window with `right`, counting zeros inside it.
2. While the window has two zeros, move `left` forward, dropping a zero when one leaves.
3. Record `right - left` (window length minus the deleted element).

## Complexity

- **Time:** O(n), each pointer moves forward at most `n` times.
- **Space:** O(1).
