# 1929. Concatenation of Array

**Difficulty:** Easy · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/concatenation-of-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an array of length `n`, build an array of length `2n` that holds the original array twice, one copy after the other.

## Idea

Position `i` and position `i + n` of the answer both hold `nums[i]`. Allocate the result once and fill both positions in the same loop (in Python, list concatenation does the same thing).

## Steps

1. Create `ans` of length `2n`.
2. For each `i` in `0..n-1`, set `ans[i] = ans[i + n] = nums[i]`.
3. Return `ans`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the output.
