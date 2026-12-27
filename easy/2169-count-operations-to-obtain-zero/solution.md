# 2169. Count Operations to Obtain Zero

**Difficulty:** Easy · **Tags:** Math, Simulation · [Problem on LeetCode](https://leetcode.com/problems/count-operations-to-obtain-zero/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two non-negative numbers are repeatedly reduced by subtracting the smaller from the larger (either one when equal). Count the steps until one of them becomes zero.

## Idea

Simulating one subtraction at a time is fine for small inputs but wastes time when one number is much bigger, for example `(100000, 1)`. As long as the larger value `a` stays at least `b`, we keep subtracting `b`, so `a // b` subtractions happen in a row and leave `a % b`. This is exactly the Euclidean algorithm, counting quotients instead of only keeping remainders.

## Steps

1. While both numbers are non-zero, make `num1` the larger one.
2. Add `num1 // num2` to the count and replace `num1` with `num1 % num2`.
3. Return the count.

## Complexity

- **Time:** O(log(min(num1, num2))), like the Euclidean algorithm.
- **Space:** O(1).
