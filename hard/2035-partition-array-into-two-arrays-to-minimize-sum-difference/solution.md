# 2035. Partition Array Into Two Arrays to Minimize Sum Difference

**Difficulty:** Hard · **Tags:** Array, Two Pointers, Binary Search, Dynamic Programming, Bit Manipulation, Meet in the Middle, Sorting, Ordered Set, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/partition-array-into-two-arrays-to-minimize-sum-difference/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array of `2n` integers (possibly negative) must be split into two arrays of exactly `n` elements each. Return the smallest possible absolute difference between the two sums.

## Idea

If one side sums to `S`, the difference is `|total - 2S|`, so we want an `n`-element subset whose sum is as close to `total / 2` as possible. Trying all `C(2n, n)` subsets is far too many for `n = 15`, and values up to `10^7` (with negatives) rule out a sum-indexed DP. **Meet in the middle** splits the array into a left half and a right half of `n` elements each:

- Enumerate all `2^n` subsets of each half and group their sums by **size** `k`.
- An `n`-element subset takes `k` from the left and exactly `n - k` from the right.
- For each left sum `a` of size `k`, the best partner `b` among the sorted right sums of size `n - k` is the one closest to `total / 2 - a`; a binary search finds it, and we check the neighbours on both sides.

## Steps

1. Split `nums` into halves `L` and `R` of `n` elements.
2. For each half, list subset sums by subset size (`2^n` masks).
3. Sort every right-hand list.
4. For each `k` and each left sum `a` of size `k`, binary-search the right list of size `n - k` for the position of `(total - 2a) / 2` and evaluate `|total - 2(a + b)|` for the candidates just below and at that position.
5. Return the smallest value found (stop early at 0).

## Complexity

- **Time:** O(2^n · n) to build the lists plus O(2^n · log 2^n) = O(2^n · n) for sorting and searching.
- **Space:** O(2^n) for the subset sums.
