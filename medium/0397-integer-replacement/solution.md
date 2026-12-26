# 397. Integer Replacement

**Difficulty:** Medium · **Tags:** Dynamic Programming, Greedy, Bit Manipulation, Memoization · [Problem on LeetCode](https://leetcode.com/problems/integer-replacement/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Starting from a positive integer, each move halves it if it is even, or adds or subtracts 1 if it is odd. Return the fewest moves needed to reach 1.

## Idea

Even numbers have no choice. For an odd number, choose the neighbour that is divisible by 4, because it then gets halved twice in a row:

- `n % 4 == 1` (binary ends in `01`): `n - 1` ends in `00`.
- `n % 4 == 3` (binary ends in `11`): `n + 1` ends in `00` and also clears the whole run of trailing ones.

The only exception is `n = 3`: `3 → 2 → 1` (2 moves) beats `3 → 4 → 2 → 1` (3 moves).

A memoized recursion over both choices also works, but the greedy rule is O(1) space and easy to prove by comparing the two branches two steps ahead.

## Steps

1. While `n != 1`:
   - even: `n /= 2`;
   - `n == 3` or `n % 4 == 1`: `n -= 1`;
   - otherwise: `n += 1`.
   Count each move.
2. Return the count.

## Complexity

- **Time:** O(log n), at most two moves per bit.
- **Space:** O(1).

`n + 1` overflows a 32-bit int when `n = 2^31 - 1`, so C# works in `long`, and JS/TS use arithmetic rather than bit operators.
