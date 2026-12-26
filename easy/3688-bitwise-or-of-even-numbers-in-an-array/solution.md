# 3688. Bitwise OR of Even Numbers in an Array

**Difficulty:** Easy · **Tags:** Array, Bit Manipulation, Simulation · [Problem on LeetCode](https://leetcode.com/problems/bitwise-or-of-even-numbers-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Take the bitwise OR of every even value in the array; if there is no even value, the answer is 0.

## Idea

OR is associative and commutative and 0 is its neutral element, so a running result that starts at 0 and absorbs each even value gives the answer, and it is already 0 when nothing is even.

## Steps

1. `result = 0`.
2. For every `x` with `x % 2 == 0`, set `result |= x`.
3. Return `result`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
