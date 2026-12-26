# 1637. Widest Vertical Area Between Two Points Containing No Points

**Difficulty:** Easy · **Tags:** Array, Sorting · [Problem on LeetCode](https://leetcode.com/problems/widest-vertical-area-between-two-points-containing-no-points/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given points in the plane, find the widest vertical strip (infinitely tall) whose two edges pass through points and whose inside holds no point. Return its width.

## Idea

Because the strip extends forever up and down, the y-coordinates are irrelevant. An empty strip lies between two x-values with no other x-value strictly between them, i.e. two neighbours after sorting the x-coordinates. The answer is the largest gap between consecutive sorted x-values.

## Steps

1. Collect the x-coordinates and sort them.
2. Return the maximum difference between consecutive values.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the x-coordinates.
