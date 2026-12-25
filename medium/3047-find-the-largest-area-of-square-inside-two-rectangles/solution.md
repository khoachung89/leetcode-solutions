# 3047. Find the Largest Area of Square Inside Two Rectangles

**Difficulty:** Medium · **Tags:** Array, Math, Geometry · [Problem on LeetCode](https://leetcode.com/problems/find-the-largest-area-of-square-inside-two-rectangles/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given several axis-aligned rectangles, find the biggest square that fits inside the overlap of at least two of them, and return its area (0 if no two rectangles overlap).

## Idea

A square inside the region shared by two rectangles is limited by that region's width and height, so the best side for a pair is `min(width, height)` of their intersection. The intersection of two rectangles is itself a rectangle: from `max` of the left/bottom edges to `min` of the right/top edges. Checking every pair is fast enough for the input size. Areas can exceed 32-bit range, so the result is a 64-bit integer.

## Steps

1. For every pair of rectangles, compute the overlap width `min(right) - max(left)` and height `min(top) - max(bottom)`.
2. The square side for the pair is `min(width, height)`; a negative value means no overlap.
3. Keep the largest side and return its square.

## Complexity

- **Time:** O(n²) over all pairs
- **Space:** O(1)
