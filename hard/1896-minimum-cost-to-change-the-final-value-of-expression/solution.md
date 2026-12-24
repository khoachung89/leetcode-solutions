# 1896. Minimum Cost to Change the Final Value of Expression

**Difficulty:** Hard · **Tags:** Math, String, Dynamic Programming, Stack · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-change-the-final-value-of-expression/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A boolean expression of `0`, `1`, `&`, `|` and parentheses is evaluated strictly left to right (parentheses first, no precedence between `&` and `|`). One operation flips a digit or swaps an operator between `&` and `|`. Return the fewest operations that change the expression's final value.

## Idea

Evaluate the expression as usual, but carry for every sub-expression a pair: its value and the minimum cost to flip that value. A single digit is `(d, 1)`. When two pairs `(v1, c1)` and `(v2, c2)` are joined:

- `&` with both sides 1: result 1; making one side 0 suffices, cost `min(c1, c2)`.
- `&` with both sides 0: result 0; one side must become 1 and `&` become `|`, cost `min(c1, c2) + 1`.
- `&` with mixed sides: result 0; swapping the operator to `|` gives 1, cost 1.
- `|` is symmetric: both 0 costs `min(c1, c2)`, both 1 costs `min(c1, c2) + 1`, mixed costs 1.

Since there is no precedence, a stack is only needed for parentheses: save the current pair and pending operator when `(` opens, and fold the inner pair into the saved one when `)` closes.

## Steps

1. Keep `cur` (the pair of the expression read so far at this level, or none), `op` (the pending operator) and a stack `saved`.
2. Digit: make `(d, 1)`; if `cur` is none it becomes `cur`, otherwise `cur = combine(cur, op, digit)`.
3. Operator: store it in `op`.
4. `(`: push `(cur, op)` and start a fresh level.
5. `)`: the finished inner pair is an operand; pop the outer `(cur, op)` and combine as in step 2.
6. Return the cost of the final pair.

## Complexity

- **Time:** O(n), each character handled once.
- **Space:** O(n) for the stack in the worst case of deep nesting.
