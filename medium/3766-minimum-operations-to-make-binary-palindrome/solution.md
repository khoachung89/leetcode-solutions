# 3766. Minimum Operations to Make Binary Palindrome

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Binary Search, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-binary-palindrome/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each number, return the fewest +1 or -1 steps needed to turn it into a number whose binary form (without leading zeros) reads the same both ways.

## Idea

Binary palindromes are rare: a palindrome is fixed by its first half, so there are only about 2^(L/2) of them with L bits. Generate all of them once in increasing order (by length, then by the leading half). For a value `x`, the best target is either the smallest palindrome `>= x` or the largest one below it; a binary search finds both.

## Steps

1. Generate every binary palindrome below 2^32 by mirroring each possible leading half, for each length.
2. For each `x`, binary search the first palindrome `>= x`.
3. The answer is the smaller of its distance to that palindrome and to the one just before it.

## Complexity

- **Time:** O(P + q log P), with P ≈ 1.3 * 10^5 palindromes
- **Space:** O(P)
