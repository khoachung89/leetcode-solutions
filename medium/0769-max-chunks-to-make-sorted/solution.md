# 769. Max Chunks To Make Sorted

**Difficulty:** Medium · **Tags:** Array, Stack, Greedy, Sorting, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/max-chunks-to-make-sorted/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array is a permutation of `0..n-1`. Split it into the largest number of consecutive chunks such that sorting each chunk separately leaves the whole array sorted.

## Idea

A chunk can end after index `i` exactly when the prefix `arr[0..i]` contains the values `0..i`, because those are the values that belong in those positions. A prefix of `i + 1` distinct values from `0..n-1` is `{0..i}` exactly when its maximum is `i`. So count the indices where the running maximum equals the index.

## Steps

1. Keep a running maximum `best`.
2. At each index `i`, update `best`; if `best == i`, count one chunk.
3. Return the count.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
