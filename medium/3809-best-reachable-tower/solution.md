# 3809. Best Reachable Tower

**Difficulty:** Medium · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/best-reachable-tower/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among the towers within a given Manhattan distance of a center point, return the coordinates of the one with the highest quality, breaking ties by the smaller `(x, y)`; return `[-1, -1]` if no tower is close enough.

## Idea

This is a filtered arg-max. The only care needed is the comparison: a reachable tower replaces the current best when its quality is higher, or when the quality is equal and its coordinate is lexicographically smaller (`x` first, then `y`). Starting the best quality at `-1` (below every allowed quality) means the first reachable tower always wins, and if none is reachable the stored `[-1, -1]` is already the answer.

## Steps

1. Start with `best = (-1, -1, -1)` as (quality, x, y).
2. For each tower, skip it if `|x - cx| + |y - cy| > radius`.
3. Otherwise replace `best` when `q > bestQ`, or `q == bestQ` and `(x, y) < (bestX, bestY)`.
4. Return `[bestX, bestY]`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
