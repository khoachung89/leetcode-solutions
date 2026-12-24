# 1622. Fancy Sequence

**Difficulty:** Hard · **Tags:** Math, Design, Segment Tree, Number Theory, Fermat's Little Theorem · [Problem on LeetCode](https://leetcode.com/problems/fancy-sequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a class `Fancy` that keeps a list of integers and supports four operations: append a value, add a constant to every value, multiply every value by a constant (between 1 and 100), and read the value at an index modulo 10^9 + 7 (or -1 if the index does not exist yet).

## Idea

Updating every element on each `addAll` or `multAll` costs O(n) per call. Instead notice that any sequence of "add" and "multiply" operations is an affine map `v -> a·v + b`, and composing two affine maps gives another affine map. So keep one global pair `(a, b)` that describes everything applied so far: `addAll(c)` turns it into `(a, b + c)` and `multAll(m)` into `(a·m, b·m)`.

The catch is that a value appended later must not receive the operations that happened before it. We fix this by storing, for a new value `val`, the number `x` that the current map sends to `val`: `x = (val - b) · a⁻¹`. Later the real value is always `a·x + b` with the then-current `(a, b)`. The modulus is prime and every multiplier is between 1 and 100, so `a` is never 0 modulo 10^9 + 7 and its inverse exists (Fermat: `a⁻¹ = a^(MOD-2)`). We keep `a⁻¹` alongside `a`, multiplying it by the precomputed inverse of `m` on each `multAll`, so every operation is O(1).

## Steps

1. Precompute the inverses of 1..100 modulo 10^9 + 7.
2. State: list `stored`, `a = 1`, `b = 0`, `invA = 1`.
3. `append(val)`: push `(val - b) · invA mod MOD`.
4. `addAll(inc)`: `b = b + inc`.
5. `multAll(m)`: `a = a·m`, `b = b·m`, `invA = invA · inv[m]`.
6. `getIndex(idx)`: -1 if out of range, else `(a · stored[idx] + b) mod MOD`.

In JavaScript and TypeScript a product of two numbers below 10^9 + 7 can exceed 2^53, so the multiplication splits one factor into 16-bit halves to stay exact.

## Complexity

- **Time:** O(1) per operation (plus a one-time O(100 · log MOD) for the inverse table).
- **Space:** O(n) for the stored values.
