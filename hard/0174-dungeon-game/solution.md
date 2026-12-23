# 174. Dungeon Game

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/dungeon-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A knight walks from the top-left cell of a grid to the bottom-right cell, moving only right or down. Each cell adds or removes health, and health must stay at least 1 at every moment. Find the smallest starting health that makes some path survivable.

## Idea

Going forward does not work well: a path state would need both "current health" and "lowest health so far", and the best choice for one can be the worst for the other. Going **backward** removes the problem. Let `need[i][j]` be the least health the knight must have when stepping onto cell `(i, j)` to finish alive. From that cell he continues to whichever neighbour (right or down) needs less, so

`need[i][j] = max(1, min(need[i+1][j], need[i][j+1]) - dungeon[i][j])`.

The `max(1, ...)` matters: a big potion cannot let him arrive with zero or negative health. At the princess, the "next" requirement is 1 (he must still be alive after the last cell).

## Steps

1. Keep one row `need` of length `n + 1`, filled with infinity. Set `need[n-1] = 1` as a virtual cell after the goal.
2. For rows `i` from bottom to top, columns `j` from right to left:
   - `need[j] = max(1, min(need[j], need[j+1]) - dungeon[i][j])` (`need[j]` still holds the row below, `need[j+1]` the cell to the right).
3. After the bottom row, reset the sentinel `need[n]` to infinity (only the goal had a virtual successor).
4. Return `need[0]`.

## Complexity

- **Time:** O(m·n), each cell once.
- **Space:** O(n), one row.
