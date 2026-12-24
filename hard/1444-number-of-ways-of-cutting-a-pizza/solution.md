# 1444. Number of Ways of Cutting a Pizza

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Memoization, Matrix, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/number-of-ways-of-cutting-a-pizza/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A rectangular grid has apple and empty cells. Make `k - 1` straight cuts; each cut splits the current piece by a row or column boundary and hands away the top part (horizontal cut) or the left part (vertical cut), keeping the rest. Every piece, the last one included, must hold at least one apple. Count the ways, modulo 10^9 + 7.

## Idea

Since the top or left part is always given away, the piece we still hold is always a bottom-right corner of the grid: rows `r..` and columns `c..`. So the state is just `(r, c)` plus how many pieces still have to be made.

- `dp[1][r][c] = 1` if the corner piece has an apple, else 0.
- `dp[p][r][c]` = sum over horizontal cuts `nr` in `r+1..rows-1` whose given-away rows `r..nr-1` hold an apple, of `dp[p-1][nr][c]`, plus the same over vertical cuts `nc`, using `dp[p-1][r][nc]`.

Checking "does this part hold an apple" must be O(1): keep a suffix count `apples[r][c]` of apples in the corner `(r, c)`. The rows `r..nr-1` of the corner hold `apples[r][c] - apples[nr][c]` apples, and the columns `c..nc-1` hold `apples[r][c] - apples[r][nc]`.

Only the previous layer `p - 1` is needed, so two 2D tables are enough.

## Steps

1. Build the suffix count `apples` with an extra zero row and column.
2. Fill layer 1: 1 where the corner has an apple.
3. For `p = 2..k`, compute each `(r, c)` from layer `p - 1` by trying every horizontal and vertical cut whose given-away part has an apple; take the sum modulo 10^9 + 7.
4. Return the value at `(0, 0)` of layer `k`.

## Complexity

- **Time:** O(k · R · C · (R + C)).
- **Space:** O(R · C).
