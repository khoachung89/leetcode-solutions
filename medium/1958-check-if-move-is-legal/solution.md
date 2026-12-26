# 1958. Check if Move is Legal

**Difficulty:** Medium · **Tags:** Array, Matrix, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/check-if-move-is-legal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

On an 8 x 8 board of black, white and free cells, a player puts a piece of their color on a free cell. The move is legal if, in some straight direction (horizontal, vertical or diagonal), the new piece becomes one end of a line of at least three cells whose two ends are the player's color and whose middle cells are all the other color. Decide whether the move is legal.

## Idea

The new piece is always one endpoint, so we only need to look outward from it in each of the 8 directions. Step over cells of the opposite color; stop at the first cell that is not. The direction makes a good line exactly when at least one opposite cell was crossed and the stopping cell is on the board and holds the player's color.

## Steps

1. For each direction `(dr, dc)` other than `(0, 0)`:
   1. Start one step away from the move and count the steps.
   2. While the cell is on the board and holds the opposite color, keep stepping.
   3. If at least one opposite cell was crossed and the current cell is on the board with the player's color, return true.
2. Return false.

## Complexity

- **Time:** O(8 * 8) = O(1), at most 7 steps in each of 8 directions.
- **Space:** O(1).
