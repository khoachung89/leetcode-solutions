# 2646. Minimize the Total Price of the Trips

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Tree, Depth-First Search, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/minimize-the-total-price-of-the-trips/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A tree has a price on each node, and a list of trips each travels along the unique path between two nodes, paying the price of every node on it. Before any trip we may halve the prices of a set of nodes, as long as no two of them are joined by an edge. Return the smallest possible total paid over all trips.

## Idea

The trips do not interact: the total is just `sum over nodes of count[u] · price[u]`, where `count[u]` is how many trip paths pass through `u`. So first find each trip's path (DFS from the start with parent pointers, then walk back from the end) and accumulate `count`. What remains is choosing an independent set of nodes to halve, which is the classic tree DP with two states per node: `full[u]` = best cost of `u`'s subtree if `u` is not halved (each child free to choose), `half[u]` = best cost if `u` is halved (every child must stay full).

## Steps

1. Build the adjacency list.
2. For each trip `(s, e)`, DFS from `s` to record parents, then walk from `e` back to `s`, adding 1 to `count` of every node on the way.
3. Root the tree at 0 and get a BFS order with parents.
4. Initialise `full[u] = count[u] · price[u]` and `half[u] = full[u] / 2` (prices are even).
5. In reverse BFS order, fold each node `u` into its parent `p`: `full[p] += min(full[u], half[u])`, `half[p] += full[u]`.
6. Return `min(full[0], half[0])`.

## Complexity

- **Time:** O(n · t) for the t trips' path searches plus O(n) for the DP.
- **Space:** O(n).
