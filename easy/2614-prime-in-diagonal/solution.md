# 2614. Prime In Diagonal

**Difficulty:** Easy · **Tags:** Array, Math, Matrix, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/prime-in-diagonal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a square matrix, return the largest prime that lies on either of its two diagonals, or 0 if there is none.

## Idea

There are only `2n` diagonal cells and each value is at most a few million, so testing each one by trial division up to its square root is cheap. Skip a value that cannot beat the current best, which avoids most primality tests.

## Steps

1. For each row `i`, look at `nums[i][i]` and `nums[i][n - 1 - i]`.
2. If a value is larger than `best` and is prime (no divisor `d` with `d * d <= x`, and `x >= 2`), it becomes `best`.
3. Return `best`.

## Complexity

- **Time:** O(n * sqrt(V)), where `V` is the largest value.
- **Space:** O(1).
