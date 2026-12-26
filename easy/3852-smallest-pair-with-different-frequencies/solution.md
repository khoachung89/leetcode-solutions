# 3852. Smallest Pair With Different Frequencies

**Difficulty:** Easy · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/smallest-pair-with-different-frequencies/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Among pairs of distinct values `x < y` that occur a different number of times, return the pair with the smallest `x`, breaking ties by the smallest `y`; return `[-1, -1]` if no such pair exists.

## Idea
Count occurrences, sort the distinct values, and try `x` from small to large and `y` from small to large; the first pair with different counts is the answer. (In fact `x` is always the smallest value whenever any pair exists, but the plain double loop is just as simple and tiny here.)

## Steps
1. Count each value.
2. Sort the distinct values.
3. Return the first pair `(x, y)`, `x < y`, with different counts; otherwise `[-1, -1]`.

## Complexity
- **Time:** O(n + d^2) with `d <= 100` distinct values.
- **Space:** O(d).
