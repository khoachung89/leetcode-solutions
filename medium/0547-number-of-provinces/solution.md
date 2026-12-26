# 547. Number of Provinces

**Difficulty:** Medium · **Tags:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/number-of-provinces/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

`n` cities are described by a symmetric adjacency matrix (`1` where two cities are directly linked). Cities linked directly or through other cities form one province. Return how many provinces there are, i.e. the number of connected components of the graph.

## Idea

Counting connected components is the textbook use of **Union-Find** (disjoint set union). Start with every city in its own group, so there are `n` groups. For each link `(i, j)`, merge the groups of `i` and `j`. A merge that actually joins two different groups lowers the count by one; a link inside a group changes nothing. Whatever remains is the number of provinces.

The matrix is symmetric and the diagonal is always 1, so only the cells above the diagonal (`j > i`) need to be read. `find` uses path halving to keep the trees shallow.

A DFS or BFS from each unvisited city, counting how many searches start, works equally well in O(n^2).

## Steps

1. `parent[i] = i` for every city; `provinces = n`.
2. For each `i < j` with `isConnected[i][j] == 1`: find both roots; if they differ, link one to the other and decrement `provinces`.
3. Return `provinces`.

## Complexity

- **Time:** O(n^2 · α(n)), reading the upper half of the matrix with near-constant `find`.
- **Space:** O(n) for the parent array.
