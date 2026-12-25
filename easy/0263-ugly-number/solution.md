# 263. Ugly Number

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/ugly-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether an integer is positive and has no prime factor other than 2, 3 and 5. By convention `1` counts as such a number.

## Idea

Any positive integer factors uniquely into primes. If we divide out every 2, every 3 and every 5, what remains is the product of the other prime factors. The number qualifies exactly when that remainder is `1`. Zero and negative numbers never qualify (and zero would loop forever, since it is divisible by everything).

## Steps

1. If `n <= 0`, return `false`.
2. For each `p` in `2, 3, 5`: while `n % p == 0`, set `n /= p`.
3. Return whether `n == 1`.

## Complexity

- **Time:** O(log n), since every division shrinks `n` by a factor of at least 2.
- **Space:** O(1).
