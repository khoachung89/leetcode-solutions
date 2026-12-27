# 2475. Number of Unequal Triplets in Array

**Difficulty:** Easy · **Tags:** Array, Hash Table, Sorting · [Problem on LeetCode](https://leetcode.com/problems/number-of-unequal-triplets-in-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count index triplets `i < j < k` whose three values are pairwise different.

## Idea

The condition only cares about values, not positions: any three elements with three different values can be put in index order in exactly one way. So group equal values and count by groups.

Order the groups in any fixed way. A valid triplet takes its three elements from three different groups, and we charge it to its middle group in that order. For a group of size `c` with `before` elements in earlier groups and `after = n - before - c` in later ones, it is the middle group of `before * c * after` triplets. Summing over groups counts every triplet once, in O(n).

## Steps

1. Count how many times each value occurs.
2. Go through the counts, keeping `before` (elements in groups already seen).
3. For each count `c`, add `before * c * (n - before - c)`, then add `c` to `before`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the counts.
