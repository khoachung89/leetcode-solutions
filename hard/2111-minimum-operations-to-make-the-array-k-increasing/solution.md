# 2111. Minimum Operations to Make the Array K-Increasing

**Difficulty:** Hard · **Tags:** Array, Binary Search, Longest Increasing Subsequence · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-the-array-k-increasing/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array is k-increasing when every element is at most the element `k` positions after it. One operation replaces any element with any positive integer. Find the fewest operations that make the array k-increasing.

## Idea

The condition only ever links indices that differ by `k`, so the array falls apart into `k` independent chains: indices `r, r + k, r + 2k, ...` for each `r < k`. Each chain must become non-decreasing, and the chains do not interact. Within one chain, the elements we leave untouched must already form a non-decreasing subsequence, and any such subsequence can be kept (the changed values can be set to fit between their neighbours). So the cost of a chain is its length minus its longest non-decreasing subsequence, which patience sorting with binary search finds in O(m log m). Because equal values are allowed, search for the first tail strictly greater than `x` (upper bound), not the first tail `>= x`.

## Steps

1. For each `start` in `0..k-1`, walk the chain `start, start + k, ...`.
2. Maintain `tails`, where `tails[L]` is the smallest possible last value of a non-decreasing subsequence of length `L + 1`. For each value `x`, find the first tail greater than `x`; replace it with `x`, or append `x` if there is none.
3. Add `chainLength - len(tails)` to the answer.

## Complexity

- **Time:** O(n log(n / k)): every element is placed once with a binary search in a chain of about `n / k` elements.
- **Space:** O(n / k) for `tails`.
