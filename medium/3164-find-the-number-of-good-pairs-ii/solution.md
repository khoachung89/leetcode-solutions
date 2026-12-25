# 3164. Find the Number of Good Pairs II

**Difficulty:** Medium · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/find-the-number-of-good-pairs-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same as 3162: count pairs `(i, j)` where `nums1[i]` is divisible by `nums2[j] * k`, but now each array holds up to 10^5 values up to 10^6, so the pair loop is too slow.

## Idea

`a` is divisible by `b * k` exactly when `a` is divisible by `k` and `a / k` is a multiple of `b`. So first keep only the `a` divisible by `k` and count their quotients in an array `reduced` (size up to `max(a) / k`). Then, for each **distinct** `b` in `nums2` (with multiplicity `t`), walk its multiples `b, 2b, 3b, ...` up to the largest quotient and add `reduced[m] * t`. Over all distinct `b` this is the harmonic sum `M/1 + M/2 + ... ≈ M ln M`, which is fast even for M = 10^6.

## Steps

1. Build `reduced[q]` = how many `a` in `nums1` have `a % k == 0` and `a / k == q`; let `top` be the largest such `q` (return 0 if none).
2. Count each value of `nums2`.
3. For each distinct `b` with count `t`: `hits = reduced[b] + reduced[2b] + ...` (up to `top`), add `hits * t`.
4. Return the total (64-bit: it can reach 10^10).

## Complexity

- **Time:** O(n + m + M log M), where M = max(nums1) / k.
- **Space:** O(M + m).
