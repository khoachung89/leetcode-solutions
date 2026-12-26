# 4061. Minimum Queen Moves to Reach Target

**Difficulty:** Easy · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/minimum-queen-moves-to-reach-target/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A queen stands on an empty 8 x 8 board. Find the fewest queen moves (any distance along a row, column or diagonal) that bring it exactly onto a given target square.

## Idea
The answer is never more than 2: the queen can always slide along its row to the target's column and then along that column to the target, and both squares are on the board. So only two questions remain:
- Is the queen already on the target? Then 0.
- Does one move suffice? That happens exactly when the two squares share a row (`dr = 0`), a column (`dc = 0`) or a diagonal (`dr = dc`), with `dr`, `dc` the absolute row and column differences. The board is empty, so nothing blocks the move.

Otherwise the answer is 2.

## Steps
1. Compute `dr = |sr - tr|` and `dc = |sc - tc|`.
2. Return 0 if both are 0, 1 if `dr == 0`, `dc == 0` or `dr == dc`, and 2 otherwise.

## Complexity
- **Time:** O(1).
- **Space:** O(1).
