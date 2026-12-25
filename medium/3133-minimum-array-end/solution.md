# 3133. Minimum Array End

**Difficulty:** Medium · **Tags:** Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/minimum-array-end/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a strictly increasing array of `n` positive integers whose bitwise AND is `x`, with the last element as small as possible, and return that last element.

## Idea

Every element must contain all the bits of `x`, so each element is `x` with some extra bits put into the positions where `x` has a 0. Listing those numbers in increasing order is the same as counting 0, 1, 2, ... in the free positions. The first element is `x` itself (count 0), so the `n`-th is `x` with the binary digits of `n - 1` spread into its zero bits from the lowest position up.

## Steps

1. Set `result = x`, `rest = n - 1`, and walk bit positions from the lowest.
2. At a position where `x` has 0, copy the lowest bit of `rest` into `result` and shift `rest` right.
3. Stop when `rest` is 0. The answer can exceed 32 bits (BigInt in JS/TS, `long` in C#).

## Complexity

- **Time:** O(log n + log x).
- **Space:** O(1).
