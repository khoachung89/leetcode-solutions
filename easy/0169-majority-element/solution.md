# 169. Majority Element

**Difficulty:** Easy · **Tags:** Array, Hash Table, Divide and Conquer, Sorting, Counting, Boyer–Moore Majority Vote Algorithm · [Problem on LeetCode](https://leetcode.com/problems/majority-element/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array is guaranteed to contain one value that fills more than half of its slots. Return that value.

## Idea

Imagine cancelling out pairs of *different* values. Each cancellation removes at most one copy of the majority value and at least one other value, so the majority, having more copies than everything else combined, can never be fully cancelled. The Boyer-Moore vote does this cancelling in one pass with a candidate and a counter.

## Steps

1. Start with `count = 0`.
2. For each `x`:
   - If `count == 0`, make `x` the new candidate.
   - Add 1 to `count` if `x` equals the candidate, otherwise subtract 1.
3. Return the candidate. Because a majority is guaranteed, no second verification pass is needed.

A hash map of counts or sorting (the middle element) also works, at O(n) space or O(n log n) time.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
