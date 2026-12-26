# 4000. Largest Integer With Given Digit Sum

**Difficulty:** Easy · **Tags:** Math, Greedy · [Problem on LeetCode](https://leetcode.com/problems/largest-integer-with-given-digit-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Return the largest integer with at most `n` digits whose digits add up to `s`, or -1 if none exists.

## Idea
`n` digits can hold a sum of at most `9n`, so a larger `s` is impossible. Otherwise a number with more digits is larger, so use all `n` positions (the first one is non-zero whenever `s > 0`), and to make it as large as possible put the biggest digits first: as many 9s as fit, then the remainder, then zeros. For `s = 0` the result is 0.

## Steps
1. If `s > 9n`, return -1.
2. For each of the `n` positions, place `min(9, s)` and subtract it from `s`.
3. Return the number built.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
