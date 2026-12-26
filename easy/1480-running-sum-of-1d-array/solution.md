# 1480. Running Sum of 1d Array

**Difficulty:** Easy · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/running-sum-of-1d-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return an array whose entry at each position is the total of the input from the start up to and including that position.

## Idea

The total up to `i` is the total up to `i - 1` plus `nums[i]`. So one left-to-right pass that adds the previous result to the current element builds every prefix sum without re-adding anything.

## Steps

1. Copy `nums` into `ans`.
2. For `i` from 1 to the end, set `ans[i] += ans[i - 1]`.
3. Return `ans`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(n) for the copy (O(1) extra if we overwrite the input).
