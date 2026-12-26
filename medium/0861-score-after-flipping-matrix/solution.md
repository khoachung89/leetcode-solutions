# 861. Score After Flipping Matrix

**Difficulty:** Medium · **Tags:** Array, Greedy, Bit Manipulation, Matrix · [Problem on LeetCode](https://leetcode.com/problems/score-after-flipping-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A 0/1 matrix can be changed by toggling any whole row or whole column, any number of times. Each row is then read as a binary number; return the largest possible sum of those numbers.

## Idea

The leftmost bit of a row is worth more than all the bits to its right combined (`2^(n-1) > 2^(n-1) - 1`). So in the best answer every row starts with 1: if a row starts with 0, flipping it always gains. That fixes every row flip (a row is flipped exactly when its first cell is 0); flipping column 0 afterwards would only lose.

After that, columns are independent: each column `j > 0` contributes `(number of 1s) * 2^(n-1-j)`, and flipping it turns `ones` into `m - ones`. Take the larger of the two.

We never have to modify the grid: after the row flips, cell `(i, j)` is 1 exactly when `grid[i][j] == grid[i][0]`.

## Steps

1. Start with `total = m * 2^(n-1)` for the first column (all ones).
2. For each column `j >= 1`, count `ones` = rows where `grid[i][j] == grid[i][0]`.
3. Add `max(ones, m - ones) * 2^(n-1-j)`.
4. Return `total`.

## Complexity

- **Time:** O(m * n).
- **Space:** O(1).
