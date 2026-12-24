# 3272. Find the Count of Good Integers

**Difficulty:** Hard · **Tags:** Hash Table, Math, Combinatorics, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/find-the-count-of-good-integers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Call a number `k`-palindromic when it is a palindrome divisible by `k`. Count the `n`-digit integers (no leading zero) whose digits can be reordered into some `k`-palindromic number, which itself must not start with zero.

## Idea

Whether a number is good depends only on its **multiset of digits**. So turn the search around: instead of testing every `n`-digit number, list every `n`-digit palindrome. A palindrome is fixed by its first `ceil(n/2)` digits, so there are at most 90 000 of them for `n <= 10`. Keep those divisible by `k` and record their sorted digit strings in a set, so each multiset is counted once even when several palindromes share it.

For each multiset with counts `c0..c9`, the number of `n`-digit arrangements that do not start with zero is `(n - c0) * (n - 1)! / (c0! * c1! * ... * c9!)`: choose a non-zero leading digit, then arrange the rest. Add these up.

## Steps

1. For every first half `left` with `ceil(n/2)` digits (no leading zero), mirror it into a palindrome (drop the middle digit's copy when `n` is odd).
2. If the palindrome is divisible by `k`, add its sorted digits to a set.
3. For each multiset in the set, add `(n - c0) * (n - 1)! / prod(ci!)`.
4. Return the sum (64-bit).

## Complexity

- **Time:** O(10^(n/2) · n log n) to build and sort the palindromes, plus O(10) per multiset.
- **Space:** O(10^(n/2)) for the set of multisets.
