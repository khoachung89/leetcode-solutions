# 1790. Check if One String Swap Can Make Strings Equal

**Difficulty:** Easy · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/check-if-one-string-swap-can-make-strings-equal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two strings of the same length are given. Decide whether swapping at most one pair of characters inside one of them makes them identical.

## Idea

A single swap changes exactly two positions. So the strings must already agree everywhere except at zero or exactly two positions, and at those two positions the characters must be crossed: `s1[i] == s2[j]` and `s1[j] == s2[i]`.

## Steps

1. Record every index where the strings differ (stop early once there are more than two).
2. No differences: return true (no swap needed).
3. A count other than two: return false.
4. With differences at `i` and `j`, return whether the characters are crossed.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1), at most three indexes are kept.
