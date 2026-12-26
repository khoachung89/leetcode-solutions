# 633. Sum of Square Numbers

**Difficulty:** Medium · **Tags:** Math, Two Pointers, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/sum-of-square-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a non-negative integer `c` can be written as `a² + b²` for some non-negative integers `a` and `b`.

## Idea

Both numbers lie in `[0, √c]`. The sums `a² + b²` behave like a sorted two-sum: raising `a` makes the sum bigger, lowering `b` makes it smaller. Start with `a = 0` and `b = ⌊√c⌋` and move the pointers toward each other, exactly like two-sum on a sorted array.

## Steps

1. Set `a = 0`, `b = ⌊√c⌋` (computed with an exact integer square root).
2. While `a <= b`, compute `s = a² + b²`.
3. If `s == c`, return true; if `s < c`, increase `a`; otherwise decrease `b`.
4. When the pointers cross, return false.

Use 64-bit arithmetic where `b² + a²` could exceed a 32-bit int (C#).

## Complexity

- **Time:** O(√c), each step moves one pointer.
- **Space:** O(1).
