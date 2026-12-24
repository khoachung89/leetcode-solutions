# 1719. Number Of Ways To Reconstruct A Tree

**Difficulty:** Hard · **Tags:** Array, Hash Table, Tree, Graph Theory, Simulation · [Problem on LeetCode](https://leetcode.com/problems/number-of-ways-to-reconstruct-a-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You get a list of unordered pairs of nodes. Count the rooted trees on exactly these nodes in which two nodes form a pair **if and only if** one is an ancestor of the other. Answer `0` if there is no such tree, `1` if there is exactly one, and `2` if there are several.

## Idea

Call two nodes related when they form a pair, and let `deg(v)` be the number of nodes related to `v`. In a valid tree, `v` is related to all its ancestors and all its descendants, so:

- the **root** is related to everyone: its degree is `n - 1`;
- an ancestor's related set contains its descendant's related set (plus the descendant itself), so going up the tree the degree never decreases.

So the parent of `v` must be, among the nodes related to `v`, the one with the **smallest degree that is still at least `deg(v)`**: the closest ancestor. Once that candidate is picked, check the containment: every node related to `v` (other than the parent) must also be related to the parent. If that fails for any node, no tree works.

If some node has the same degree as its parent, the two related sets are the same, so the two nodes can swap places and the tree is not unique: the answer is `2` (unless another node makes it `0`).

## Steps

1. Build the related sets from the pairs; `n` is the number of distinct nodes.
2. Find a node with degree `n - 1`; if none exists, return `0`.
3. For every other node `v`: pick its parent as described; if there is none, return `0`.
4. Check that every node related to `v` except the parent is related to the parent; otherwise return `0`.
5. If the parent's degree equals `deg(v)`, remember that the answer is `2`.
6. Return `2` if remembered, else `1`.

## Complexity

- **Time:** O(n + m) for `m` pairs: each node scans its related set twice, with O(1) set lookups.
- **Space:** O(n + m) for the related sets.
