# 3493. Properties Graph

**Difficulty:** Medium · **Tags:** Array, Hash Table, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/properties-graph/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each row of `properties` is a node. Two nodes are linked when their rows have at least `k` distinct values in common. Count the connected components of that graph.

## Idea

The graph is defined only implicitly, but it is small (at most 100 rows of 100 values), so we can test every pair. Turning each row into a set removes duplicates, so "distinct values in common" is simply the size of the set intersection. Every time a pair qualifies, merge the two nodes in a union-find; each successful merge lowers the component count by one.

## Steps

1. Convert each row to a set of its values.
2. Start with `n` components and a union-find over the rows.
3. For every pair `i < j`, count shared values; if the count is at least `k`, union them and decrease the count when the roots differ.
4. Return the remaining count.

## Complexity

- **Time:** O(n² · m) for the pair checks (union-find work is almost constant).
- **Space:** O(n · m) for the sets.
