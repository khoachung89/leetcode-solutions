# 628. Maximum Product of Three Numbers

**Difficulty:** Easy · **Tags:** Array, Math, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-product-of-three-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Choose three entries of an integer array (which may contain negatives and zeros) so that their product is as large as possible, and return that product.

## Idea

If the array were sorted, only two candidates can win:

- the three largest numbers, or
- the largest number times the two smallest ones (two large negatives multiply into a large positive).

Any other choice can be improved by swapping in one of these extremes. Sorting would give O(n log n), but we only need five values, so one pass that keeps the three largest and the two smallest is enough.

## Steps

1. Keep `max1 >= max2 >= max3` and `min1 <= min2`, starting at minus / plus infinity.
2. For each `x`, shift it into the right place among the maxima and among the minima (an element can update both lists).
3. Return `max(max1 * max2 * max3, max1 * min1 * min2)`.

Under the problem's value limits the product fits in a 32-bit integer; larger inputs would need 64-bit arithmetic.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
