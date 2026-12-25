# 50. Pow(x, n)

**Difficulty:** Medium · **Tags:** Math, Recursion · [Problem on LeetCode](https://leetcode.com/problems/powx-n/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Compute `x` raised to the integer power `n` (which may be negative or zero) for a floating-point `x`, without calling the language's built-in power function.

## Idea

Multiplying `x` by itself `n` times is far too slow when `n` is around two billion. Instead use **binary exponentiation**: write `n` in binary, for example `13 = 8 + 4 + 1`, so `x^13 = x^8 · x^4 · x^1`. The powers `x, x², x⁴, x⁸, …` come from squaring the previous one, and we multiply into the result only those whose bit is set in `n`. That takes about log₂ n steps.

A negative exponent is handled with `x^(-n) = (1/x)^n`.

**Watch out for the smallest 32-bit integer.** `-(-2147483648)` does not fit in a 32-bit int. In C# (and Java) widen `n` to a 64-bit `long` before negating. Python integers and JavaScript numbers hold 2³¹ exactly, but in JavaScript the bit operators work on 32-bit integers, so `n >> 1` would go wrong for 2³¹; use `Math.floor(n / 2)` and `n % 2` instead.

## Steps

1. If `n < 0`, set `x = 1 / x` and `n = -n` (in a 64-bit type where needed).
2. `result = 1`.
3. While `n > 0`:
   - If the lowest bit of `n` is 1, `result *= x`.
   - `x *= x`, then halve `n` (drop its lowest bit).
4. Return `result`.

`n = 0` skips the loop and returns 1. Very large or very small results simply overflow to infinity or underflow to 0 in floating point, which is the expected answer for such inputs.

## Complexity

- **Time:** O(log |n|).
- **Space:** O(1) (the iterative form; the recursive "square the half power" version uses O(log |n|) stack).
