# 372. Super Pow

**Difficulty:** Medium · **Tags:** Math, Divide and Conquer, Euler's Totient Function, Euler's Theorem · [Problem on LeetCode](https://leetcode.com/problems/super-pow/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Compute `a` raised to a huge exponent, modulo 1337. The exponent is given as an array of decimal digits, so it can be far too large for any integer type.

## Idea

Read the exponent the way Horner's rule reads a number: if the digits so far form `e`, appending digit `d` makes the exponent `10·e + d`. Then

`a^(10·e + d) = (a^e)^10 · a^d`.

So we keep `r = a^e mod 1337` and, for every digit, replace it with `r^10 · a^d mod 1337`. Each update needs only tiny powers (at most 10), and every product stays below `1337²`, which fits in 32 bits. Reducing `a` modulo 1337 first keeps the base small as well.

(Another route uses Euler's theorem to shrink the exponent modulo φ(1337) = 1140, but it needs care because `a` may share a factor with 1337. The digit-by-digit method avoids that.)

## Steps

1. Set `a = a mod 1337` and `r = 1`.
2. For each digit `d` of `b`, from the most significant: `r = pow(r, 10) · pow(a, d) mod 1337`, with both powers done by repeated multiplication under the modulus.
3. Return `r`.

## Complexity

- **Time:** O(L) where `L` is the number of digits (at most about 20 multiplications per digit).
- **Space:** O(1).
