# 1889. Minimum Space Wasted From Packaging

**Difficulty:** Hard · **Tags:** Array, Binary Search, Sorting, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-space-wasted-from-packaging/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every package must go into its own box, and all boxes must come from a single supplier, each of whom offers a set of box sizes (unlimited copies). A package fits a box at least as large. Pick the supplier that minimises the total empty space (box sizes minus package sizes), returned modulo 1e9+7, or -1 if no supplier can box everything.

## Idea

The wasted space is `(sum of chosen box sizes) - (sum of packages)`, and the second term is the same for every supplier, so we only minimise the total box size. For one supplier, each package should go in the smallest box that fits it. With packages and box sizes sorted, a box size `b` takes exactly the packages in a contiguous range: those larger than the previous box size and at most `b`. That range is found by binary search, so the cost of a supplier depends on its number of box sizes, not on the number of packages.

## Steps

1. Sort `packages` and compute their total.
2. For each supplier, sort its sizes. Skip it if its largest box is smaller than the largest package.
3. Walk its sizes in increasing order with a pointer `start` (first unboxed package). For size `b`, binary-search `end`, the first package larger than `b`; add `(end - start) * b` to the supplier's box total and set `start = end`.
4. Keep the smallest box total over all suppliers (exact, in 64 bits).
5. Return `-1` if no supplier qualified, else `(best - total packages) mod 1e9+7`.

## Complexity

- **Time:** O(n log n + B log B + B log n), where B is the total number of box sizes over all suppliers.
- **Space:** O(1) beyond sorting.
