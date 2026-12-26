# 1906. Minimum Absolute Difference Queries

**Difficulty:** Medium · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-absolute-difference-queries/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each query `[l, r]` on an array whose values lie in `1..100`, report the smallest gap `|a - b|` between two **different** values that both occur in `nums[l..r]`, or `-1` if the range holds only one distinct value.

## Idea

Sorting each range is too slow for many large queries. The tiny value range is the key: a range is fully described (for this question) by **which of the 100 values occur in it**. With a prefix count table `pre[i][v]` (occurrences of `v` in the first `i` elements), value `v` occurs in `[l, r]` iff `pre[r+1][v] - pre[l][v] > 0`. Walking `v = 1..100` visits the present values in sorted order, and the minimum gap is between two consecutive present values.

## Steps

1. Build `pre` of size `(n + 1) x 101`; row `i + 1` copies row `i` and adds one to `nums[i]`.
2. For each query, walk `v` from 1 to 100, keep the previous present value `last`, and update `best = min(best, v - last)` at each present `v`.
3. Answer `best`, or `-1` if no pair was found.

## Complexity

- **Time:** O((n + q) * 100).
- **Space:** O(n * 100) for the prefix table.
