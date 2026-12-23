# 224. Basic Calculator

**Difficulty:** Hard · **Tags:** Math, String, Stack, Recursion · [Problem on LeetCode](https://leetcode.com/problems/basic-calculator/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Evaluate a valid arithmetic expression string that contains non-negative integers, `+`, `-`, parentheses and spaces (a `-` may also be unary), without using a built-in eval.

## Idea

With only `+` and `-`, an expression is a signed sum: each number is added with the sign in front of it. Parentheses just introduce a nested sum whose total is multiplied by the sign in front of the `(`.

So keep a running `result` and the current `sign` for the level we are in. When a `(` opens, save the outer `result` and the `sign` before the parenthesis on a stack and start a fresh level. When the `)` closes, finish the inner sum, multiply it by the saved sign and add it to the saved outer result. A unary minus needs no special case: it is a `-` after an implicit `0`.

## Steps

1. `result = 0`, `sign = 1`, `num = 0`, empty stack.
2. Scan the characters:
   - digit: `num = num * 10 + digit`;
   - `+` or `-`: add `sign * num` to `result`, reset `num`, set `sign` to `+1` or `-1`;
   - `(`: push `result` then `sign`, reset `result = 0`, `sign = 1`;
   - `)`: add `sign * num` to `result`, reset `num`, then `result = result * pop() + pop()`;
   - space: skip.
3. Return `result + sign * num`.

## Complexity

- **Time:** O(n), each character is handled once.
- **Space:** O(n) in the worst case for deeply nested parentheses.
