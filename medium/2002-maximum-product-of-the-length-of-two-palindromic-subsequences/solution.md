# 2002. Maximum Product of the Length of Two Palindromic Subsequences

**Difficulty:** Medium · **Tags:** String, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/maximum-product-of-the-length-of-two-palindromic-subsequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick two palindromic subsequences of a short string (at most 12 characters) that use no index in common, and maximise the product of their lengths.

## Idea

With at most 12 characters there are only 4096 subsets of positions, so every subsequence can be named by a bitmask. First mark which masks spell a palindrome. Then the question for a palindromic mask `m` becomes: what is the longest palindrome that fits inside the remaining positions `full ^ m`? A "best over all submasks" table answers that for every mask at once: `best[mask]` is the maximum of `palLen[mask]` and `best[mask without one bit]` over all bits, which by induction covers every submask.

## Steps

1. For every mask, collect its positions and check with two pointers whether the characters read the same both ways; store the length in `palLen[mask]` (0 if not a palindrome).
2. Copy `palLen` into `best` and, in increasing mask order, set `best[mask] = max(best[mask], best[mask ^ bit])` for each set bit.
3. For each palindromic mask `m`, try `palLen[m] * best[full ^ m]` and keep the maximum.

## Complexity

- **Time:** O(2^n · n), about 50 000 basic steps for n = 12.
- **Space:** O(2^n) for the two tables.
