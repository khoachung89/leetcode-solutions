# 133. Clone Graph

**Difficulty:** Medium · **Tags:** Hash Table, Depth-First Search, Breadth-First Search, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/clone-graph/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given one node of a connected undirected graph, return a deep copy of the whole graph: new node objects with the same values and the same neighbour lists, sharing nothing with the original.

LeetCode names the node class `Node`; in this repo it is `GraphNode` (fields `val`, `neighbors`). Tests describe a graph as an adjacency list where entry `i` lists the neighbours of the node with value `i + 1`; the harness also fails a result that reuses any original node.

## Idea

A graph can have cycles, so a plain recursive copy would loop forever, and a node reached by two paths must be copied only once. One hash map from **original node to its copy** solves both: it is the "visited" set of the traversal and the place to look up the copy of a neighbour that was already created. Traverse with BFS; whenever we see a neighbour for the first time, create its copy and queue it; then append the neighbour's copy to the current node's copy.

## Steps

1. If `node` is null, return null.
2. Put `node -> copy(node)` in the map and push `node` on a queue.
3. Pop `cur`. For each neighbour `nb`:
   - if `nb` has no copy yet, create it and push `nb`;
   - append `copy(nb)` to `copy(cur).neighbors`.
4. When the queue is empty, return `copy(node)`.

Each edge `cur - nb` is seen from both ends, and each end appends to its own copy, so neighbour order is preserved.

## Complexity

- **Time:** O(V + E).
- **Space:** O(V) for the map and the queue.
