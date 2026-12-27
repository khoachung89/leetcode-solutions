# 1725. Number Of Rectangles That Can Form The Largest Square

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/number-of-rectangles-that-can-form-the-largest-square/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each rectangle can be trimmed into a square whose side is at most its shorter edge. Find the biggest square side any rectangle allows, and count how many rectangles allow it.

## Idea

The best square cut from a rectangle has side `min(length, width)`. So the task is "count how often the maximum of these values occurs", which one pass can do by keeping the current maximum and how many times it has been seen.

## Steps

1. Keep `best = 0` and `count = 0`.
2. For each rectangle compute `side = min(length, width)`.
3. If `side > best`, set `best = side` and reset `count = 1`.
4. If `side == best`, increment `count`.
5. Return `count`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
