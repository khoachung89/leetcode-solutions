# 3938. Maximum Path Intersection Sum in a Grid

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Matrix, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-path-intersection-sum-in-a-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
One walker goes from the top-left to the bottom-right corner moving only right or down; another goes from the bottom-left to the top-right corner moving only right or up. Choose both routes so that the cells they have in common have the largest possible total value, and return that total.

## Idea
Do not search over pairs of paths; describe what the common part can look like.

- Both walkers move right column by column. In each column the first walker goes down and the second goes up, so once they meet they can only share cells in a straight line: they either walk **the same row** together (both moving right), or they cross in **one column** walking the same cells in opposite directions. Leaving a shared row or column, they separate for good (one is above the other from then on). So the shared cells are a single horizontal run in one row or a single vertical run in one column. They always share at least one cell, since one route goes from the top edge to the bottom edge and the other from the bottom edge to the top edge.
- **Every run of two or more cells is achievable.** For a horizontal run, let one walker arrive from the left and the other from above or below, and leave the same way mirrored; with at least two rows there is always room. For a vertical run, the down-walker enters at its top and the up-walker at its bottom, from the left or from the corner, and they leave through different sides.
- **A single cell is achievable only in the interior.** On the left or right border column, or on the top or bottom row, the walkers are forced to enter or leave through the same neighbour, so the shared part grows to at least two cells. Inside the grid, one walker can pass horizontally and the other vertically, crossing in just that cell.

So the answer is the maximum of: the best sum of a contiguous run of length at least 2 in any row or any column, and the largest interior cell. A run of length at least 2 ending at index `r` is `prefix[r + 1] - min(prefix[0..r - 1])`, a Kadane-style scan.

## Steps
1. For each row and each column, compute the best run sum of length at least 2 with prefix sums and a running minimum of the prefix that lags two places behind.
2. For each cell with `0 < i < m - 1` and `0 < j < n - 1`, consider its value alone.
3. Return the largest value found.

## Complexity
- **Time:** O(m·n): every cell is read a constant number of times.
- **Space:** O(m) for one column copy (O(1) in the JS/TS/C# versions that read the grid directly).
