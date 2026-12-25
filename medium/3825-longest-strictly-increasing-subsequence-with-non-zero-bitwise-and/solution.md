# 3825. Longest Strictly Increasing Subsequence With Non-Zero Bitwise AND

**Difficulty:** Medium · **Tags:** Array, Binary Search, Bit Manipulation, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/longest-strictly-increasing-subsequence-with-non-zero-bitwise-and/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the longest strictly increasing subsequence whose elements, AND-ed together, give a non-zero result. Return 0 if even a single element cannot qualify (all zeros).

## Idea

The AND of a set of numbers is non-zero exactly when at least one bit is set in **every** number of the set. So try each bit `b` (values are below `2^30`): keep only the elements that have bit `b`, and any increasing subsequence of those automatically has a non-zero AND. The answer is the best LIS over the 30 filtered sequences.

Each LIS uses the classic `tails` array with binary search: `tails[L]` is the smallest possible last value of an increasing subsequence of length `L + 1`. For a strictly increasing sequence, a new value `x` replaces the first tail that is `>= x` (lower bound), or extends the array.

## Steps

1. For each bit `b` from 0 to 29:
   1. Start with an empty `tails`.
   2. For each `x` with bit `b` set, find the first index with `tails[i] >= x` and put `x` there (append if none).
   3. Update the answer with `len(tails)`.
2. Return the best length (0 if no element has any bit set).

## Complexity

- **Time:** O(30 · n log n).
- **Space:** O(n) for `tails`.
