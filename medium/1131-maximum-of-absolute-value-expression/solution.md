# 1131. Maximum of Absolute Value Expression

**Difficulty:** Medium · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/maximum-of-absolute-value-expression/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Over all index pairs `i, j` of two equal-length arrays, find the largest value of `|arr1[i] - arr1[j]| + |arr2[i] - arr2[j]| + |i - j|`.

## Idea

An absolute value `|x|` equals `max(x, -x)`, so the whole sum is the maximum over all sign choices of a plain signed sum. We may assume `i >= j` (the expression is symmetric), which fixes the sign of the index term. For signs `p, q` in `{+1, -1}`, the signed sum is `f(i) - f(j)` with `f(k) = p * arr1[k] + q * arr2[k] + k`. For one sign pair the best `f(i) - f(j)` is simply `max f - min f` (swapping `i` and `j` only gives a value that is no larger than the true expression, so it never overshoots). The answer is the best of the four sign pairs.

## Steps

1. For each of the four sign pairs `(p, q)`:
   1. Compute `f(k) = p * arr1[k] + q * arr2[k] + k` for every index.
   2. Track its maximum and minimum.
2. Return the largest `max - min` seen.

## Complexity

- **Time:** O(n), four linear passes.
- **Space:** O(1).
