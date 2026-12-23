# 741. Cherry Pickup

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/cherry-pickup/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

On a square grid of empty cells, cherries and thorns, walk from the top-left to the bottom-right moving only right or down, then come back moving only left or up, collecting each cherry at most once. Return the most cherries you can get, or 0 if the far corner cannot be reached.

## Idea

Doing the best trip there and then the best trip back is greedy and can fail. The return trip, read backwards, is just another path from the top-left to the bottom-right. So the task is to choose two right/down paths at once. Move both walkers one step at a time: after `k` steps each one is on the anti-diagonal `r + c = k`, so a state is just the two rows `(r1, r2)`. Both walkers are on the same cell exactly when `r1 == r2`, which is when a cherry must be counted once.

## Steps

1. `dp[r1][r2]` holds the best total after `k` steps; start with `dp[0][0] = grid[0][0]`.
2. For `k = 1 .. 2n - 2`, fill a new table. For every pair of rows `r1 <= r2` on diagonal `k` whose cells are not thorns, take the best of the four ways the walkers could have arrived (each came from above or from the left).
3. Add the cherries on the two cells, once if they are the same cell.
4. Unreachable states stay at minus infinity. The answer is `max(0, dp[n-1][n-1])`.

Keeping `r1 <= r2` halves the work, since the two walkers are interchangeable.

## Complexity

- **Time:** O(n^3): 2n diagonals times O(n^2) row pairs.
- **Space:** O(n^2) for two layers of the table.
