# 942. DI String Match

**Difficulty:** Easy · **Tags:** Array, Two Pointers, String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/di-string-match/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string of `'I'` (increase) and `'D'` (decrease) letters of length `n` describes how neighbouring entries of a permutation of `0..n` compare. Build any permutation that follows it.

## Idea

Keep the range `[lo, hi]` of numbers not used yet. At an `'I'`, place `lo`: whatever comes next is drawn from the remaining numbers, which are all larger, so the step up is guaranteed. At a `'D'`, place `hi` for the same reason in the other direction. Each step shrinks the range by one, and at the end exactly one number is left (`lo == hi`), which goes last.

## Steps

1. `lo = 0`, `hi = n`.
2. For each letter: `'I'` appends `lo` and increments it; `'D'` appends `hi` and decrements it.
3. Append the remaining `lo` and return.

## Complexity

- **Time:** O(n).
- **Space:** O(1) besides the output.
