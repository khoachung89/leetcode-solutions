# 4036. Lexicographically Largest String After Pair Transformations

**Difficulty:** Medium · **Tags:** Array, String, Greedy, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/lexicographically-largest-string-after-pair-transformations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Start from `x` copies of `'a'`. Two equal neighbouring letters may merge into the next letter (`'z'` cannot grow). For each `x`, return the lexicographically largest string you can reach.

## Idea
Every final letter comes from a contiguous block of `a`s, and letter number `b` (`'a'` = 0) always stands for exactly `2^b` of them. To be lexicographically largest, the first letter must be as big as possible, then the next, and so on. So greedily take the largest letter that still fits: `'z'` (worth `2^25`) as many times as possible, then the binary digits of the rest from high to low. That is just the binary representation of `x`, with the part above `2^25` turned into repeated `'z'`.

## Steps
1. `q = x // 2^25`; start the answer with `q` letters `'z'`.
2. For `b` from 24 down to 0, append letter `b` if bit `b` of `x mod 2^25` is set.

## Complexity
- **Time:** O(len(nums) · 25 + output length).
- **Space:** O(output length).
