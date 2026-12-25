# 509. Fibonacci Number

**Difficulty:** Easy · **Tags:** Math, Dynamic Programming, Recursion, Memoization · [Problem on LeetCode](https://leetcode.com/problems/fibonacci-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Compute the `n`-th Fibonacci number, where F(0) = 0, F(1) = 1 and every later term is the sum of the two before it.

## Idea

The direct recursion `F(n) = F(n-1) + F(n-2)` recomputes the same values over and over, so it takes exponential time. Each value only depends on the two previous ones, so build the sequence from the bottom up and keep just those two numbers: `(a, b) = (F(i), F(i+1))` becomes `(b, a + b)` at every step. After `n` steps `a` is F(n).

For `n <= 30` the result fits easily in a 32-bit integer. (Matrix powers or fast doubling would give O(log n), which matters only for much larger `n`.)

## Steps

1. Start with `a = 0`, `b = 1`.
2. Repeat `n` times: `(a, b) = (b, a + b)`.
3. Return `a`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
