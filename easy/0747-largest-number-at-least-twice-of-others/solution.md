# 747. Largest Number At Least Twice of Others

**Difficulty:** Easy · **Tags:** Array, Sorting · [Problem on LeetCode](https://leetcode.com/problems/largest-number-at-least-twice-of-others/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The largest value in an array is unique. Return its index if it is at least double every other value, and -1 otherwise.

## Idea

The maximum beats every other value by a factor of two exactly when it beats the second largest value by a factor of two. So one pass that tracks the largest value, its index and the runner-up is enough; no sorting needed.

## Steps

1. Keep `best`, `second` (both start at -1, below any value) and `idx`.
2. For each `x` at index `i`: if `x > best`, the old best becomes `second` and `x` becomes `best` at `idx = i`; otherwise if `x > second`, update `second`.
3. Return `idx` if `best >= 2 * second`, else -1.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
