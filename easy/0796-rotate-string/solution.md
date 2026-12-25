# 796. Rotate String

**Difficulty:** Easy · **Tags:** String, String Matching · [Problem on LeetCode](https://leetcode.com/problems/rotate-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether `goal` can be obtained from `s` by repeatedly moving the first character of `s` to its end.

## Idea

A rotation splits `s` into `A + B` and produces `B + A`. Writing `s` twice gives `A + B + A + B`, which contains `B + A` in the middle. So every rotation of `s` is a substring of `s + s` of length `|s|`, and conversely every length-`|s|` window of `s + s` is a rotation. The answer is therefore: equal lengths, and `goal` occurs in `s + s`.

## Steps

1. If the lengths differ, return false.
2. Return whether `goal` is a substring of `s + s`.

## Complexity

- **Time:** O(n²) worst case with a naive substring search, O(n) with KMP; with n ≤ 100 either is instant.
- **Space:** O(n) for `s + s`.
