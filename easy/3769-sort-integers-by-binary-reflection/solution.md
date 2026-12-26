# 3769. Sort Integers by Binary Reflection

**Difficulty:** Easy · **Tags:** Array, Sorting · [Problem on LeetCode](https://leetcode.com/problems/sort-integers-by-binary-reflection/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each positive integer has a "reflection": write it in binary without leading zeros, reverse the bits and read the result as a number. Sort the array by reflection, breaking ties by the original value.

## Idea

Compute the reflection by peeling bits off the low end of `x` and pushing them onto the low end of the result: `r = r*2 + (x & 1)`, `x >>= 1`. Trailing zeros of `x` become leading zeros of `r` and disappear, exactly as required. Then sort with the key `(reflection, value)`.

## Steps

1. Define `reflect(x)` by moving bits from `x` to `r` one at a time.
2. Sort the numbers by the pair `(reflect(x), x)`.

## Complexity

- **Time:** O(n log n) for the sort; each reflection is O(log x).
- **Space:** O(n) for the sorted copy.
