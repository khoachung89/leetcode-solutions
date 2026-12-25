# 836. Rectangle Overlap

**Difficulty:** Easy · **Tags:** Math, Geometry · [Problem on LeetCode](https://leetcode.com/problems/rectangle-overlap/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two axis-aligned rectangles are given as `[x1, y1, x2, y2]` (bottom-left and top-right corners). Decide whether they share a region of positive area; touching along an edge or at a corner does not count.

## Idea

An axis-aligned rectangle is the product of an x-interval and a y-interval, so two rectangles overlap exactly when their x-intervals overlap **and** their y-intervals overlap. Two intervals `[a1, a2]` and `[b1, b2]` share a stretch of positive length when `min(a2, b2) > max(a1, b1)`; using a strict `>` rules out mere touching. Only comparisons are used, so large coordinates cannot overflow.

## Steps

1. `widthOk = min(rec1.x2, rec2.x2) > max(rec1.x1, rec2.x1)`.
2. `heightOk = min(rec1.y2, rec2.y2) > max(rec1.y1, rec2.y1)`.
3. Return `widthOk and heightOk`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
