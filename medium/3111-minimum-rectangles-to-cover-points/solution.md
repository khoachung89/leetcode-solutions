# 3111. Minimum Rectangles to Cover Points

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-rectangles-to-cover-points/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rectangles sit on the x-axis, may be as tall as needed, and each may be at most `w` wide. Find the fewest rectangles that together cover every given point.

## Idea

Height is free, so the y-coordinates do not matter: the task is to cover points on a line with intervals of length `w`. Sort the x-values. The leftmost uncovered point must be covered by some interval, and the best choice is the one that starts exactly at it, `[x, x + w]`, since it reaches as far right as possible. Skip every point it covers and repeat.

## Steps

1. Collect and sort the x-coordinates.
2. Keep `reach = -1`, the right edge of the last interval.
3. For each `x`: if `x > reach`, place a new interval, count it and set `reach = x + w`.
4. Return the count.

## Complexity

- **Time:** O(n log n) for sorting.
- **Space:** O(n) for the x list.
