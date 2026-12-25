# 3593. Minimum Increments to Equalize Leaf Paths

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Tree, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/minimum-increments-to-equalize-leaf-paths/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A tree rooted at 0 has a cost on every node. You may raise the costs of some nodes by any amounts so that every root-to-leaf path has the same total. Return the fewest nodes whose cost has to change.

## Idea

Costs can only go up, so the common total can be no less than the heaviest path, and it is cheapest to aim exactly at it. Let `best[v]` be the heaviest path sum from `v` down to a leaf. At a node `v`, every child subtree must end up with the same value, namely the largest `best` among the children. A child that already has it needs nothing; a lighter child can be fixed with **one** change, by raising that child's own cost by the difference, which lifts all paths below it at once. Changing deeper nodes instead could never use fewer changes, and the children of a lighter child are already balanced among themselves.

So the answer is the number of non-root nodes whose `best` is below the largest `best` among their siblings.

## Steps

1. Build the adjacency list and an iterative DFS order from the root with parents.
2. In reverse order compute `best[v] = cost[v] + max best of children` and each node's largest child value.
3. Count the nodes `v != 0` with `best[v] < largest child value of parent[v]`.

## Complexity

- **Time:** O(n).
- **Space:** O(n).
