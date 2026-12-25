# 2850. Minimum Moves to Spread Stones Over Grid

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Backtracking, Bit Manipulation, Matrix, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/minimum-moves-to-spread-stones-over-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A 3 x 3 board holds 9 stones in total, some cells with several and some with none. One move shifts one stone to a side-adjacent cell. Find the fewest moves that leave exactly one stone in every cell.

## Idea

Stones never block each other, so moving a stone from cell A to cell B costs exactly their Manhattan distance. The task becomes a matching: list every surplus stone (a cell with `x` stones contributes `x - 1` copies of itself) and every empty cell; there are equally many of each, at most 8. Try every way to pair surplus stones with empty cells and keep the cheapest total. With at most 8! = 40320 pairings, plain backtracking is fast, and pruning on the best total so far makes it faster.

## Steps

1. Collect the empty cells and, for each cell with more than one stone, its surplus copies.
2. Backtrack: give surplus stone `i` each still-free empty cell in turn, adding the Manhattan distance.
3. Stop a branch once its cost reaches the best found; record the total when all stones are placed.
4. Return the best total.

## Complexity

- **Time:** O(m!) with `m <= 8` empty cells, a constant here.
- **Space:** O(m) for the recursion.
