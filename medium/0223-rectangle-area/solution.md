# 223. Rectangle Area

**Difficulty:** Medium · **Tags:** Math, Geometry · [Problem on LeetCode](https://leetcode.com/problems/rectangle-area/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two axis-aligned rectangles are given by their lower-left and upper-right corners. Return the total area of the plane they cover together, counting any shared part only once.

## Idea

Inclusion-exclusion: covered area = area A + area B - overlap. The overlap of two axis-aligned rectangles is again a rectangle: on each axis it runs from the larger of the two start coordinates to the smaller of the two end coordinates. If that length comes out negative (or zero), the rectangles do not overlap on that axis, so clamp it to 0.

## Steps

1. Compute `areaA = (ax2 - ax1) * (ay2 - ay1)` and `areaB` the same way.
2. Overlap width `w = max(0, min(ax2, bx2) - max(ax1, bx1))`.
3. Overlap height `h = max(0, min(ay2, by2) - max(ay1, by1))`.
4. Return `areaA + areaB - w * h`.

With coordinates bounded by 10^4 in absolute value, each area is at most 4·10^8, so even `areaA + areaB` (at most 8·10^8) fits in a 32-bit integer.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
