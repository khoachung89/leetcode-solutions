# 592. Fraction Addition and Subtraction

**Difficulty:** Medium · **Tags:** Math, String, Simulation, Euclidean Algorithm, Greatest Common Divisor · [Problem on LeetCode](https://leetcode.com/problems/fraction-addition-and-subtraction/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string holds a chain of fractions joined by `+` and `-` (the first one may carry a sign). Evaluate it and return the result as an irreducible fraction `"p/q"`, with `q` positive; an integer result is written over 1, so zero is `"0/1"`.

## Idea

Work exactly, never with floating point. Keep a running sum `num/den` and fold in each fraction `±a/b` with the schoolbook rule `num/den + a/b = (num·b + a·den) / (den·b)`. Dividing both parts by their gcd after every step keeps the numbers tiny and makes the final answer already irreducible. Since the gcd is computed on `|num|` and `den > 0`, the sign stays on the numerator, and `gcd(0, den) = den` turns a zero sum into exactly `0/1`.

## Steps

1. Start with `num = 0`, `den = 1`.
2. Read an optional sign, the digits of `a`, skip `/`, then the digits of `b` (they may have two digits, e.g. 10).
3. Update `num = num·b + sign·a·den`, `den = den·b`, then divide both by `gcd(|num|, den)`.
4. Return `num + "/" + den`.

## Complexity

- **Time:** O(n) for the scan; each gcd is on small numbers.
- **Space:** O(1) besides the output.
