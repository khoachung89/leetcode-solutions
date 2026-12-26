# 130. Surrounded Regions

**Difficulty:** Medium · **Tags:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Problem on LeetCode](https://leetcode.com/problems/surrounded-regions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A grid holds `'X'` and `'O'` cells. Every group of `'O'` cells (connected up, down, left, right) that cannot reach the edge of the grid is fully enclosed by `'X'` and must be turned into `'X'`. Change the grid in place.

## Idea

Deciding for each group "is it enclosed?" is awkward. The opposite question is easy: which `'O'` cells can reach the border? Exactly those connected to an `'O'` that sits on the border. So start a flood fill from every border `'O'` and mark everything it reaches with a temporary `'#'`.

After that, any `'O'` still on the grid was not reached, so it is enclosed and becomes `'X'`; every `'#'` goes back to `'O'`. This turns a per-region question into one flood fill plus one sweep.

The fill uses an explicit stack: a grid of up to 200 x 200 `'O'`s could otherwise recurse 40,000 levels deep.

## Steps

1. Push every border cell onto a stack.
2. Pop cells; if a cell is inside the grid and holds `'O'`, change it to `'#'` and push its four neighbours.
3. Sweep the grid: `'O'` becomes `'X'`, `'#'` becomes `'O'`.

## Complexity

- **Time:** O(m * n), each cell is filled at most once and swept once.
- **Space:** O(m * n) in the worst case for the stack.
