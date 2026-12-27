# 2413. Smallest Even Multiple

**Difficulty:** Easy · **Tags:** Math, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/smallest-even-multiple/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the smallest positive integer that is a multiple of both 2 and a given positive `n`.

## Idea

That number is `lcm(2, n)`. If `n` is even it is already a multiple of 2, so the answer is `n`; if `n` is odd, 2 and `n` share no factor and the answer is `2n`.

## Steps

1. If `n` is even, return `n`.
2. Otherwise return `2 * n`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
