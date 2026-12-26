# 1641. Count Sorted Vowel Strings

**Difficulty:** Medium · **Tags:** Math, Dynamic Programming, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/count-sorted-vowel-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the strings of length `n` made only of the five vowels whose letters are in non-decreasing alphabetical order.

## Idea

A sorted string is fully determined by how many times each vowel appears: once the counts are known, the order is forced. So we are counting ways to write `n` as an ordered sum of five non-negative counts, which is the stars-and-bars number C(n + 4, 4).

The same result falls out of a DP: `dp[v]` = number of sorted strings ending with a vowel no later than `v`; each new letter turns `dp` into its prefix sums. After `n` rounds starting from all ones the last entry is C(n + 4, 4).

## Steps

1. Return `(n + 1)(n + 2)(n + 3)(n + 4) / 24`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).

For `n <= 50` the product is about 7.6 million, so it fits comfortably in a 32-bit integer.
