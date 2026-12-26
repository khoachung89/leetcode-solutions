# 1464. Maximum Product of Two Elements in an Array

**Difficulty:** Easy · **Tags:** Array, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/maximum-product-of-two-elements-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick two different positions of an array of positive integers and maximise `(a - 1) * (b - 1)` over their values.

## Idea

Every value is at least 1, so both factors are non-negative and the product only grows when either value grows. The answer therefore uses the two largest values. Sorting finds them, but a single pass that remembers the largest and second largest is enough.

## Steps

1. Keep `first` (largest so far) and `second` (second largest so far), both starting at 0.
2. For each `x`: if `x > first`, shift `first` into `second` and set `first = x`; else if `x > second`, set `second = x`.
3. Return `(first - 1) * (second - 1)`.

Duplicates work because a value equal to `first` falls into the `second` branch.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
