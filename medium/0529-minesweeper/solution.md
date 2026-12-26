# 529. Minesweeper

**Difficulty:** Medium · **Tags:** Array, Depth-First Search, Breadth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/minesweeper/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a Minesweeper board (`M` hidden mine, `E` hidden empty square, `B` revealed blank, digits revealed counts, `X` revealed mine) and one click, return the board after that click is played by the usual rules.

## Idea

Clicking a mine just turns it into `X`. Clicking a hidden empty square starts a flood fill over the board: a revealed square shows the number of mines among its 8 neighbours; if that number is 0 it becomes `B` and opens all its hidden neighbours, otherwise it shows the digit and the spread stops there. This is BFS (or DFS) on a grid with 8-way moves, where numbered squares are the boundary.

To avoid visiting a square twice, mark it as revealed (`B`) the moment it is put in the queue; when it is taken out, it is turned into a digit if it has mines around it.

## Steps

1. If the clicked square is `M`, set it to `X` and return.
2. Otherwise mark it `B` and put it in a queue.
3. Pop a square, count `M` among its in-board neighbours.
4. If the count is positive, write the digit and stop expanding from it.
5. If it is zero, for every neighbour that is still `E`, mark it `B` and enqueue it.
6. Return the board when the queue is empty.

## Complexity

- **Time:** O(m · n), each square is queued at most once and checks 8 neighbours.
- **Space:** O(m · n) for the queue in the worst case.
