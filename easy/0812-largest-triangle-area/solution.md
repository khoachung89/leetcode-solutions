# 812. Largest Triangle Area

**Difficulty:** Easy · **Tags:** Array, Math, Geometry, Polygons · [Problem on LeetCode](https://leetcode.com/problems/largest-triangle-area/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given up to 50 distinct points on a plane, return the largest area of a triangle whose corners are three of them.

## Idea

With at most 50 points there are under 20,000 triples, so try them all. The area of a triangle comes from the cross product of two edge vectors (the shoelace formula): `|(x2-x1)(y3-y1) - (x3-x1)(y2-y1)| / 2`. Keep the integer doubled area and halve once at the end.

## Steps

1. For every triple `i < j < k`, compute twice the area with the cross product.
2. Keep the maximum.
3. Return it divided by 2.

## Complexity

- **Time:** O(n³).
- **Space:** O(1).
