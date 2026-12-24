# 829. Consecutive Numbers Sum

**Difficulty:** Hard · **Tags:** Math, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/consecutive-numbers-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the ways to write a positive integer `n` as a sum of one or more consecutive positive integers.

## Idea

A run of `k` consecutive integers starting at `a` sums to `k*a + k*(k-1)/2`. For a fixed length `k` the start is forced: `a = (n - k*(k-1)/2) / k`, and the run exists exactly when that is a positive integer. Since `a >= 1` needs `k*(k-1)/2 < n`, the length is at most about `sqrt(2n)`, so we can simply try every length.

## Steps

1. For `k = 1, 2, ...` while `k*(k-1)/2 < n`:
2. Let `rest = n - k*(k-1)/2` (this is `k*a`, and it is positive).
3. If `rest` is divisible by `k`, one more way exists.
4. Return the count.

Use 64-bit arithmetic for `k*(k-1)` in C#, since it can pass 2^31 near the loop's end.

## Complexity

- **Time:** O(sqrt(n)).
- **Space:** O(1).
