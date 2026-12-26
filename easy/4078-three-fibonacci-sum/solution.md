# 4078. Three Fibonacci Sum

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/three-fibonacci-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Decide whether `n` equals the sum of three back-to-back terms of the Fibonacci sequence that starts 0, 1, 1, 2, ...

## Idea
Fibonacci numbers grow exponentially, so below 10^9 there are only about 45 windows of three consecutive terms. Slide a window `(a, b, c)` along the sequence and compare its sum with `n`. (The sum is `2·c`, so equivalently `n` must be twice a Fibonacci number ≥ 1.)

## Steps
1. Start with `a = 0, b = 1, c = 1`.
2. While `a + b + c ≤ n`: return true on equality, otherwise shift the window to `(b, c, b + c)`.
3. Return false.

## Complexity
- **Time:** O(log n).
- **Space:** O(1).
