# 697. Degree of an Array

**Difficulty:** Easy · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/degree-of-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The degree of an array is the highest number of times any value appears. Return the length of the shortest contiguous subarray that has the same degree as the whole array.

## Idea

A subarray with the full degree must contain every copy of some most-frequent value `x`, and the shortest such subarray runs from the first copy of `x` to the last. So we need, per value, its count and its first index. In one pass, after seeing `x` at index `i`, the span `i - first[x] + 1` covers all copies seen so far. Keep the value with the highest count, breaking ties by the shorter span.

## Steps

1. Maps `first` (value to first index) and `count`.
2. For each `x` at index `i`: set `first[x]` if new, increase `count[x]`, compute `span`.
3. If `count[x]` beats the degree, or ties it with a shorter span, update `degree` and `best`.
4. Return `best`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the maps.
