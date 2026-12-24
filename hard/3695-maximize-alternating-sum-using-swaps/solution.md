# 3695. Maximize Alternating Sum Using Swaps

**Difficulty:** Hard · **Tags:** Array, Greedy, Union-Find, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximize-alternating-sum-using-swaps/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The alternating sum adds the values at even indexes and subtracts those at odd indexes. Given index pairs that may be swapped any number of times, return the largest alternating sum that can be reached.

## Idea

Allowed swaps link indexes into connected components, and repeated swaps along a component can realise any permutation of the values inside it (as in "smallest string with swaps"). Components never exchange values, so each one is solved on its own: it has `e` even slots that count `+` and the rest count `-`, so the best arrangement puts its `e` largest values in the even slots. The answer is the sum over components of (top `e` values) minus (the others).

## Steps

1. Union every swap pair with a disjoint-set union.
2. For each root collect the component's values and count its even indexes `e`.
3. Sort each component's values in descending order; add the first `e` and subtract the rest.
4. Return the 64-bit total.

## Complexity

- **Time:** O(n log n + m α(n)) for sorting and the unions (`m` swaps).
- **Space:** O(n).
