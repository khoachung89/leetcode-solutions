# 1106. Parsing A Boolean Expression

**Difficulty:** Hard · **Tags:** String, Stack, Recursion · [Problem on LeetCode](https://leetcode.com/problems/parsing-a-boolean-expression/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Evaluate a string that is a boolean expression made of the constants `t` and `f`, negation `!(x)`, and n-ary AND `&(...)` and OR `|(...)` with comma-separated operands, nested arbitrarily.

## Idea

Every operator is written before its parenthesised operands, and a group is complete exactly when its `)` arrives. So scan once with a stack: push operators, `(` and the values `t` / `f`, skip commas. On `)`, pop values until `(`, noting whether any `t` and any `f` appeared, pop the `(` and the operator, and push the group's single result. Nested groups are reduced first, so when a group closes all its operands are already plain values.

The flags make each operator trivial: AND is true when no `f` was seen, OR is true when some `t` was seen, NOT is true when its only operand was `f`.

## Steps

1. Scan the characters; skip `,`; push anything other than `)`.
2. On `)`: pop to `(` recording `hasTrue` / `hasFalse`, pop `(` and the operator, compute the value and push `t` or `f`.
3. At the end the stack holds one value; return whether it is `t`.

## Complexity

- **Time:** O(n), each character is pushed and popped at most once.
- **Space:** O(n) for the stack.
