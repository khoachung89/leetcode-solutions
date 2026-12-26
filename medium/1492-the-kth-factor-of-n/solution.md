# 1492. The kth Factor of n

**Difficulty:** Medium · **Tags:** Math, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/the-kth-factor-of-n/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

List the positive divisors of `n` in increasing order and return the `k`-th one (1-based), or `-1` if `n` has fewer than `k` divisors.

## Idea

Divisors come in pairs `(i, n / i)` with `i <= sqrt(n)`. The small members, read upward, are the first half of the sorted list; the large members, read while `i` goes back down, are the second half in increasing order. So only `sqrt(n)` candidates need testing instead of `n`. When `n` is a perfect square, `sqrt(n)` pairs with itself and must be counted once.

## Steps

1. For `i = 1, 2, ...` while `i * i <= n`: if `i` divides `n`, decrement `k`; at zero, return `i`.
2. Walk `i` back down to 1: if `i` divides `n` and `i * i != n`, decrement `k`; at zero, return `n / i`.
3. Return `-1`.

## Complexity

- **Time:** O(sqrt(n)), each of the two loops tests at most `sqrt(n)` values.
- **Space:** O(1).
