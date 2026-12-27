# 1848. Minimum Distance to the Target Element

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/minimum-distance-to-the-target-element/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The target value is guaranteed to appear in the array. Among its positions, return the smallest distance `|i - start|`.

## Idea

Instead of scanning the whole array and taking a minimum, look at distance 0, then 1, then 2, ... on both sides of `start`. The first distance at which either side holds the target is the answer, so the search can stop early.

## Steps

1. For `d = 0, 1, 2, ...` up to `n - 1`:
2. If `start - d` is inside the array and holds the target, return `d`.
3. If `start + d` is inside the array and holds the target, return `d`.
4. (Unreachable when the target exists; return -1 as a guard.)

## Complexity

- **Time:** O(n) in the worst case, often much less.
- **Space:** O(1).
