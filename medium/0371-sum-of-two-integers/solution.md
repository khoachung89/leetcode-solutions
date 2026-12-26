# 371. Sum of Two Integers

**Difficulty:** Medium · **Tags:** Math, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/sum-of-two-integers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Add two 32-bit signed integers without using the `+` or `-` operators.

## Idea

Binary addition of one bit column has two outputs: the sum bit and the carry bit. For all columns at once:

- `a ^ b` is the sum ignoring carries (1 where exactly one input has a 1);
- `(a & b) << 1` is the carry, moved to the column it goes into.

Adding those two numbers gives the same total, so repeat with `a = a ^ b` and `b = carry` until no carry is left. Each round pushes the carry one column further left, so it ends within 32 rounds in two's complement.

Language detail: C#, Java, JS and TS use fixed 32-bit integers, so negative numbers just work. Python integers are unbounded, so we mask every step with `0xFFFFFFFF` and at the end turn a pattern with the top bit set back into a negative number.

## Steps

1. (Python only) mask `a` and `b` to 32 bits.
2. While `b != 0`: `carry = (a & b) << 1`, `a = a ^ b`, `b = carry` (masked in Python).
3. Return `a` (in Python, convert values above `0x7FFFFFFF` to their negative form with `~(a ^ mask)`).

## Complexity

- **Time:** O(1), at most 32 iterations.
- **Space:** O(1).
