# 3619. Count Islands With Total Value Divisible by K

**Difficulty:** Medium · **Tags:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Problem on LeetCode](https://leetcode.com/problems/count-islands-with-total-value-divisible-by-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the 4-connected groups of positive cells in a grid whose values add up to a multiple of `k`.

## Idea

This is plain flood fill. Every positive cell belongs to exactly one island, so one sweep over the grid that starts a DFS at each unvisited positive cell finds every island once. While the DFS walks an island it adds the cell values; keeping the running sum modulo `k` avoids large numbers.

## Steps

1. Scan every cell; skip zeros and visited cells.
2. From a new positive cell, run an iterative DFS (explicit stack) over its positive neighbours, marking them visited and adding each value modulo `k`.
3. If the island's sum modulo `k` is 0, count it.

## Complexity

- **Time:** O(m n), each cell is pushed at most once.
- **Space:** O(m n) for the visited marks and the stack.
