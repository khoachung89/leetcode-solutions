# 4062. Transform Array Using Pair Operations

**Difficulty:** Medium · **Tags:** Array, Brainteaser · [Problem on LeetCode](https://leetcode.com/problems/transform-array-using-pair-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
An operation picks two different positions, overwrites one of them with any integer and gives the other whatever keeps their sum the same. Decide whether some number of operations can turn `source` into `target`.

## Idea
The operation never changes `source[i] + source[j]`, so the total of the array is invariant: equal totals are necessary. They are also sufficient. Use the last position as a "bank": for every other position `j`, apply the operation with `i = n - 1` and `delta = target[j]`, which sets `source[j]` exactly and pushes the difference into the bank. After all the others are fixed, the bank holds `total - (sum of the other targets)`, which is `target[n - 1]` when the totals agree. Arrays always have at least two cells, so the bank always exists.

## Steps
1. Sum both arrays (in 64-bit: the totals reach 10^14).
2. Return whether the sums are equal.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
