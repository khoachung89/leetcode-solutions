# 3304. Find the K-th Character in String Game I

**Difficulty:** Easy · **Tags:** Math, Bit Manipulation, Recursion, Simulation · [Problem on LeetCode](https://leetcode.com/problems/find-the-k-th-character-in-string-game-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A word starts as `"a"`; each round appends a copy of the whole word with every letter moved one step forward in the alphabet (`z` wraps to `a`). Return the `k`-th letter once the word is long enough.

## Idea

After `r` rounds the word has length `2^r`, and position `p` (0-based) is in the appended half of round `t` exactly when bit `t` of `p` is set. Each time a position lands in an appended half, its letter moved one step. So the letter at position `k - 1` is `'a'` shifted by the number of one bits of `k - 1`, modulo 26.

## Steps

1. Count the set bits of `k - 1`.
2. Return `'a'` shifted by that count modulo 26.

## Complexity

- **Time:** O(log k).
- **Space:** O(1).
