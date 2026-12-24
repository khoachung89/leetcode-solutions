# 2014. Longest Subsequence Repeated k Times

**Difficulty:** Hard · **Tags:** Hash Table, Two Pointers, String, Backtracking, Counting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/longest-subsequence-repeated-k-times/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the longest string `t` such that `t` written `k` times in a row is a subsequence of `s`; among equally long candidates return the lexicographically largest one, or the empty string if none exists.

## Idea

The constraints hide a small search space. Since `|t| * k <= |s| < 8k`, the answer has at most 7 characters, and a letter can only appear in it if it occurs at least `k` times in `s` (each copy of `t` needs its own occurrence). Also, if `t` works then every prefix of `t` works, so valid candidates form a tree rooted at the empty string: we can grow them one letter at a time and never extend an invalid one. A breadth-first search that appends letters in increasing order visits candidates by length and, within a length, in increasing lexicographic order, so the last valid candidate found is exactly the required answer. Each validity check is a single greedy pass over `s` that matches `t` cyclically and counts completed copies.

## Steps

1. Count letters and keep, in sorted order, those that occur at least `k` times.
2. Start a queue with `""`. Pop `cur`; for each kept letter `c`, test `cur + c`.
3. The test walks `s` once with a pointer into the candidate, wrapping around and counting full matches; it succeeds after `k` of them.
4. Each passing candidate becomes the current answer and is pushed for further growth.
5. Return the last answer recorded.

## Complexity

- **Time:** O(C · n), where C is the number of candidates explored; with at most 7 useful letter slots C stays small (bounded by the sum over lengths of the arrangements of the usable letters), and each check is O(n).
- **Space:** O(C) for the queue.
