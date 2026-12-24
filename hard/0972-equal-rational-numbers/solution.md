# 972. Equal Rational Numbers

**Difficulty:** Hard · **Tags:** Math, String · [Problem on LeetCode](https://leetcode.com/problems/equal-rational-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two numbers are written as decimals that may end in a repeating block in parentheses, such as `0.1(6)`. Decide whether they denote the same rational number.

## Idea

Comparing the strings, or even long expansions of them, is fragile: `0.(9)` equals `1`, and repeating blocks can be written in many shifted or doubled ways. Converting to floating point is also risky. Instead turn each string into an **exact fraction** and compare the reduced forms.

For `I.N(R)` with `a` digits in `N` and `b` digits in `R`:

- `0.(R)` equals `R / (10^b - 1)` (for example `0.(52) = 52/99`);
- shifting it behind `N` divides by `10^a`.

So the value is `I + N / 10^a + R / (10^a · (10^b - 1))`, which as one fraction is `((I · 10^a + N) · (10^b - 1) + R) / (10^a · (10^b - 1))`. Without a repeating part it is `(I · 10^a + N) / 10^a`. Each part has at most 4 digits, so numerator and denominator stay below about 10^12 and fit in 64-bit integers (and exactly in JavaScript numbers). Reduce both fractions by their gcd and compare.

## Steps

1. Split the string into the integer part `I`, the non-repeating digits `N` (possibly empty) and the repeating digits `R` (possibly empty).
2. Build the numerator and denominator with the formula above and divide both by their gcd.
3. Return whether the two reduced fractions are equal.

## Complexity

- **Time:** O(1), the strings are at most a few characters long.
- **Space:** O(1).
