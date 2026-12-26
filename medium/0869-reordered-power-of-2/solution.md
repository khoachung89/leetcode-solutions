# 869. Reordered Power of 2

**Difficulty:** Medium · **Tags:** Hash Table, Math, Sorting, Counting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/reordered-power-of-2/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether the digits of `n` can be rearranged (with no leading zero) into a power of two.

## Idea

Trying every permutation of up to 10 digits means up to 10! ≈ 3.6 million orders, each checked for being a power of two. Turn the question around: there are only 31 powers of two that fit (`2^0` to `2^30`; `2^30 ≈ 1.07 * 10^9` is the last one with at most 10 digits, the most `n <= 10^9` can have). For each of them ask "is it a rearrangement of `n`?".

Two numbers are rearrangements of each other exactly when they have the same multiset of digits, i.e. the same sorted digit string (or the same digit counts). The leading-zero rule takes care of itself: a power of two never starts with 0, so if one matches, that order is a valid rearrangement.

## Steps

1. Compute the signature of `n`: its digits sorted.
2. For `e` from 0 to 30, compare with the signature of `2^e`.
3. Return true on the first match, false otherwise.

## Complexity

- **Time:** O(31 * d log d) with `d <= 10` digits: effectively constant.
- **Space:** O(d).
