# 2768. Number of Black Blocks

**Difficulty:** Medium · **Tags:** Array, Hash Table, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/number-of-black-blocks/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A large `m x n` grid has a few black cells. For every 2 x 2 block of the grid, count its black cells; report how many blocks have exactly 0, 1, 2, 3 and 4 black cells.

## Idea

The grid can hold about 10^10 blocks, far too many to visit, but each black cell belongs to at most four blocks (those whose top-left corner is the cell itself or its neighbour above, left or above-left). So only blocks touched by a black cell can have a non-zero count. Count those in a hash map keyed by the block's top-left corner; every other block has zero black cells, which gives the first number as total blocks minus touched blocks.

## Steps

1. For each black cell `(x, y)` and each corner `(a, b)` with `a` in `{x - 1, x}` and `b` in `{y - 1, y}`, if the corner is a valid top-left (`0 <= a < m - 1`, `0 <= b < n - 1`), add 1 to its counter.
2. For each counter value `c` (1..4), add one to `result[c]`.
3. `result[0] = (m - 1) * (n - 1) - number of touched blocks`. Use 64-bit integers: this can exceed 2^31.

## Complexity

- **Time:** O(k), where k is the number of black cells (four corners each).
- **Space:** O(k) for the map.
