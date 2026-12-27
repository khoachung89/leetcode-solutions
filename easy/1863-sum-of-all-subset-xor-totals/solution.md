# 1863. Sum of All Subset XOR Totals

**Difficulty:** Easy · **Tags:** Array, Math, Backtracking, Bit Manipulation, Combinatorics, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/sum-of-all-subset-xor-totals/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every subset of a small array (the empty one included, which counts as 0), compute the XOR of its elements. Return the sum of these XOR values.

## Idea

Enumerating all 2^n subsets works for n up to 12, but there is a neater view: look at one bit at a time. If no number has that bit, no subset XOR has it. If at least one number has it, pick one such number `a`: the subsets pair up as `S` and `S` with `a` toggled, and exactly one of each pair has the bit set in its XOR. So the bit is on in exactly half of the subsets, `2^(n-1)` of them.

Every bit present in the OR of all numbers therefore contributes `bit * 2^(n-1)`, and the answer is `(OR of all numbers) * 2^(n-1)`.

## Steps

1. OR all the numbers together.
2. Shift the result left by `n - 1`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
