# 2032. Two Out of Three

**Difficulty:** Easy · **Tags:** Array, Hash Table, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/two-out-of-three/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given three integer arrays, list (without repeats, in any order) every value that appears in at least two of them.

## Idea

What matters for a value is not how many times it occurs but *which arrays* it occurs in. Give each array one bit and OR that bit into the value's mask. Duplicates inside one array set the same bit again, so they cannot be counted twice. A value qualifies when its mask has two or more bits set, which is the same as `m & (m - 1) != 0`.

## Steps

1. For array number `b` (0, 1, 2) and each value `v` in it, set `mask[v] |= 1 << b`.
2. Return every `v` whose mask has at least two bits set.

## Complexity

- **Time:** O(n1 + n2 + n3).
- **Space:** O(number of distinct values).
