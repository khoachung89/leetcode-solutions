# 3363. Find the Maximum Number of Fruits Collected

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/find-the-maximum-number-of-fruits-collected/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Three children start in three corners of an `n x n` grid of fruit counts and each makes exactly `n - 1` moves to the bottom-right corner, each with its own set of allowed moves. A room's fruit is collected only once. Maximize the fruit collected.

## Idea

The child starting at the top-left needs `n - 1` diagonal steps to reach the opposite corner in exactly `n - 1` moves, so its path is the main diagonal. The child from the top-right moves one row down per move, and the child from the bottom-left moves one column right per move. The top-right child can always stay strictly above the diagonal (touching it never adds anything, since the diagonal is already taken), and the bottom-left child strictly below, so the three never share a room except the final corner. Each of the two then becomes an independent path DP: row by row, `best[i][j] = fruits[i][j] + max(best[i-1][j-1], best[i-1][j], best[i-1][j+1])`, restricted to cells it can reach (`j >= n - 1 - i`) above the diagonal. The bottom-left child is the same DP on the transposed grid.

## Steps

1. Add up the diagonal.
2. Run the row DP for the top-right child over rows `0..n-2`, cells `max(i + 1, n - 1 - i) <= j <= n - 1`; its value is `best[n-2][n-1]`.
3. Run the same DP on the transposed grid for the bottom-left child.
4. Return the three totals added.

## Complexity

- **Time:** O(n^2).
- **Space:** O(n) per DP row (plus O(n^2) for the transposed copy in Python).
