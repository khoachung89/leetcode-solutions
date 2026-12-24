# 878. Nth Magical Number

**Difficulty:** Hard · **Tags:** Math, Binary Search, Least Common Multiple, Inclusion-Exclusion Principle · [Problem on LeetCode](https://leetcode.com/problems/nth-magical-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A positive integer is magical if it is divisible by `a` or by `b`. Return the `n`-th magical number modulo 1e9 + 7.

## Idea

Counting is easy even when listing is not: the magical numbers up to `x` number `x/a + x/b - x/lcm(a, b)` (integer division), because multiples of both are counted twice. This count never decreases as `x` grows, so binary search for the smallest `x` whose count reaches `n`; that `x` is itself magical. The answer lies between `min(a, b)` and `n * min(a, b)`.

## Steps

1. `lcm = a / gcd(a, b) * b`.
2. `lo = min(a, b)`, `hi = n * min(a, b)`.
3. While `lo < hi`: if `count(mid) >= n` then `hi = mid` else `lo = mid + 1`.
4. Return `lo mod 1e9+7`.

Values reach about 4e13, so C# uses `long`; JavaScript doubles hold them exactly.

## Complexity

- **Time:** O(log(n * min(a, b))) plus the gcd.
- **Space:** O(1).
