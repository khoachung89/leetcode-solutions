# 3113. Find the Number of Subarrays Where Boundary Elements Are Maximum

**Difficulty:** Hard · **Tags:** Array, Binary Search, Stack, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/find-the-number-of-subarrays-where-boundary-elements-are-maximum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the subarrays whose first and last elements are both equal to the subarray's maximum. Single-element subarrays always count.

## Idea

Fix the right end `j` with value `x`. A valid left end `i` must hold the same value `x`, and nothing between them may exceed `x`. So we need, for each `j`, the number of earlier equal values not "hidden" behind a larger element. A monotonic stack keeps exactly that: values strictly decreasing from bottom to top, each with a count of its visible copies. When `x` arrives, pop every smaller value (they are hidden from now on by `x`), then either bump the count of an equal top or push `x` with count 1. That count is the number of valid left ends for `j`.

## Steps

1. Keep a stack of `(value, count)` pairs, values strictly decreasing.
2. For each `x`: pop while the top value is smaller than `x`.
3. If the top value equals `x`, increment its count; otherwise push `(x, 1)`.
4. Add the top's count to the answer.
5. Return the total (it can reach about n²/2, so use a 64-bit integer).

## Complexity

- **Time:** O(n), every element is pushed and popped at most once.
- **Space:** O(n) for the stack.
