# 3337. Total Characters in String After Transformations II

**Difficulty:** Hard · **Tags:** Hash Table, Math, String, Dynamic Programming, Counting · [Problem on LeetCode](https://leetcode.com/problems/total-characters-in-string-after-transformations-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each letter `c` is replaced in one round by the `nums[c]` letters that follow it in the alphabet (wrapping from `'z'` back to `'a'`). Report the string length after `t` rounds, where `t` can be up to 10^9, modulo 10^9 + 7.

## Idea

As in part I only the 26 letter counts matter, and one round is a fixed linear map on them: a 26 x 26 matrix `M` with `M[c][d] = 1` when `c` produces `d`. `t` rounds are `M^t`, which binary exponentiation computes with about 2·log t matrix products instead of `t` steps.

## Steps

1. Build `M` from `nums`.
2. Count the letters of `s` into a row vector `v`.
3. While `t > 0`: if the lowest bit is set, `v = v · M`; square `M`; halve `t`.
4. Return the sum of `v` modulo 10^9 + 7.

## Complexity

- **Time:** O(26³ · log t + n).
- **Space:** O(26²).
