# 1566. Detect Pattern of Length M Repeated K or More Times

**Difficulty:** Easy · **Tags:** Array, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/detect-pattern-of-length-m-repeated-k-or-more-times/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether some block of `m` consecutive values appears at least `k` times back to back (without gaps or overlaps) somewhere in the array.

## Idea

A block of length `m` repeated `k` times is a stretch of length `m * k` that is periodic with period `m`, which is the same as saying `arr[i] == arr[i + m]` for every `i` in its first `m * (k - 1)` positions. So scan `i` and count how many consecutive positions satisfy `arr[i] == arr[i + m]`; as soon as the run reaches `m * (k - 1)`, such a stretch exists. A mismatch resets the run. This avoids comparing whole blocks for every start.

## Steps

1. Let `need = m * (k - 1)` and `run = 0`.
2. For each `i` with `i + m` inside the array: if `arr[i] == arr[i + m]`, increase `run` and return `true` once `run >= need`; otherwise reset `run` to 0.
3. Return `false` after the scan.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
