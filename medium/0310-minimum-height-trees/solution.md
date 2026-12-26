# 310. Minimum Height Trees

**Difficulty:** Medium · **Tags:** Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort · [Problem on LeetCode](https://leetcode.com/problems/minimum-height-trees/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An undirected tree with `n` labelled nodes can be hung from any node as its root. Return every node that, used as the root, gives the smallest possible height.

## Idea

Running a BFS from every node costs O(n²). Instead, notice that the best roots sit in the middle of the tree's longest path: the height from a root is its distance to the farthest leaf, and the centre of the longest path minimises that. We find the centre by peeling: remove all current leaves at once, which turns some of their neighbours into new leaves, and repeat. Every round shortens every longest path by one at each end, so when at most two nodes remain they are the centre. There are never more than two such roots.

## Steps

1. If `n <= 2`, every node is an answer.
2. Build adjacency lists and degrees; the first layer of leaves is every node of degree 1.
3. While more than 2 nodes remain: subtract the number of leaves, then for each leaf decrement its neighbours' degrees; neighbours that drop to degree 1 form the next layer.
4. The last layer is the answer (one or two nodes, any order).

## Complexity

- **Time:** O(n), every node and edge is removed once.
- **Space:** O(n) for the adjacency lists and the layers.
