# 1993. Operations on Tree

**Difficulty:** Medium · **Tags:** Array, Hash Table, Tree, Depth-First Search, Breadth-First Search, Design · [Problem on LeetCode](https://leetcode.com/problems/operations-on-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a class over a rooted tree (given as a parent array) where users can lock and unlock nodes. Besides plain lock and unlock, an "upgrade" locks a node for a user and frees all of its locked descendants, but only when the node is free, no ancestor is locked and at least one descendant is locked.

## Idea

Store, for every node, which user holds its lock (0 for free) and the list of its children. Lock and unlock are O(1) checks on that array. Upgrade checks its three conditions directly: the node's own slot, the chain of ancestors through the parent array, and the subtree through the children lists. The subtree walk can unlock descendants as it goes; if it finds none, nothing changed and the answer is false.

## Steps

1. Constructor: `locked = [0] * n`, `children[parent[v]].append(v)` for every non-root `v`.
2. `lock`: succeed only if `locked[num] == 0`, then store the user.
3. `unlock`: succeed only if `locked[num] == user`, then clear it.
4. `upgrade`: fail if the node is locked; walk up the parents and fail on any locked ancestor; walk the subtree with a stack, clearing every locked node; fail if none was locked, otherwise lock the node for the user.

## Complexity

- **Time:** lock and unlock O(1); upgrade O(n) in the worst case (ancestor chain plus subtree).
- **Space:** O(n) for the lock array and children lists.
