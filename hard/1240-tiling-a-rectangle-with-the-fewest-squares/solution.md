# 1240. Tiling a Rectangle with the Fewest Squares

**Difficulty:** Hard · **Tags:** Backtracking · [Problem on LeetCode](https://leetcode.com/problems/tiling-a-rectangle-with-the-fewest-squares/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cover an `n x m` rectangle (both sides at most 13) exactly with squares of integer sides, and return the smallest number of squares needed.

## Idea

Greedy "biggest square first" and simple DP splits both fail (11 x 13 needs 6 squares, while any cut into two rectangles needs more), so we search, but with a search order that makes every tiling appear and keeps the state tiny.

Fill the rectangle from the bottom up and describe the filled part by a **skyline**: the filled height of every column. Any tiling has a square whose bottom-left corner is the leftmost lowest empty cell, so it is enough to always place the next square there. Its side is at most the length of the flat stretch of columns at that lowest height, and at most the room left above. Try sizes from largest to smallest, so that a good answer is found early, and stop any branch whose count already reaches the best answer found (branch and bound). Starting from `best = n * m` (all unit squares) guarantees an answer.

## Steps

1. Let the shorter side be the height and keep an array `heights` of column heights, all 0.
2. `dfs(count)`: if `count >= best`, return. Find the leftmost column of minimum height `low`; if `low` equals the height, record `best = count`.
3. Measure the flat stretch of columns at height `low` starting there; the largest side is `min(stretch, height - low)`.
4. For each side `s` from that down to 1: raise those `s` columns by `s`, recurse with `count + 1`, then lower them back.
5. Return `best`.

## Complexity

- **Time:** exponential in the worst case, but the pruning makes it fast for sides up to 13 (milliseconds here).
- **Space:** O(m) for the skyline plus the recursion depth, at most the answer's size.
