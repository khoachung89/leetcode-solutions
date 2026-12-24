# 2197. Replace Non-Coprime Numbers in Array

**Difficulty:** Hard · **Tags:** Array, Math, Stack, Number Theory, Least Common Multiple, Greatest Common Divisor · [Problem on LeetCode](https://leetcode.com/problems/replace-non-coprime-numbers-in-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeatedly take two neighbouring numbers that share a common factor greater than 1 and replace the pair with their least common multiple, until every neighbouring pair is coprime. Return the final array (it does not depend on the order of the merges).

## Idea

Merging only ever affects the boundary between what has been settled and what comes next, which is exactly the shape of a stack. Keep the stack pairwise coprime between neighbours. When a new number `x` arrives, compare it with the top: if they share a factor, pop the top and replace `x` by `lcm(top, x)`. The bigger `x` may now share a factor with the new top, so repeat until the top is coprime with `x` or the stack is empty, then push `x`.

Each number is pushed once and popped at most once, so the total work is linear apart from the gcd calls. Compute the lcm as `top / g * x` (divide first) to keep intermediate values small; LeetCode guarantees the final values fit in 32 bits, and in C# a 64-bit intermediate keeps it safe.

## Steps

1. For each `x` in `nums`:
   1. While the stack is not empty and `g = gcd(top, x) > 1`: pop `top`, set `x = top / g * x`.
   2. Push `x`.
2. Return the stack from bottom to top.

## Complexity

- **Time:** O(n log V), each element pushed and popped once, each merge costing one gcd on values up to V.
- **Space:** O(n) for the stack.
