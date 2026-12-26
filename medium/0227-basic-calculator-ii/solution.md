# 227. Basic Calculator II

**Difficulty:** Medium · **Tags:** Math, String, Stack · [Problem on LeetCode](https://leetcode.com/problems/basic-calculator-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Evaluate a valid expression string made of non-negative integers, `+`, `-`, `*`, `/` and spaces (no parentheses). Division keeps only the integer part, truncating toward zero.

## Idea

Precedence means the expression is a sum of **terms**, where each term is a chain of `*` and `/`. The classic solution pushes signed numbers on a stack and lets `*` / `/` combine with the top of the stack. Only the top is ever touched, so the stack can shrink to two variables: `total` (the sum of finished terms) and `last` (the term still being built).

We act on a number when we reach the operator **after** it (or the end of the string), using the operator stored **before** it:

- `+` / `-`: the previous term is finished, so add `last` to `total` and start a new term `±num`;
- `*` / `/`: extend the current term: `last = last * num` or `last / num` truncated toward zero.

A term can be negative (e.g. `-3` in `14-3/2`), so the division must truncate toward zero, not floor: Python needs `abs` plus a sign fix, JavaScript `Math.trunc`, while C# integer division already truncates.

## Steps

1. `total = 0`, `last = 0`, `num = 0`, `op = '+'`.
2. For each character: if it is a digit, extend `num`.
3. If it is an operator, or it is the last character, apply `op` to `num` as above, then set `op` to this character and `num = 0`.
4. Return `total + last`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
