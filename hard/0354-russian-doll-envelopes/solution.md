# 354. Russian Doll Envelopes

**Difficulty:** Hard · **Tags:** Array, Binary Search, Dynamic Programming, Sorting, Longest Increasing Subsequence · [Problem on LeetCode](https://leetcode.com/problems/russian-doll-envelopes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each envelope has a width and a height. One envelope fits inside another only if it is strictly smaller in both. Find the largest number of envelopes that can be nested one inside the next.

## Idea

A nesting chain, listed from smallest to largest, is strictly increasing in width and in height. If the envelopes are sorted by width, a chain becomes an increasing subsequence of heights, so the problem reduces to the Longest Increasing Subsequence (problem 300).

The catch is equal widths: two envelopes with the same width cannot nest, but if they were sorted by height ascending, LIS would happily take both. Sorting equal widths by height **descending** prevents that, because inside one width group the heights now go down, so a strictly increasing subsequence can take at most one of them.

The O(n²) LIS DP is too slow for 10^5 envelopes, so use the patience method: `tails[k]` is the smallest possible last height of an increasing run of length `k + 1`. For each height, binary search the first `tails` entry `>= h` and overwrite it (or append when there is none). The length of `tails` is the answer.

## Steps

1. Sort by width ascending, and by height descending for equal widths.
2. Start with an empty `tails`.
3. For each height `h`: find the first index `i` with `tails[i] >= h`; set `tails[i] = h` (append if `i` is the end).
4. Return the length of `tails`.

## Complexity

- **Time:** O(n log n) for the sort and the n binary searches.
- **Space:** O(n) for `tails` (plus whatever the sort uses).
