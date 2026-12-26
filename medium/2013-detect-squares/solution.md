# 2013. Detect Squares

**Difficulty:** Medium · **Tags:** Array, Hash Table, Design, Counting, Data Stream · [Problem on LeetCode](https://leetcode.com/problems/detect-squares/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a structure that receives a stream of points on a grid (duplicates allowed, each copy counts separately) and, for a query point, counts the ways to pick three stored points that form an axis-aligned square of positive area together with the query point.

## Idea

An axis-aligned square through the query `(x, y)` is fixed as soon as we know the corner in the same column, `(x, py)` with `py != y`: the side is `d = py - y`, and the other two corners are either `(x + d, y), (x + d, py)` (square to the right) or `(x - d, y), (x - d, py)` (square to the left). Because duplicates count separately, the number of squares for one choice is the product of the three corners' counts. So we store a count per point and, per column, the list of distinct `y` values; a query only walks the query's own column.

## Steps

1. `add`: increment `cnt[x][y]`; if it was 0, append `y` to the list of column `x`.
2. `count`: for each distinct `py` in column `x` with `py != y`, let `d = py - y` and `c = cnt[x][py]`.
3. For `nx` in `{x + d, x - d}` inside the grid, add `c * cnt[nx][y] * cnt[nx][py]`.
4. Return the sum.

## Complexity

- **Time:** `add` is O(1); `count` is O(k), where k is the number of distinct points in the query's column.
- **Space:** O(G^2) for the count grid with G = 1001 (a hash map would make it O(number of distinct points)).
