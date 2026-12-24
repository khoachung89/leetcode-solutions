# 1301. Number of Paths with Max Score

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/number-of-paths-with-max-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

On a square board, walk from the start cell in the bottom-right corner to the end cell in the top-left corner, stepping only up, left or diagonally up-left and never onto an obstacle. Each digit cell you pass adds its value to the score. Return the highest score you can reach together with how many paths reach it (modulo 1e9+7), or `[0, 0]` if the end cannot be reached.

## Idea

Every move goes up or left, so the cells form a DAG ordered from bottom-right to top-left. For each cell keep two numbers: the best score from `S` to that cell and how many paths achieve it. A cell can only be entered from its down, right and down-right neighbours, so once those three are known the cell is settled:

- take the largest score among the reachable neighbours,
- add up the path counts of exactly the neighbours that tie for that score,
- add the cell's own digit to the score.

A count of 0 marks a cell that `S` cannot reach, which removes the need for a separate "reachable" flag.

## Steps

1. Make `(n+1) x (n+1)` tables `best` and `ways` filled with 0; the extra row and column act as unreachable padding. Set `ways` at `S` to 1.
2. Visit cells from the bottom row up and from right to left inside a row. Skip obstacles and `S` itself.
3. For each cell, look at the three neighbours with `ways > 0`; find the top score and sum the counts of the neighbours holding it (mod 1e9+7).
4. If some neighbour was reachable, store `top + digit` (the end cell `E` counts as 0) and the count.
5. Return `[best, ways]` at `E`, or `[0, 0]` if its count is 0.

## Complexity

- **Time:** O(n²): every cell looks at three neighbours.
- **Space:** O(n²) for the two tables.
