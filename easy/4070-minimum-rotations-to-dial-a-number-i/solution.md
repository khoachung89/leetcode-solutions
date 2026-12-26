# 4070. Minimum Rotations to Dial a Number I

**Difficulty:** Easy · **Tags:** none listed yet · [Problem on LeetCode](https://leetcode.com/problems/minimum-rotations-to-dial-a-number-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A circular dial shows the digits 0 to 9 and starts at 0. Dial the ten digits of `s` one after another, moving one step at a time in either direction, and return the smallest total number of steps.

## Idea
Each digit must be reached in order, so the moves are independent: from `a` to `b` the shortest way round a ring of 10 is `min(|a - b|, 10 - |a - b|)`. Sum these distances along the string, starting from 0.

## Steps
1. `cur = 0`, `total = 0`.
2. For each digit `d`: add `min(|d - cur|, 10 - |d - cur|)` and set `cur = d`.
3. Return `total`.

## Complexity
- **Time:** O(n) (here n = 10).
- **Space:** O(1).
