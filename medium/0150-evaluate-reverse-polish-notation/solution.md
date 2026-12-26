# 150. Evaluate Reverse Polish Notation

**Difficulty:** Medium · **Tags:** Array, Math, Stack · [Problem on LeetCode](https://leetcode.com/problems/evaluate-reverse-polish-notation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Compute the value of an arithmetic expression written in postfix (Reverse Polish) notation, where every operator follows its two operands. Operators are `+ - * /`, and division truncates toward zero.

## Idea

In postfix notation an operator always applies to the two most recent values that are still unused. "Most recent unused" is exactly what a stack gives: push numbers, and on an operator pop two values, combine them and push the result back. No parentheses or precedence rules are needed.

Watch the operand order: the first value popped is the **right** operand (matters for `-` and `/`). And watch the rounding: Python's `//` rounds down, so `-7 // 2` is `-4`, not the `-3` we need; JavaScript needs `Math.trunc`.

## Steps

1. For each token:
   - If it is an operator, pop `b`, then `a`, push `a op b` (division truncated toward zero).
   - Otherwise push the number.
2. The single value left on the stack is the answer.

## Complexity

- **Time:** O(n), one push or pop pair per token.
- **Space:** O(n) for the stack.
