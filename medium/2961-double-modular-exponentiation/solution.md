# 2961. Double Modular Exponentiation

**Difficulty:** Medium · **Tags:** Array, Math, Simulation · [Problem on LeetCode](https://leetcode.com/problems/double-modular-exponentiation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each row holds four numbers `a, b, c, m`. A row is good when the last decimal digit of `a^b`, raised to the power `c` and reduced modulo `m`, equals the target. Return the indices of the good rows.

## Idea

The powers are far too large to compute directly, but we only ever need them modulo something. Modular exponentiation (square-and-multiply) computes `x^e mod k` in O(log e) steps while every intermediate value stays small. Apply it twice: first modulo 10 to get the last digit, then modulo `m`.

## Steps

1. For each row `[a, b, c, m]` with index `i`:
2. `inner = a^b mod 10` with fast exponentiation.
3. If `inner^c mod m == target`, record `i`.
4. Return the recorded indices in order.

Note `1 % m` as the starting value: when `m = 1` every result is 0.

## Complexity

- **Time:** O(n log V), where V is the largest exponent.
- **Space:** O(1) besides the output.
