# 959. Regions Cut By Slashes

**Difficulty:** Medium · **Tags:** Array, Hash Table, Depth-First Search, Breadth-First Search, Union-Find, Matrix, Planar Graph · [Problem on LeetCode](https://leetcode.com/problems/regions-cut-by-slashes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An n x n grid of unit squares holds `/`, `\` or a blank in each square, and each slash is a wall along that square's diagonal. Count the connected areas the walls split the big square into.

## Idea

Cut every cell along both diagonals into four triangles (top, right, bottom, left). A slash only keeps some of these triangles apart; everything else touches:

- blank: all four triangles are one piece;
- `/`: top joins left, right joins bottom;
- `\`: top joins right, bottom joins left.

Across cell borders, a cell's right triangle always touches the left triangle of the cell to its right, and its bottom triangle the top triangle of the cell below. Union-find over the `4n²` triangles merges all these, and the number of sets left is the answer.

## Steps

1. Create a union-find over `4 * n * n` items and a counter `regions = 4 * n * n`.
2. For each cell, union its triangles according to its character.
3. Union its right triangle with the neighbour's left one, and its bottom triangle with the lower neighbour's top one.
4. Every successful union lowers `regions` by one; return it.

## Complexity

- **Time:** O(n² · α(n²)), a constant number of unions per cell.
- **Space:** O(n²) for the parent array.
