# 400. Nth Digit

**Difficulty:** Medium · **Tags:** Math, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/nth-digit/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Write the positive integers one after another, `123456789101112...`, and return the digit at a given 1-based position `n`.

## Idea

Numbers come in blocks of equal length: 9 one-digit numbers (9 digits), 90 two-digit numbers (180 digits), 900 three-digit numbers (2700 digits), and so on. Subtract whole blocks from `n` until it falls inside one. Inside a block of `length`-digit numbers starting at `start`, the position `n` (1-based) is in number `start + (n - 1) / length`, at digit index `(n - 1) % length`.

## Steps

1. `length = 1`, `count = 9`, `start = 1`.
2. While `n > length * count`: subtract `length * count`, then `length += 1`, `count *= 10`, `start *= 10`.
3. `number = start + (n - 1) // length`.
4. Return digit `(n - 1) % length` of `number`.

## Complexity

- **Time:** O(log n), one loop round per digit length.
- **Space:** O(log n) for the digit string (O(1) with arithmetic instead).

`length * count` exceeds 32 bits for large `n`, so C# uses `long`.
