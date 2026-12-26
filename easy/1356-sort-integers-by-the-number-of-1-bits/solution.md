# 1356. Sort Integers by The Number of 1 Bits

**Difficulty:** Easy · **Tags:** Array, Bit Manipulation, Sorting, Counting · [Problem on LeetCode](https://leetcode.com/problems/sort-integers-by-the-number-of-1-bits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Reorder an array of non-negative integers so that numbers with fewer set bits in binary come first, and numbers with the same count appear in increasing order.

## Idea

This is an ordinary sort with a two-part key: first the number of 1 bits (the popcount), then the value itself. Counting bits is cheap: either a built-in, or the trick `x &= x - 1`, which clears the lowest set bit, repeated until `x` is 0.

## Steps

1. Define `popcount(x)`.
2. Sort the array by the pair `(popcount(x), x)`.
3. Return the sorted array.

## Complexity

- **Time:** O(n log n) comparisons; each popcount costs at most 14 steps for values up to 10^4.
- **Space:** O(n) for the sorted copy (or the key list).
