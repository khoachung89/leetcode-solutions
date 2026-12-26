# 1015. Smallest Integer Divisible by K

**Difficulty:** Medium · **Tags:** Hash Table, Math, Pigeonhole Principle · [Problem on LeetCode](https://leetcode.com/problems/smallest-integer-divisible-by-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the length of the smallest positive number made only of the digit 1 that is divisible by `k`, or -1 if none exists.

## Idea

The number itself gets huge, but only its remainder mod `k` matters, and appending a 1 maps remainder `r` to `(10r + 1) mod k`. A number ending in 1 is never divisible by 2 or 5, so those `k` give -1 at once. Otherwise there are only `k` possible remainders, so within `k` steps either a remainder is 0 or one repeats, after which the sequence cycles forever without reaching 0. In fact, when `k` is coprime with 10 the map is a bijection, so the cycle goes back through the start, and 0 is always reached within `k` steps.

## Steps

1. If `k` is divisible by 2 or 5, return -1.
2. Start with `r = 0`. For lengths 1 to `k`, set `r = (10r + 1) % k`.
3. Return the first length where `r` is 0.
4. Return -1 if the loop ends (it never does when the first check passed).

This is the pigeonhole principle: at most `k` distinct remainders, so the search is bounded.

## Complexity

- **Time:** O(k).
- **Space:** O(1).
