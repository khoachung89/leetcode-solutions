# 523. Continuous Subarray Sum

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Prefix Sum, Pigeonhole Principle · [Problem on LeetCode](https://leetcode.com/problems/continuous-subarray-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a non-negative integer array has a contiguous piece of at least two elements whose sum is a multiple of `k` (zero counts as a multiple).

## Idea

The sum of `nums[j..i-1]` is `P[i] - P[j]` with prefix sums `P`. It is a multiple of `k` exactly when `P[i] % k == P[j] % k`. So we want two prefixes with the same remainder that are at least two positions apart.

To make the distance as large as possible, store only the **earliest** prefix length for each remainder, and start with remainder 0 at length 0 (the empty prefix), so a qualifying piece that starts at index 0 is found too.

## Steps

1. `first = {0: 0}`, `rem = 0`.
2. For `i = 1..n`: `rem = (rem + nums[i-1]) % k`.
3. If `rem` was seen at length `j` and `i - j >= 2`, return true.
4. If `rem` is new, record `first[rem] = i` (never overwrite an earlier one).
5. Return false.

## Complexity

- **Time:** O(n).
- **Space:** O(min(n, k)) for the remainders.
