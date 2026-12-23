# 1632. Rank Transform of a Matrix

**Difficulty:** Hard · **Tags:** Array, Union-Find, Graph Theory, Topological Sort, Sorting, Matrix · [Problem on LeetCode](https://leetcode.com/problems/rank-transform-of-a-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Replace every entry of a matrix with a positive rank so that, inside any single row or column, the ranks keep the same order as the values (equal values get equal ranks, a larger value a larger rank), and the ranks are as small as possible.

## Idea

Hand out ranks in increasing order of value. When we reach a value, every smaller value in the matrix already has its final rank, so a cell's rank only needs to exceed the largest rank already placed in its row and in its column.

The catch is equal values: two equal cells sharing a row or column must get the **same** rank, and this links chains of cells across the matrix. Treat each row and each column as a node and, for every cell holding the current value, union its row with its column. All cells in one component must share a rank, namely 1 + the largest `rowMax`/`colMax` over every cell in the component.

## Steps

1. Group cell positions by value and process the values in increasing order.
2. For the current value, union `row r` with `column c` (node `m + c`) for each of its cells.
3. For each component, take the maximum of `rowMax[r]` and `colMax[c]` over its cells; the component's rank is that plus one.
4. Write the rank into each cell, then set `rowMax[r]` and `colMax[c]` to it. Reset the touched union-find nodes before the next value.

## Complexity

- **Time:** O(m·n·log(m·n)) for sorting; the union-find work is nearly linear.
- **Space:** O(m·n) for the groups and the answer.
