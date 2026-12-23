# 282. Expression Add Operators

**Difficulty:** Hard · **Tags:** Math, String, Backtracking · [Problem on LeetCode](https://leetcode.com/problems/expression-add-operators/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a string of digits and a target number, list every way to put `+`, `-` or `*` between the digits (or nothing, which glues digits into a longer number) so that the resulting expression evaluates to the target. Numbers with a leading zero, such as `05`, are not allowed.

## Idea

Backtracking over "where does the next operand end, and which operator goes before it". The only hard part is `*`, because it binds tighter than `+` and `-`: we cannot evaluate left to right naively.

The trick is to remember the **last term** that was added to the running value. When we append `* cur`, that last term was already added, so we undo it and add `last * cur` instead:

```
value' = value - last + last * cur
last'  = last * cur
```

For `+ cur` the new last term is `cur`, for `- cur` it is `-cur`. This keeps evaluation O(1) per step without ever parsing the expression.

## Steps

1. Recurse with `(i, expr, value, last)`: the next digit index, the expression text built so far, its value, and its last signed term.
2. If `i` reached the end, record `expr` when `value == target`.
3. Otherwise try every operand `num[i..j]`. Stop extending once the operand would be multi-digit and starts with `0`.
4. At `i == 0` the operand starts the expression with no operator. Otherwise branch three ways for `+`, `-` and `*` using the formulas above.

## Complexity

- **Time:** O(4^n · n): each of the n - 1 gaps gets one of four choices (nothing, `+`, `-`, `*`), and building each string costs O(n).
- **Space:** O(n) recursion depth, not counting the output.

Operands can have up to 10 digits, so values exceed 32-bit range; the C# version uses `long`, and JavaScript numbers stay exact because every value stays far below 2^53.
