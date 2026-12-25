# 3043. Find the Length of the Longest Common Prefix

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Trie · [Problem on LeetCode](https://leetcode.com/problems/find-the-length-of-the-longest-common-prefix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every pair `(x, y)` with `x` from `arr1` and `y` from `arr2`, take the length of the longest common prefix of their decimal digits. Return the largest such length (0 if no pair shares even a first digit).

## Idea

A decimal prefix of a positive integer is obtained by repeatedly dividing by 10. Put every prefix of every number of `arr1` into a hash set (about 9 per number). Then for each `y` in `arr2`, strip digits from the right until the value is in the set; its digit count is the best match for `y`. When inserting, stop as soon as a prefix is already in the set: all of its shorter prefixes are already there.

## Steps

1. For each `x` in `arr1`, add `x, x/10, x/100, ...` (while positive and not yet present) to a set.
2. For each `y` in `arr2`, divide by 10 until `y` is 0 or in the set.
3. If `y > 0`, update the answer with its number of digits.

## Complexity

- **Time:** O((n + m) · D), where `D ≤ 9` is the number of digits.
- **Space:** O(n · D) for the set.
