# 2733. Neither Minimum nor Maximum

**Difficulty:** Easy · **Tags:** Array, Sorting · [Problem on LeetCode](https://leetcode.com/problems/neither-minimum-nor-maximum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an array of distinct positive integers, return any value that is not the smallest and not the largest of the array, or `-1` when there is no such value.

## Idea

With fewer than three elements every value is the minimum or the maximum, so the answer is `-1`. With three or more, look only at the first three: their middle value has something smaller and something larger next to it, so it can be neither the global minimum nor the global maximum. No full scan or sort is needed.

## Steps

1. If the length is below 3, return `-1`.
2. Take `a, b, c` = the first three elements.
3. Return the middle one: `a + b + c - min(a, b, c) - max(a, b, c)`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).

Several answers can be valid; the tests accept any value that is neither the minimum nor the maximum.
