# 2951. Find the Peaks

**Difficulty:** Easy · **Tags:** Array, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/find-the-peaks/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the positions of all strict local maxima, i.e. elements larger than both neighbours. The first and last elements never count.

## Idea

A peak only depends on its two neighbours, so one pass over the interior positions is enough.

## Steps

1. For every `i` from 1 to `n - 2`, keep `i` if `mountain[i]` is strictly greater than both `mountain[i - 1]` and `mountain[i + 1]`.
2. Return the kept positions (any order is accepted).

## Complexity

- **Time:** O(n).
- **Space:** O(1) beyond the output.
