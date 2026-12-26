# 2017. Grid Game

**Difficulty:** Medium · **Tags:** Array, Matrix, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/grid-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two robots cross a 2-row grid from the top-left to the bottom-right corner, moving only right or down. The first robot goes first and zeroes every cell it visits; the second then collects as much as it can from what is left. The first robot wants the second's total to be as small as possible. Return the second robot's total under that play.

## Idea

Each path goes down exactly once, so the first robot's path is fully described by the column `c` where it turns. After it passes, only two strips still hold points: the top row to the right of `c`, and the bottom row to the left of `c`. The second robot can collect one strip or the other, never both, so it takes the larger one.

The answer is therefore `min over c of max(topSuffix(c), bottomPrefix(c))`. Note that the first robot should not greedily maximize its own points; it must minimize the opponent's best option, which is a different goal.

## Steps

1. Let `topRest` be the sum of the whole top row and `bottomRest = 0`.
2. For each column `c` from left to right:
   - subtract `grid[0][c]` from `topRest` (now the top cells strictly right of `c`);
   - candidate = `max(topRest, bottomRest)`; keep the minimum;
   - add `grid[1][c]` to `bottomRest` (bottom cells strictly left of the next column).
3. Return the minimum candidate.

Totals can exceed 32 bits (up to 5 * 10^9), so C# returns `long`.

## Complexity

- **Time:** O(n) for n columns.
- **Space:** O(1).
