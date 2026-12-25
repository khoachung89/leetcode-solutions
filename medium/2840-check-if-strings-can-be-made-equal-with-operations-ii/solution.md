# 2840. Check if Strings Can be Made Equal With Operations II

**Difficulty:** Medium · **Tags:** Hash Table, String, Sorting · [Problem on LeetCode](https://leetcode.com/problems/check-if-strings-can-be-made-equal-with-operations-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two strings of equal length are given. In either string we may swap two characters whose indexes differ by an even number, as often as we like. Decide whether the two strings can be made identical.

## Idea

An even distance keeps the parity of an index, so characters on even indexes stay on even indexes and odd ones stay odd. Inside one parity class, swaps of any even distance include every transposition, so every arrangement of that class is reachable. The strings can match exactly when, for each parity, both strings hold the same multiset of letters.

## Steps

1. Keep two arrays of 26 counters, one for even indexes and one for odd indexes.
2. For every index `i`, add 1 for `s1[i]` and subtract 1 for `s2[i]` in the counter of parity `i % 2`.
3. Return true when every counter is zero.

## Complexity

- **Time:** O(n).
- **Space:** O(1), two arrays of 26 counters.
