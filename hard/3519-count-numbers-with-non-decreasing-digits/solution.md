# 3519. Count Numbers with Non-Decreasing Digits

**Difficulty:** Hard · **Tags:** Math, String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-numbers-with-non-decreasing-digits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two huge decimal numbers `l` and `r` are given as strings, together with a base `b`. Count the integers in `[l, r]` whose digits, written in base `b`, never go down from left to right. The answer is taken modulo 10^9 + 7.

## Idea

Count `f(X)` = how many numbers in `[0, X]` qualify; the answer is `f(r) - f(l)` plus one if `l` itself qualifies.

Padding a number with leading zeros keeps its digits non-decreasing (0 is the smallest digit), so we can work with fixed-length digit strings. Walk the digits of `X` (in base `b`) from the left while staying equal to `X`'s prefix. At position `i`, with previous digit `prev`, any digit `d` with `prev <= d < X[i]` frees the rest: the remaining `rem` positions only need a non-decreasing sequence over digits `d..b-1`. By stars and bars there are `C(rem + (b-1-d), b-1-d)` such sequences. If `X[i] < prev`, no number with this prefix qualifies, so stop; if we reach the end, `X` itself qualifies.

The inputs have up to 100 decimal digits, so convert them to base `b` with schoolbook long division on the digit list.

## Steps

1. Convert `l` and `r` to base-`b` digit lists by repeatedly dividing the decimal digit list by `b`.
2. Build Pascal's triangle modulo 10^9 + 7, enough rows for the longest base-`b` length plus `b`.
3. `f(X)`: walk the digits with `prev = 0`; for each smaller digit choice add the binomial above; stop if a digit drops below `prev`; add 1 at the end if the walk finished.
4. Return `f(r) - f(l) + [l is non-decreasing]`, normalised modulo 10^9 + 7.

## Complexity

- **Time:** O(D^2 + D·b), where D is the number of digits (the base conversion is quadratic in D, the counting is linear in D times b).
- **Space:** O(D·b) for the binomial table.
