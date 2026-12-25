# 79. Word Search

**Difficulty:** Medium · **Tags:** Array, String, Backtracking, Depth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/word-search/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A grid of letters and a word are given. Decide whether the word can be spelled by a path of cells where each step moves up, down, left or right, and no cell is used twice in the same path.

## Idea

Try every cell as the start and extend the path letter by letter with **depth-first search**. At each step only the four neighbours that hold the next letter are worth exploring. To stop a path from reusing a cell, temporarily overwrite the cell with a marker (`#`) while it is on the path and restore it when backtracking; this avoids a separate `visited` grid.

Two cheap checks cut the search a lot on bad inputs:

- **Letter counts:** if the grid has fewer copies of some letter than the word needs, the answer is `false` without any search.
- **Search from the rarer end:** spelling the word backwards finds the same paths. Starting from the letter that appears less often in the grid gives fewer starting points and less branching.

## Steps

1. Count letters in the grid and in the word; return `false` if any letter is short.
2. If the first letter is more common in the grid than the last, reverse the word.
3. `dfs(r, c, i)`:
   - `i == len(word)`: return `true`.
   - Out of bounds or `board[r][c] != word[i]`: return `false`.
   - Mark the cell, recurse into the four neighbours with `i + 1`, restore the cell, return whether any call succeeded.
4. Return `true` if `dfs` succeeds from any cell.

## Complexity

- **Time:** O(m · n · 3^L) for an m × n grid and word length L: after the first step each cell has at most 3 unvisited neighbours to try.
- **Space:** O(L) for the recursion (the board is marked in place).
