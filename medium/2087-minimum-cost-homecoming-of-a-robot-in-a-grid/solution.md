# 2087. Minimum Cost Homecoming of a Robot in a Grid

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-homecoming-of-a-robot-in-a-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A robot moves one cell at a time (up, down, left, right) on a grid from a start cell to its home cell. Entering a cell in row `r` by a vertical move costs `rowCosts[r]`; entering a cell in column `c` by a horizontal move costs `colCosts[c]`. All costs are non-negative. Find the cheapest total cost to get home.

## Idea

To change rows from `r0` to `r1`, any path has to make at least one vertical move into every row strictly after `r0` up to and including `r1`; likewise for columns. Those entries are unavoidable, and since costs are non-negative, extra moves can only add cost. The straight path (move vertically to `r1`, horizontally to `c1`) pays each unavoidable entry exactly once, so its cost is the minimum. Even though it looks like a shortest-path problem, no search is needed.

## Steps

1. Walk `r` from `startPos[0]` towards `homePos[0]` one step at a time, adding `rowCosts[r]` for each new row.
2. Walk `c` from `startPos[1]` towards `homePos[1]`, adding `colCosts[c]` for each new column.
3. Return the sum. The starting row and column are never paid for.

## Complexity

- **Time:** O(m + n).
- **Space:** O(1).
