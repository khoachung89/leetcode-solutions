# 69. Sqrt(x)

**Difficulty:** Easy · **Tags:** Math, Binary Search, Newton's Method · [Problem on LeetCode](https://leetcode.com/problems/sqrtx/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a non-negative 32-bit integer `x`, return its square root rounded down to an integer, without calling a built-in square root or power function.

## Idea

The answer is the largest `r` with `r * r <= x`. The test `r * r <= x` is true for every `r` up to the answer and false after it, so the candidates form a "yes...yes, no...no" sequence over `[0, x]` and binary search finds the last "yes".

Two details matter:

- **Rounding the midpoint up.** We keep `lo` as a value known to pass. When the search does `lo = mid`, `mid` must be strictly greater than `lo`, otherwise a range of two values loops forever. `mid = (lo + hi + 1) // 2` guarantees that.
- **Overflow.** For `x` near `2^31 - 1`, `mid` can be about `10^9` and `mid * mid` about `10^18`, which does not fit a 32-bit int. C# widens to `long`; JavaScript compares `mid <= x / mid` so that the product never exceeds 2^53; Python integers are unbounded.

Newton's method (`r = (r + x / r) / 2` in integers, starting from `x`) also works and converges faster, but binary search is simpler to prove correct.

## Steps

1. `lo = 0`, `hi = x`.
2. While `lo < hi`:
   - `mid = (lo + hi + 1) // 2`.
   - If `mid * mid <= x`, `lo = mid`; else `hi = mid - 1`.
3. Return `lo`.

## Complexity

- **Time:** O(log x), about 31 iterations.
- **Space:** O(1).
