# 3153. Sum of Digit Differences of All Pairs

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Counting · [Problem on LeetCode](https://leetcode.com/problems/sum-of-digit-differences-of-all-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

All numbers have the same number of digits. For every unordered pair, count the positions where their digits differ, and return the total over all pairs.

## Idea

Positions are independent, so handle one digit position at a time. At a position, if `count[d]` numbers have digit `d`, each of them differs from the `n - count[d]` others. Summing `count[d] * (n - count[d])` over the ten digits counts every differing pair twice, so halve it. This replaces the O(n^2) pair loop with O(n) work per position.

## Steps

1. Copy the numbers; while they still have digits (all have the same length, so checking one suffices):
   - Count the last digit of every number into `count[0..9]` and strip that digit.
   - Add `sum(count[d] * (n - count[d])) / 2` to the total.
2. Return the total (it can exceed 32 bits, so use a 64-bit type in C#).

## Complexity

- **Time:** O(n * D) where D is the number of digits (at most 9).
- **Space:** O(n) for the working copy (O(1) if the input may be modified).
