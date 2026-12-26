# 3000. Maximum Area of Longest Diagonal Rectangle

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/maximum-area-of-longest-diagonal-rectangle/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given rectangles by length and width, find the one with the longest diagonal and return its area; if several share the longest diagonal, return the largest of their areas.

## Idea

The diagonal is `sqrt(l² + w²)`, and the square root is monotonic, so compare `l² + w²` instead. That keeps everything in integers with no floating-point ties to worry about. One pass keeps the best (squared diagonal, area) pair, breaking ties by area.

## Steps

1. Track `bestDiag` and `bestArea`, both starting at 0.
2. For each rectangle compute `diag = l² + w²` and `area = l · w`.
3. Replace the best pair if `diag` is larger, or equal with a larger area.
4. Return `bestArea`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
