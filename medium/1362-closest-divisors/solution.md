# 1362. Closest Divisors

**Difficulty:** Medium · **Tags:** Math, Prime Factorization · [Problem on LeetCode](https://leetcode.com/problems/closest-divisors/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given `num`, find two positive integers whose product is either `num + 1` or `num + 2` and whose difference is as small as possible. The two numbers may be returned in either order.

## Idea

For a fixed product `N = d * q` with `d <= q`, the gap `q - d` shrinks as `d` grows toward `sqrt(N)`. So the best factor pair of `N` is found by trying `d = floor(sqrt(N))`, then `d - 1`, and so on, stopping at the first divisor.

Both candidates can be handled in one downward scan starting at `floor(sqrt(num + 2))`. For the same `d`, the pair for `num + 1` has the smaller partner, so it is checked first. A larger `d` always gives a smaller gap than a smaller `d` (the two products differ by only 1), so the first hit of the scan is the answer. The scan stops at `d = 1` at the latest, after at most about `sqrt(num)` steps.

## Steps

1. Let `d = floor(sqrt(num + 2))` (computed exactly with integers).
2. While `d >= 1`: if `d` divides `num + 1`, return `[d, (num + 1) / d]`; else if `d` divides `num + 2`, return `[d, (num + 2) / d]`; else decrease `d`.

## Complexity

- **Time:** O(sqrt(num)).
- **Space:** O(1).
