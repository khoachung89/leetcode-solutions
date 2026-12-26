# 939. Minimum Area Rectangle

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Geometry, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-area-rectangle/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given distinct points on a grid, find the smallest area of a rectangle with sides parallel to the axes whose four corners are all among the points, or 0 if no such rectangle exists.

## Idea

An axis-aligned rectangle is fixed by one diagonal: two points `(x1, y1)` and `(x2, y2)` with different x and different y. The other two corners must then be `(x1, y2)` and `(x2, y1)`. Put every point in a hash set, try every pair as a diagonal, and check the other two corners in O(1).

## Steps

1. Store each point in a set, encoded as one number `x * 40001 + y`.
2. For each pair of points with `x1 != x2` and `y1 != y2`, compute the area `|x1 - x2| * |y1 - y2|`.
3. If the area beats the best so far and both missing corners are in the set, record it.
4. Return the best area, or 0 if none was found.

## Complexity

- **Time:** O(n²) pairs, each checked in O(1).
- **Space:** O(n) for the set.
