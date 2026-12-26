# 1238. Circular Permutation in Binary Representation

**Difficulty:** Medium · **Tags:** Math, Backtracking, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/circular-permutation-in-binary-representation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Arrange all numbers from `0` to `2^n - 1` in a circle that begins at a given `start`, so that any two neighbours (including the last and the first) differ in exactly one bit.

## Idea

The reflected Gray code `g(i) = i ^ (i >> 1)` already lists all `n`-bit numbers so that consecutive ones differ in one bit, and it wraps around too (`g(2^n - 1)` is a single high bit, one flip away from `g(0) = 0`). XOR-ing every entry with the same mask keeps the bit differences between neighbours unchanged, because `(a ^ s) ^ (b ^ s) = a ^ b`. Choosing the mask `start` turns the first entry `0` into `start`, and since XOR with a fixed value is a bijection, the result is still a permutation.

## Steps

1. For `i` from `0` to `2^n - 1`, output `start ^ i ^ (i >> 1)`.

## Complexity

- **Time:** O(2^n), one constant-time value per number.
- **Space:** O(1) besides the answer.
