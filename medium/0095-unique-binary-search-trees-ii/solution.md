# 95. Unique Binary Search Trees II

**Difficulty:** Medium · **Tags:** Dynamic Programming, Backtracking, Tree, Binary Search Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/unique-binary-search-trees-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build every structurally different binary search tree whose nodes hold exactly the values `1` to `n`, each once, and return the list of their roots in any order.

## Idea

In a BST of the values `lo..hi`, once a root value `r` is fixed the rest is forced into two independent smaller problems: the left subtree holds exactly `lo..r-1` and the right subtree exactly `r+1..hi`. So

`trees(lo, hi) = { node(r, L, R) : r in lo..hi, L in trees(lo, r-1), R in trees(r+1, hi) }`,

with `trees(lo, hi) = [empty]` when `lo > hi` (one way to build nothing, so the products still work).

Different roots, or the same root with different subtrees, give different shapes, so every tree appears exactly once. The same range is asked for many times, so cache the result per `(lo, hi)`. Cached subtrees are then shared by several result trees; that is fine because no tree is modified after it is built (make copies if the caller will change them).

## Steps

1. If `n == 0`, return an empty list.
2. `build(lo, hi)`:
   - If `lo > hi`, return `[null]`.
   - For every root `r` in `lo..hi`, for every `L` in `build(lo, r-1)` and every `R` in `build(r+1, hi)`, add a new node `r` with children `L`, `R`.
   - Cache and return the list.
3. Return `build(1, n)`.

## Complexity

- **Time:** O(C(n)) new nodes at the top level plus the cached sublists, where C(n) is the n-th Catalan number (about 4^n / n^1.5); this is proportional to the output size.
- **Space:** the same order as the output; nodes are shared, so far less than `n · C(n)`.
