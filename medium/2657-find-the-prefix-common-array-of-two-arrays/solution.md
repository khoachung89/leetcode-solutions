# 2657. Find the Prefix Common Array of Two Arrays

**Difficulty:** Medium · **Tags:** Array, Hash Table, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/find-the-prefix-common-array-of-two-arrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two permutations of `1..n` are given. For each prefix length, report how many values appear in both prefixes.

## Idea

A value is common as soon as it has shown up in both arrays, and it stays common afterwards. Count, for each value, how many of the two prefixes contain it; the moment a counter reaches 2 the common total grows by one. Each step adds at most two new values, so the update is O(1).

## Steps

1. Keep an array `seen` of size `n + 1` and a counter `common`.
2. At index `i`, increment `seen[A[i]]`; if it became 2, increment `common`. Do the same for `B[i]`.
3. Append `common` to the answer.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the counters.
