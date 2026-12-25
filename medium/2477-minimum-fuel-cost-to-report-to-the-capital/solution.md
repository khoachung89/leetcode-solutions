# 2477. Minimum Fuel Cost to Report to the Capital

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Breadth-First Search, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/minimum-fuel-cost-to-report-to-the-capital/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A tree of cities has the capital at node 0, and every other city sends one representative there. Cars hold a fixed number of seats, people may switch cars at any city, and each road a car drives costs one litre. Find the least total fuel.

## Idea
Look at one edge instead of one person. The edge from a node to its parent is crossed by exactly the representatives of that node's subtree, all heading toward the capital. Since people can pool together at every city, those `size` people can cross the edge in `ceil(size / seats)` cars, and no fewer. The edges are independent, so the answer is the sum of `ceil(size / seats)` over all non-root nodes.

## Steps
1. Build the adjacency list.
2. Run an iterative DFS from node 0, recording each node's parent and the order nodes were visited.
3. Walk that order backwards (children before parents). For each node other than 0: add `ceil(size / seats)` to the fuel and add its size to its parent's.
4. Return the fuel (it can exceed 32 bits in C#, so use a `long`).

## Complexity
- **Time:** O(n).
- **Space:** O(n) for the graph, the stack and the sizes.
