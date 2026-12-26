# 1722. Minimize Hamming Distance After Swap Operations

**Difficulty:** Medium · **Tags:** Array, Depth-First Search, Union-Find · [Problem on LeetCode](https://leetcode.com/problems/minimize-hamming-distance-after-swap-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two equal-length arrays `source` and `target` are given, plus a list of index pairs whose elements in `source` may be swapped any number of times in any order. Return the smallest possible number of positions where `source` and `target` still differ.

## Idea

Think of indices as graph nodes and allowed swaps as edges. Within a connected component, repeated swaps along edges can produce **any** permutation of the values sitting there (adjacent transpositions generate all permutations). So each component is a bag of values that can be arranged freely over its positions.

For one component, the best we can do is match as many target values as possible from the bag; each target value that the bag cannot supply stays a mismatch. Components do not interact, so the answer is the sum over components. Union-Find groups the indices in near-linear time.

## Steps

1. Union the two indices of every allowed swap.
2. For each component root, count the `source` values at its indices.
3. For each index `i`, look in its component's bag for `target[i]`: if available, use one; otherwise count a mismatch.
4. Return the mismatch count.

## Complexity

- **Time:** O((n + m) · α(n)) for `n` positions and `m` swaps.
- **Space:** O(n) for the parents and the value counts.
