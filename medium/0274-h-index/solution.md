# 274. H-Index

**Difficulty:** Medium · **Tags:** Array, Sorting, Counting Sort · [Problem on LeetCode](https://leetcode.com/problems/h-index/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given how many times each of a researcher's papers was cited, find the largest `h` such that at least `h` papers have `h` or more citations each.

## Idea

The answer can never exceed `n`, the number of papers. So citation counts above `n` all behave the same, and we can cap them at `n`. That leaves only `n + 1` possible values, which we can count in an array (counting sort) instead of sorting.

Then scan `h` from `n` down to `0`, keeping a running total of papers with at least `h` citations. The first `h` where that total reaches `h` is the largest valid one.

Sorting and checking `citations[i] >= n - i` also works, in O(n log n).

## Steps

1. Build `count` of size `n + 1`; for each citation `c`, add one to `count[min(c, n)]`.
2. `papers = 0`. For `h = n` down to `0`: add `count[h]` to `papers`; if `papers >= h`, return `h`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the counts.
