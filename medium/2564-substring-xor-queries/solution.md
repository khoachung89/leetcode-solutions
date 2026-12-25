# 2564. Substring XOR Queries

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/substring-xor-queries/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a binary string and queries `[first, second]`, find for each query the shortest substring whose binary value `v` satisfies `v XOR first == second` (the leftmost one on ties), and return its end points, or `[-1, -1]` if none exists.

## Idea

XOR undoes itself: `v XOR first == second` is the same as `v == first XOR second`. So every query is just "where is the shortest substring whose value equals a known number `t`?".

Query values are below `2^30`, so a matching substring without leading zeros has at most 30 characters. A substring with a leading zero is never the shortest for its value (dropping the zero gives the same value), except the single character `"0"` for value 0. Hence we can precompute, for every start `i` and every length up to 30, the value of `s[i..j]` and remember for each value the shortest, then leftmost, occurrence. That is at most `30n` entries.

## Steps

1. For each start `i`: if `s[i]` is `'0'`, record value 0 at `[i, i]` if 0 has no entry yet, and move on.
2. Otherwise extend `j` from `i` up to `i + 29`, building the value bit by bit, and store `[i, j]` when the value is new or the stored substring is longer. Scanning starts left to right keeps the leftmost one on equal lengths.
3. Answer each query by looking up `first XOR second`.

## Complexity

- **Time:** O(30 · n + q).
- **Space:** O(30 · n) for the table in the worst case.
