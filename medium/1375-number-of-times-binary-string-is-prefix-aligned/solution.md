# 1375. Number of Times Binary String Is Prefix-Aligned

**Difficulty:** Medium · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/number-of-times-binary-string-is-prefix-aligned/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Bits of an all-zero string of length `n` are switched on one at a time, in the order given by a permutation of `1..n`. Count the steps after which the ones form exactly a prefix of the string.

## Idea

After step `i` (0-based) exactly `i + 1` distinct positions are on. They fill the prefix `1..i+1` precisely when none of them lies beyond `i + 1`, that is, when the largest position switched on so far equals `i + 1`. So we only need a running maximum.

## Steps

1. Keep `highest = 0` and `count = 0`.
2. For each step `i`, set `highest = max(highest, flips[i])`.
3. If `highest == i + 1`, increase `count`.
4. Return `count`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
