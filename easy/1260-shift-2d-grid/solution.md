# 1260. Shift 2D Grid

**Difficulty:** Easy · **Tags:** Array, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/shift-2d-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Shift every element of an `m x n` grid one step forward `k` times, where a step moves along a row, from the end of a row to the start of the next one, and from the last cell back to the first. Return the resulting grid.

## Idea

Read the grid row by row as one flat array of length `m * n`. One step is then a rotation of that array by one place, so `k` steps move the element at flat index `p` to `(p + k) mod (m * n)`. Taking `k mod (m * n)` first handles huge `k`.

## Steps

1. Let `total = m * n` and reduce `k %= total`.
2. For each cell `(i, j)`, compute `dest = (i * n + j + k) % total`.
3. Write the value to `result[dest / n][dest % n]`.

## Complexity

- **Time:** O(m * n).
- **Space:** O(m * n) for the result.
