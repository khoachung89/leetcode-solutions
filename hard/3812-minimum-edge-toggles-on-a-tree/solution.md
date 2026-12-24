# 3812. Minimum Edge Toggles on a Tree

**Difficulty:** Hard · **Tags:** Tree, Depth-First Search, Graph Theory, Topological Sort, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-edge-toggles-on-a-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every node of a tree has a 0/1 color. Toggling an edge flips the colors of both of its endpoints. Return the sorted indices of a shortest list of toggles that turns the start colors into the target colors, or `[-1]` if that is impossible.

## Idea

**Order and repetition do not matter.** Flips commute and toggling the same edge twice cancels out, so a shortest solution toggles each edge at most once: we are looking for a **set** of edges. A node ends up with the right color exactly when the number of chosen edges touching it has the parity `need[v] = start[v] xor target[v]`.

**Impossible case.** Each toggle changes the colors of two nodes, so the number of nodes whose color differs from the target changes by an even amount. If the number of nodes with `need = 1` is odd, return `[-1]`.

**Otherwise the set is forced, hence minimal.** Root the tree at 0 and process nodes from the leaves upward. When we reach a node `u`, all edges to its children have already been decided; the only edge left that can still change `u` is the edge to its parent. So that edge is chosen exactly when `u` still needs an odd number of flips, and choosing it flips the parent's need. At the root, the remaining need equals the parity of the total, which is even, so the root comes out right. Because every choice was forced, this is the only valid set, so it is also the smallest one.

## Steps

1. `need[v] = start[v] != target[v]`; if the sum is odd, return `[-1]`.
2. Build the adjacency list with edge indices; run an iterative DFS from node 0 to record each node's parent, parent edge and a preorder.
3. Walk the preorder backwards (children before parents). For a non-root `u` with `need[u] = 1`, take its parent edge and flip `need[parent[u]]`.
4. Sort the chosen indices and return them (an empty list when nothing must change).

## Complexity

- **Time:** O(n log n) because of the final sort (the tree walk is O(n)).
- **Space:** O(n).
