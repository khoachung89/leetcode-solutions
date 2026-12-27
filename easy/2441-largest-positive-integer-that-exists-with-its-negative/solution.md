# 2441. Largest Positive Integer That Exists With Its Negative

**Difficulty:** Easy · **Tags:** Array, Hash Table, Two Pointers, Sorting · [Problem on LeetCode](https://leetcode.com/problems/largest-positive-integer-that-exists-with-its-negative/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array holds non-zero integers. Return the largest positive `k` such that both `k` and `-k` appear in it, or `-1` if no such pair exists.

## Idea

Put every value in a hash set. Then each positive candidate `x` needs only one O(1) question: is `-x` in the set? Keep the largest `x` that passes. Starting `best` at `-1` gives the "not found" answer for free, and the condition `x > best` already skips negative values.

## Steps

1. Build a set of all values.
2. Set `best = -1`.
3. For each `x`, if `x > best` and `-x` is in the set, set `best = x`.
4. Return `best`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the set.
