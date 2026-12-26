# 785. Is Graph Bipartite?

**Difficulty:** Medium · **Tags:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Graph Coloring, Bipartite Graph · [Problem on LeetCode](https://leetcode.com/problems/is-graph-bipartite/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An undirected graph is given as adjacency lists (it may be disconnected). Decide whether its nodes can be split into two groups so that every edge joins nodes from different groups.

## Idea

Try to colour the graph with two colours. Once one node of a connected component gets a colour, every neighbour is forced to the other colour, and so on, so a BFS spreads the only possible colouring. If an edge ever connects two nodes of the same colour, the component contains an odd cycle and no split exists. Every component must be started separately, since the graph may be disconnected.

## Steps

1. Set every node's colour to -1 (uncoloured).
2. For each uncoloured node, give it colour 0 and BFS from it.
3. For each edge `u - v`: if `v` is uncoloured, give it the other colour and enqueue it; if it has the same colour as `u`, return false.
4. If all components are coloured without conflict, return true.

## Complexity

- **Time:** O(V + E).
- **Space:** O(V) for the colours and the queue.
