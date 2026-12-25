# 3765. Complete Prime Number

**Difficulty:** Medium · **Tags:** Math, Enumeration, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/complete-prime-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A number is a complete prime when every prefix of its digits and every suffix of its digits, read as numbers, is prime. Decide whether `num` is one.

## Idea

There are only as many prefixes and suffixes as digits (at most 10), and each is at most `num`, so trial division up to the square root is fast enough for each. Any prefix that ends in a zero is a multiple of 10, so zeros fail naturally.

## Steps

1. Write `num` as a string `s`.
2. For `k = 1..len(s)`, test the first `k` digits and the last `k` digits for primality.
3. Return `false` at the first non-prime, otherwise `true`.

## Complexity

- **Time:** O(d * sqrt(num)) for d digits
- **Space:** O(d)
