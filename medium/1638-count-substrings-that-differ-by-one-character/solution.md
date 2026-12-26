# 1638. Count Substrings That Differ by One Character

**Difficulty:** Medium · **Tags:** Hash Table, String, Dynamic Programming, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/count-substrings-that-differ-by-one-character/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the pairs (a substring of `s`, a substring of `t`) of equal length that differ in exactly one position. Pairs taken at different positions count separately.

## Idea

Every such pair has exactly one mismatching position, so enumerate that position: a pair of indices `(i, j)` with `s[i] != t[j]`. Around it the pair must match character for character. If the common run ending just before `(i, j)` has length `L` and the common run starting just after has length `R`, the pair can extend `0..L` characters to the left and `0..R` to the right independently, giving `(L + 1) · (R + 1)` pairs.

Both run lengths come from simple diagonal DP tables: `left[i][j] = left[i-1][j-1] + 1` when `s[i-1] == t[j-1]`, and symmetrically for `right`.

## Steps

1. Fill `left[i][j]`: length of the common run ending at `s[i-1]`, `t[j-1]` (0 when they differ).
2. Fill `right[i][j]`: length of the common run starting at `s[i]`, `t[j]`.
3. For each `(i, j)` with `s[i] != t[j]`, add `(left[i][j] + 1) · (right[i+1][j+1] + 1)`.

## Complexity

- **Time:** O(n·m).
- **Space:** O(n·m) for the two tables (O(1) is possible by walking each diagonal).
