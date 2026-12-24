# 1284. Minimum Number of Flips to Convert Binary Matrix to Zero Matrix

**Difficulty:** Hard · **Tags:** Array, Hash Table, Bit Manipulation, Breadth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-flips-to-convert-binary-matrix-to-zero-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A small 0/1 grid (at most 3 x 3) can be changed by choosing a cell, which toggles that cell and its up/down/left/right neighbours. Return the fewest such moves that turn every cell into 0, or -1 if that cannot happen.

## Idea

With at most 9 cells the whole grid fits in a 9-bit integer, so there are at most 512 possible grids. Each move is "XOR the state with a fixed mask" (the chosen cell plus its in-bounds neighbours). The question becomes a shortest path in an unweighted graph whose nodes are bitmasks, and breadth-first search from the starting mask reaches the all-zero mask in the fewest moves. If BFS runs out of states without seeing 0, the answer is -1.

(Toggling the same cell twice cancels out and the order of moves does not matter, so the answer is also the smallest subset of cells whose masks XOR to the start; BFS finds it without reasoning about that explicitly.)

## Steps

1. Build `start`: bit `r * n + c` is set when `mat[r][c] == 1`.
2. For every cell precompute its toggle mask (itself and the up to four neighbours inside the grid).
3. BFS from `start` with a distance table. Pop a state; if it is 0, return its distance.
4. For each mask, the next state is `state ^ mask`; push it if not seen yet with distance + 1.
5. If the queue empties, return -1.

## Complexity

- **Time:** O(2^(mn) · mn): each of the at most 512 states tries mn moves.
- **Space:** O(2^(mn)) for the distance table and the queue.
