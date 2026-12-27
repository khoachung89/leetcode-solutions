# 2315. Count Asterisks

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/count-asterisks/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The vertical bars of a string come in consecutive pairs (1st with 2nd, 3rd with 4th, ...). Count the `*` characters that do not lie between the two bars of a pair.

## Idea

Walking left to right, every bar toggles whether we are inside a pair: odd-numbered bars open, even-numbered bars close. So one boolean flag is enough; count a star only while the flag says we are outside.

## Steps

1. `inside = false`, `count = 0`.
2. For each character: a bar flips `inside`; a star adds 1 to `count` when `inside` is false.
3. Return `count`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
