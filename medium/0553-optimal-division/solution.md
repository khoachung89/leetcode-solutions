# 553. Optimal Division

**Difficulty:** Medium · **Tags:** Array, Math, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/optimal-division/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Numbers are written left to right with `/` between them. Add parentheses so the value of the expression is as large as possible, and return it as a string without redundant parentheses.

## Idea

However the parentheses are placed, the first number always ends up in the numerator and the second always in the denominator. The best the others can do is join the numerator. The expression `a/(b/c/d/...)` equals `a * c * d * ... / b`, which puts every number except `b` on top. All numbers are positive integers, so multiplying by them never makes the value smaller, and no arrangement can beat this one. A dynamic program over intervals would also work, but it is not needed.

## Steps

1. With one number, return it. With two, return `a/b` (parentheses would be redundant).
2. Otherwise return `nums[0]`, then `/(`, then `nums[1..]` joined by `/`, then `)`.

## Complexity

- **Time:** O(n) to build the string.
- **Space:** O(n) for the result.
