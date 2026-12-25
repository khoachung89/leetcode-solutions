# 3428. Maximum and Minimum Sums of at Most Size K Subsequences

**Difficulty:** Medium · **Tags:** Array, Math, Dynamic Programming, Sorting, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/maximum-and-minimum-sums-of-at-most-size-k-subsequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Over every non-empty subsequence with at most `k` elements, add its largest element plus its smallest element. Return the total modulo `10^9 + 7`.

## Idea

Only values matter, not positions, so sort the array. Break ties by sorted index: in any chosen set, the element with the highest sorted index is "the maximum" and the one with the lowest is "the minimum". Then count, for each element, how many sets it is the maximum of and how many it is the minimum of.

- `a[i]` is the maximum when the other chosen elements (between 0 and `k - 1` of them) all come from the `i` elements before it: `sum_{j=0}^{k-1} C(i, j)` sets.
- `a[i]` is the minimum when they come from the `n - 1 - i` elements after it: `sum_{j=0}^{k-1} C(n - 1 - i, j)` sets.

A one-element set counts its element twice (as maximum and as minimum), which is what the problem wants. With `k <= 70`, the sums take O(nk) binomials from a factorial table.

## Steps

1. Precompute factorials and inverse factorials up to `n`.
2. For every count `c` in `0..n-1`, `ways[c] = sum_{j=0}^{min(c, k-1)} C(c, j)`.
3. Sort; add `a[i] * (ways[i] + ways[n - 1 - i])` for each `i`.
4. Return the total modulo `10^9 + 7`.

## Complexity

- **Time:** O(n log n + nk).
- **Space:** O(n).

JavaScript and TypeScript multiply residues through a split product, since `a * b` can exceed 2^53.
