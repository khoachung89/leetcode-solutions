# 2485. Find the Pivot Integer

**Difficulty:** Easy · **Tags:** Math, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/find-the-pivot-integer/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Find the integer `x` in `1..n` for which the sum `1 + ... + x` equals the sum `x + ... + n`, or return `-1` if there is none.

## Idea
Write both sums with the triangle formula: `x(x + 1)/2 = n(n + 1)/2 - (x - 1)x/2`. Moving terms around gives `x^2 = n(n + 1)/2`. So the pivot exists exactly when the total `1 + ... + n` is a perfect square, and then it is that square root. (A prefix-sum scan also works in O(n), but the algebra makes it O(1).)

## Steps
1. Compute `total = n(n + 1)/2`.
2. Take `x = round(sqrt(total))`.
3. Return `x` if `x * x == total`, else `-1`.

## Complexity
- **Time:** O(1).
- **Space:** O(1).
