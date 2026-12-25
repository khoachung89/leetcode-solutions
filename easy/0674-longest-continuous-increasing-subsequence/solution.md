# 674. Longest Continuous Increasing Subsequence

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/longest-continuous-increasing-subsequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the length of the longest run of adjacent array elements that is strictly increasing.

## Idea

A strictly increasing run breaks exactly where an element is not larger than the one before it. So one pass is enough: keep the length of the run that ends at the current element, extend it when the step goes up, and restart at 1 otherwise. The answer is the longest run seen.

## Steps

1. Set `best = 0` and `run = 0`.
2. For each element, set `run` to `run + 1` if it is larger than the previous element, else to `1`.
3. Update `best` with `run`.
4. Return `best`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
