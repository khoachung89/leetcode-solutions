# 167. Two Sum II - Input Array Is Sorted

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a non-decreasing array, find the two positions (counted from 1) whose values add up to a target, using only constant extra memory. Exactly one answer exists.

## Idea

Sorting lets us replace the hash map of problem 1 with two pointers. Start with the smallest and the largest value. If their sum is too small, the smallest value cannot be part of the answer with any partner (its biggest possible partner is already too small), so move the left pointer right. If the sum is too big, the largest value is useless for the same reason, so move the right pointer left. Each step rules out one element for good, and the answer pair is never skipped.

## Steps

1. `lo = 0`, `hi = n - 1`.
2. While `lo < hi`, let `s = numbers[lo] + numbers[hi]`:
   - `s == target`: return `[lo + 1, hi + 1]`.
   - `s < target`: `lo += 1`.
   - `s > target`: `hi -= 1`.

## Complexity

- **Time:** O(n), each step moves one pointer.
- **Space:** O(1).
