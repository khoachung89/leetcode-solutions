# 3340. Check Balanced String

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/check-balanced-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a string of digits, decide whether the digits at even indices add up to the same total as the digits at odd indices.

## Idea

Instead of two sums, keep one running difference: add digits at even positions, subtract digits at odd ones. The string is balanced exactly when the difference ends at zero.

## Steps

1. `diff = 0`.
2. For each index `i`, add the digit if `i` is even, subtract it otherwise.
3. Return `diff == 0`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
