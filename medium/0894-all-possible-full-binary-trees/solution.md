# 894. All Possible Full Binary Trees

**Difficulty:** Medium · **Tags:** Dynamic Programming, Tree, Recursion, Memoization, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/all-possible-full-binary-trees/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

List every full binary tree (each node has either zero or two children) with exactly `n` nodes, all holding the value 0. The trees may be returned in any order.

## Idea

Remove the root of a full binary tree with `k > 1` nodes and two full binary trees remain, of sizes `left` and `k - 1 - left`. Conversely, any pair of full trees with those sizes, joined under a new root, is a full tree of size `k`. So

`FBT(k) = { root(l, r) : left odd, l in FBT(left), r in FBT(k - 1 - left) }`, with `FBT(1)` the single leaf.

Two facts prune the work:

- A full binary tree always has an odd number of nodes (every internal node adds exactly two), so even `n` gives an empty list and only odd left sizes are tried.
- The same sizes come up again and again, so the lists are memoized by size. The resulting trees **share** subtree objects; that is fine because nothing modifies them, and it is what LeetCode's reference does too.

The number of trees grows like the Catalan numbers (`C((n - 1) / 2)`), so the output itself dominates the cost.

## Steps

1. If `n` is even, return `[]`.
2. `build(1)` is one leaf with value 0.
3. For odd `k`, for each odd `left` from 1 to `k - 2`, combine every tree of `build(left)` with every tree of `build(k - 1 - left)` under a new root.
4. Cache each `build(k)` and return `build(n)`.

## Complexity

- **Time:** O(C(n/2)), proportional to the number of trees produced (each needs one new root node thanks to sharing).
- **Space:** O(C(n/2)) for the lists of trees across all memoized sizes.
