# 300. Longest Increasing Subsequence

**Difficulty:** Medium · **Tags:** Array, Binary Search, Dynamic Programming, Longest Increasing Subsequence · [Problem on LeetCode](https://leetcode.com/problems/longest-increasing-subsequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the length of the longest subsequence (not necessarily contiguous, order kept) whose values are strictly increasing.

## Idea

The classic DP is `dp[i] = 1 + max(dp[j])` over `j < i` with `nums[j] < nums[i]`, which is O(n²).

A faster view: for every length `k`, we only care about the **smallest possible last value** of an increasing subsequence of that length, because a smaller tail is easier to extend later. Call that array `tails`. It is always sorted strictly increasing (a length-`k+1` subsequence contains a length-`k` one with a smaller tail).

When a new value `x` arrives:

- if `x` is larger than every tail, it extends the longest subsequence: append it;
- otherwise find the first tail `>= x` and replace it with `x`: we now have a subsequence of that length ending in a smaller value.

Because `tails` is sorted, that position is found by binary search. The final length of `tails` is the answer. (`tails` itself is not necessarily a real subsequence, only its length is meaningful.)

Using "first tail `>= x`" (lower bound) rather than `> x` is what makes the subsequence *strictly* increasing: equal values replace instead of extending.

## Steps

1. Start with an empty `tails`.
2. For each `x`, binary-search the first index `k` with `tails[k] >= x`.
3. If `k == len(tails)` append `x`, otherwise set `tails[k] = x`.
4. Return `len(tails)`.

## Complexity

- **Time:** O(n log n), one binary search per element.
- **Space:** O(n) for `tails`.
