# 1835. Find XOR Sum of All Pairs Bitwise AND

**Difficulty:** Hard · **Tags:** Array, Math, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/find-xor-sum-of-all-pairs-bitwise-and/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Take every pair made of one number from the first array and one from the second, AND the two numbers, and return the XOR of all those results.

## Idea

Look at one bit at a time. In GF(2), AND is multiplication and XOR is addition, so the distributive law holds: `(a1 ^ a2) & b = (a1 & b) ^ (a2 & b)`. Expanding the double XOR over all pairs gives `(a1 ^ a2 ^ ... ) & (b1 ^ b2 ^ ...)`. The n*m pairs collapse to two XOR passes and one AND.

## Steps

1. `x1` = XOR of all of `arr1`.
2. `x2` = XOR of all of `arr2`.
3. Return `x1 & x2`.

## Complexity

- **Time:** O(n + m).
- **Space:** O(1).
