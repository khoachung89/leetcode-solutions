# 2177. Find Three Consecutive Integers That Sum to a Given Number

**Difficulty:** Medium · **Tags:** Math, Simulation · [Problem on LeetCode](https://leetcode.com/problems/find-three-consecutive-integers-that-sum-to-a-given-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return three consecutive integers, in increasing order, that add up to the given number, or an empty list if there are none.

## Idea

Name the middle integer `x`. The three numbers are `x - 1`, `x` and `x + 1`, and their sum is `3x`. So a solution exists exactly when `num` is divisible by 3, and then `x = num / 3`. There is nothing to search.

## Steps

1. If `num % 3 != 0`, return an empty list.
2. Otherwise let `x = num / 3` and return `[x - 1, x, x + 1]`.

Use 64-bit integers: the input goes up to 10^15.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
