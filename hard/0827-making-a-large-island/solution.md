# 827. Making A Large Island

**Difficulty:** Hard · **Tags:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Problem on LeetCode](https://leetcode.com/problems/making-a-large-island/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In an n x n grid of land (1) and water (0), you may turn at most one water cell into land. Return the size of the largest island (4-directionally connected land) that can exist afterwards.

## Idea

Trying every water cell and re-measuring the islands each time costs O(n^4). But flipping one cell only merges the islands that touch it, so all we need per water cell is the sizes of its neighbouring islands, and those never change. Compute them once:

1. Flood-fill every island, give it an id, and record `size[id]`; store the id in every one of its cells.
2. For each water cell, collect the ids of its up to four neighbours **without duplicates** (one island can touch the cell from two or three sides), and the new island size is `1 + sum of size[id]`.

The answer is the best such value, or the largest existing island when the grid has no water at all (an all-land grid gives n^2). A grid of only water gives 1.

The flood fill uses an explicit stack, since an island can have 250,000 cells and deep recursion would overflow.

## Steps

1. Label all islands with ids starting from 1 and record their sizes.
2. Start `best` at the largest island size (0 if none).
3. For each water cell, gather the distinct ids among its neighbours and update `best` with `1 + their sizes`.
4. Return `best`.

## Complexity

- **Time:** O(n^2): each cell is labelled once and each water cell checks four neighbours.
- **Space:** O(n^2) for the labels and the flood-fill stack.
