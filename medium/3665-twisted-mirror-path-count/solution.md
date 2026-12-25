# 3665. Twisted Mirror Path Count

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/twisted-mirror-path-count/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count paths of a robot moving only right or down from the top-left to the bottom-right cell of a 0/1 grid, modulo 1e9+7. Entering a mirror cell (1) forces a turn: moving right becomes moving down and vice versa, possibly into another mirror; leaving the grid kills the path.

## Idea

What happens in a mirror cell depends on the direction you entered from, so the DP state needs the direction: `right[i][j]` and `down[i][j]` are the number of ways to enter cell `(i, j)` moving right or down. Moves only go right or down, so processing cells in row-major order is a valid topological order.

- Empty cell: all `right + down` arrivals may leave either right or down.
- Mirror cell: arrivals moving right must leave downward, arrivals moving down must leave rightward.

Arrivals that would leave the grid simply fall into the padding row or column and are never counted.

## Steps

1. Allocate `(m+1) x (n+1)` tables for `right` and `down`; set `right[0][0] = 1` (the start).
2. For each cell in row-major order, push its counts to `(i, j+1)` and `(i+1, j)` as described.
3. Return `right[m-1][n-1] + down[m-1][n-1]` modulo 1e9+7.

## Complexity

- **Time:** O(m n).
- **Space:** O(m n).
