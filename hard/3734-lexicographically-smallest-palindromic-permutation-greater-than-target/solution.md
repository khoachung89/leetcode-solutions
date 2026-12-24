# 3734. Lexicographically Smallest Palindromic Permutation Greater Than Target

**Difficulty:** Hard · **Tags:** Two Pointers, String, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/lexicographically-smallest-palindromic-permutation-greater-than-target/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rearrange the letters of `s` into a palindrome that is strictly greater than `target` and as small as possible; return it, or an empty string if no such palindrome exists.

## Idea

A palindrome is fixed by its first half (plus the forced middle letter when the length is odd), so we choose the first half. A candidate greater than `target` either copies the whole first half of `target` (then everything is fixed and we simply compare), or it first differs at a position `i` in the first half with a larger letter. For a fixed `i`, the best choice puts `target[0..i)`, then the smallest available letter above `target[i]`, then the leftover half letters in ascending order. A larger `i` shares a longer prefix with `target`, so it gives a smaller string: try the full copy first, then `i` from right to left.

## Steps

1. Count letters; more than one odd count (or one with even length) means no palindrome exists.
2. Halve the counts; find how long a prefix of `target` the half can reproduce.
3. If the whole first half can be copied, mirror it and return it if it beats `target`.
4. Otherwise, for `i` from the last copyable position down to 0, look for a letter greater than `target[i]` still available; the first success, completed with the leftover letters in ascending order and mirrored, is the answer.
5. If nothing works, return `""`.

## Complexity

- **Time:** O(n^2 + 26 n) with n <= 300 (each attempt rebuilds the counts).
- **Space:** O(n).
