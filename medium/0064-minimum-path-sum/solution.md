# 64. Minimum Path Sum

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/minimum-path-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each cell of a grid holds a non-negative cost. Walking from the top-left cell to the bottom-right cell using only right and down steps, find the smallest possible total of the cells visited (both ends included).

## Idea

The cheapest way into a cell must come either from the cell above or from the cell to the left, so

`best(i, j) = grid[i][j] + min(best(i - 1, j), best(i, j - 1))`.

The first row can only be reached from the left and the first column only from above. Like in [Unique Paths II](../0063-unique-paths-ii/solution.md), one rolling array is enough: `best[j]` still holds the row above when we read it, and `best[j - 1]` already holds the current row.

## Steps

1. `best = [0] * cols`.
2. For each cell `(i, j)` in row-major order:
   - Start cell: `best[0] = grid[0][0]`.
   - First row: `best[j] = best[j - 1] + grid[0][j]`.
   - First column: `best[0] += grid[i][0]`.
   - Otherwise: `best[j] = min(best[j], best[j - 1]) + grid[i][j]`.
3. Return `best[cols - 1]`.

Greedy choices (always step to the cheaper neighbour) do not work: a cheap step now can lead into an expensive region later. The DP looks at every route implicitly.

## Complexity

- **Time:** O(m · n).
- **Space:** O(n) for the rolling row (or O(1) if the grid itself may be overwritten).
