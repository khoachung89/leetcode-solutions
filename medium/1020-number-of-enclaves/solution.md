# 1020. Number of Enclaves

**Difficulty:** Medium · **Tags:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Problem on LeetCode](https://leetcode.com/problems/number-of-enclaves/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a 0/1 grid where 1 is land, count the land cells from which you can never reach the edge of the grid by stepping between side-adjacent land cells.

## Idea

Turn the question around. Instead of asking, for each cell, "can I escape?", ask "which cells can be reached from the border?". Every land cell on the border escapes, and so does every land cell connected to one. A single flood fill started from all border land cells marks exactly the escaping cells; the land that stays unmarked is the answer.

## Steps

1. Push every land cell in the first and last row and column onto a stack and mark it.
2. Pop cells and push their unmarked land neighbours (up, down, left, right), marking them.
3. Count land cells that are still unmarked.

## Complexity

- **Time:** O(m·n): every cell is marked at most once and looked at a constant number of times.
- **Space:** O(m·n) for the marks and the stack (an explicit stack avoids deep recursion).
