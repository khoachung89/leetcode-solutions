# 2011. Final Value of Variable After Performing Operations

**Difficulty:** Easy · **Tags:** Array, String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/final-value-of-variable-after-performing-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A variable starts at 0. Each operation is one of the four strings for pre/post increment or decrement of `X`. Return the value after applying all of them in order.

## Idea

Pre and post forms make no difference here, because nothing reads the value in between. All four strings have length 3 and their middle character is always the sign (`+` or `-`), so a single character decides whether to add or subtract one.

## Steps

1. Start with `x = 0`.
2. For each operation, add 1 if `op[1] == '+'`, otherwise subtract 1.
3. Return `x`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
