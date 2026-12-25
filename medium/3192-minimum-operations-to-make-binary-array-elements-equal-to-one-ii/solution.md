# 3192. Minimum Operations to Make Binary Array Elements Equal to One II

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-binary-array-elements-equal-to-one-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A binary array may be changed by choosing an index and flipping that element and everything after it. Find the fewest operations that make every element 1.

## Idea

Scan left to right. The leftmost element is touched only by an operation at index 0, so we must flip there exactly when it is 0. In general, once the prefix is all ones, the current element can only be fixed by an operation starting at it, so the choice is forced. We never need to flip the array physically: after `ops` operations every later element is inverted `ops` times, so its current value is `x XOR (ops mod 2)`. Equivalently, the answer is the number of places where the value changes, plus one if the array starts with 0.

## Steps

1. `ops = 0`.
2. For each `x`: if `x XOR (ops & 1)` is 0, increment `ops`.
3. Return `ops`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
