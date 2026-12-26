# 3162. Find the Number of Good Pairs I

**Difficulty:** Easy · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/find-the-number-of-good-pairs-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count index pairs `(i, j)` where `nums1[i]` is divisible by `nums2[j] * k`.

## Idea

Both arrays are tiny (at most 50 elements), so checking every pair directly is the simplest correct solution: at most 2,500 modulo operations. For large inputs see 3164, which counts multiples instead.

## Steps

1. For every `a` in `nums1` and `b` in `nums2`, count the pair when `a % (b * k) == 0`.
2. Return the count.

## Complexity

- **Time:** O(n * m).
- **Space:** O(1).
