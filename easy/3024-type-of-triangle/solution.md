# 3024. Type of Triangle

**Difficulty:** Easy · **Tags:** Array, Math, Sorting, Polygons · [Problem on LeetCode](https://leetcode.com/problems/type-of-triangle/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Three side lengths are given. Say whether they form no triangle at all, or a triangle with all sides equal, exactly two equal, or none equal, using the words `"none"`, `"equilateral"`, `"isosceles"` and `"scalene"`.

## Idea

After sorting the sides as `a <= b <= c`, the triangle inequality reduces to a single check: `a + b > c` (the other two inequalities hold automatically). If it holds, the number of distinct lengths decides the type; with sorted sides, all equal means `a == c`, and some pair equal means `a == b` or `b == c`.

## Steps

1. Sort the three sides.
2. If `a + b <= c`, return `"none"`.
3. If `a == c`, return `"equilateral"`; if `a == b` or `b == c`, return `"isosceles"`; else `"scalene"`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
