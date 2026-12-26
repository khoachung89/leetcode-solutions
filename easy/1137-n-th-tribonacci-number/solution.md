# 1137. N-th Tribonacci Number

**Difficulty:** Easy · **Tags:** Math, Dynamic Programming, Memoization · [Problem on LeetCode](https://leetcode.com/problems/n-th-tribonacci-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The Tribonacci sequence starts 0, 1, 1 and every later term is the sum of the three terms before it. Return term number `n`.

## Idea

Each term depends only on the previous three, so there is no need to keep the whole sequence (or to recurse, which would repeat work exponentially). Three rolling variables are enough.

## Steps

1. Handle `n = 0` directly (answer 0); terms 1 and 2 are both 1.
2. Keep `a, b, c` as the last three terms, starting at `0, 1, 1`.
3. Repeat `n - 2` times: shift to `b, c, a + b + c`.
4. Return `c` (for `n = 1` or `2` the loop does not run and `c = 1`).

## Complexity

- **Time:** O(n).
- **Space:** O(1).
