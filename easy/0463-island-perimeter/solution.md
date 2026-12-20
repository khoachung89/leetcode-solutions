# 463. Island Perimeter

**Difficulty:** Easy · **Tags:** Array, Depth-First Search, Breadth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/island-perimeter/)

## What is asked

A grid of 0s (water) and 1s (land) holds exactly one island made of edge-connected land cells. Return the length of the island's outline.

## Idea

Each land cell brings 4 sides. Every edge shared by two neighbouring land cells is not part of the outline, and it removes one side from each of the two cells, so it costs 2. Counting each shared edge once (look only up and left) gives the answer without any search. A lake inside the island is handled too, because the edges around it are counted as land-water edges just like the outer ones.

## Steps

1. Walk over every cell.
2. For a land cell add 4.
3. If the cell above is land subtract 2; if the cell to the left is land subtract 2.
4. Return the total.

## Complexity

- **Time:** O(rows × cols).
- **Space:** O(1).
