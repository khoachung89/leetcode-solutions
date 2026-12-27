# 1779. Find Nearest Point That Has the Same X or Y Coordinate

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/find-nearest-point-that-has-the-same-x-or-y-coordinate/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among the points that share a row or a column with your position, return the index of the one with the smallest Manhattan distance (the smallest index on a tie), or -1 if no point qualifies.

## Idea

A single scan is enough. Skip points that share neither coordinate, compute the distance of the others, and keep the best one. Replacing the best only on a strictly smaller distance automatically keeps the earliest index among equals.

## Steps

1. `bestIdx = -1`, `bestDist = infinity`.
2. For each point `i`, if `px == x` or `py == y`, compute `|px - x| + |py - y|`.
3. If it is smaller than `bestDist`, record `i` and the distance.
4. Return `bestIdx`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
