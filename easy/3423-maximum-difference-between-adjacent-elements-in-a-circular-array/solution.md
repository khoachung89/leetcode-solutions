# 3423. Maximum Difference Between Adjacent Elements in a Circular Array

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/maximum-difference-between-adjacent-elements-in-a-circular-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Treat the array as a ring, so the last element also neighbours the first, and return the largest absolute difference between two neighbours.

## Idea

Every element has exactly one "next" neighbour on the ring: index `(i + 1) % n`. Checking those `n` pairs covers every adjacent pair, including the wrap-around pair (last, first).

## Steps

1. For each `i`, compute `|nums[i] - nums[(i + 1) % n]|`.
2. Return the maximum.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
