# 2708. Maximum Strength of a Group

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Backtracking, Greedy, Bit Manipulation, Sorting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/maximum-strength-of-a-group/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Pick a non-empty subset of the numbers so that their product is as large as possible, and return that product.

## Idea
Every non-zero number has absolute value at least 1, so multiplying more of them never shrinks the absolute value. The only problem is the sign: an odd count of negatives makes the product negative. Fix that by dropping the one negative closest to zero, which loses the least. Zeros are useless unless nothing else is left, in which case the answer is 0. A single-element array must return that element, even if it is negative.

## Steps
1. If there is one number, return it.
2. Collect the positives and the negatives (sorted). If the negatives are odd in number, drop the largest one (closest to zero).
3. If nothing remains, return 0 (there must be a zero to pick).
4. Otherwise return the product of what remains (it fits in 64 bits: at most 9^13).

## Complexity
- **Time:** O(n log n) for sorting the negatives (n ≤ 13 here).
- **Space:** O(n).
