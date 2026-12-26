# 1496. Path Crossing

**Difficulty:** Easy · **Tags:** Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/path-crossing/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A walker starts at the origin and follows a string of unit moves `N`, `S`, `E`, `W`. Report whether it ever steps onto a point it has already stood on (the origin included).

## Idea

Simulate the walk and keep every visited point in a hash set. The first time the new position is already in the set, the path crosses itself.

## Steps

1. Put `(0, 0)` in `seen`.
2. For each move, update `(x, y)`.
3. If `(x, y)` is in `seen`, return true; otherwise add it.
4. Return false after the last move.

## Complexity

- **Time:** O(n), one O(1) average set operation per move.
- **Space:** O(n) for the visited points.
