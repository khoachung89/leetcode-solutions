# 1898. Maximum Number of Removable Characters

**Difficulty:** Medium · **Tags:** Array, Two Pointers, String, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-removable-characters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

String `p` is a subsequence of `s`. We delete characters of `s` at the positions listed in `removable`, always taking a prefix of that list. Return the largest `k` such that, after deleting the first `k` listed positions, `p` is still a subsequence.

## Idea

Removing more characters can only break the subsequence, never repair it, so "p survives after k removals" is true for small `k` and false from some point on. That monotone yes/no property is exactly what binary search on the answer needs. Each test is a two-pointer subsequence check in O(n). To know quickly whether a position is deleted for a given `k`, store for each index the step at which it gets removed: it is gone for `k` exactly when that step is below `k`.

## Steps

1. Build `removedAt[i]`: the position of `i` in `removable`, or `len(removable)` if it never appears.
2. `check(k)`: walk `s` with a pointer `j` into `p`; skip indices with `removedAt[i] < k`, advance `j` on a match; succeed if `j` reaches `len(p)`.
3. Binary search the largest `k` in `[0, len(removable)]` with `check(k)` true (round the midpoint up so the search ends).

## Complexity

- **Time:** O(n log r), where n = `len(s)` and r = `len(removable)`.
- **Space:** O(n) for `removedAt`.
