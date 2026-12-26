# 576. Out of Boundary Paths

**Difficulty:** Medium · **Tags:** Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/out-of-boundary-paths/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A ball sits on a cell of an `m x n` grid and may make at most `maxMove` steps up, down, left or right. Count the move sequences that carry it off the grid (the sequence stops as soon as it leaves), modulo 10^9 + 7.

## Idea

Plain recursion branches four ways per step, which explodes. But a path's future depends only on where the ball is and how many moves remain, so count *how many ways* reach each cell after `k` moves instead of listing paths. From layer `k` to layer `k + 1`, each cell spreads its count to its four neighbours; a neighbour outside the grid means those ways have just escaped, so add them to the answer instead.

## Steps

1. `cur` is an `m x n` table of counts, all zero except `1` at the start cell.
2. Repeat `maxMove` times: make an empty table `nxt`; for every cell with `ways > 0` and every direction, add `ways` to the neighbour in `nxt` if it is inside the grid, otherwise to the answer. Then `cur = nxt`.
3. Keep every sum modulo 10^9 + 7 and return the answer.

## Complexity

- **Time:** O(maxMove · m · n), four directions per cell per step.
- **Space:** O(m · n) for two layers.
