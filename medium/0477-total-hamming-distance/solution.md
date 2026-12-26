# 477. Total Hamming Distance

**Difficulty:** Medium · **Tags:** Array, Math, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/total-hamming-distance/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The Hamming distance of two integers is the number of bit positions where they differ. Return the sum of Hamming distances over all pairs of numbers in the array.

## Idea

Comparing every pair costs O(n²). Instead, swap the order of the two sums: add up, **bit position by bit position**, how many pairs differ there. At one position, a pair differs exactly when one number has a 1 and the other a 0. If `ones` numbers have a 1 at that bit, the number of such pairs is `ones × (n - ones)`. Summing this over the 32 positions gives the total in one pass per bit.

## Steps

1. For each bit position 0..31, count `ones`, the numbers with that bit set.
2. Add `ones × (n - ones)` to the total.
3. Return the total.

## Complexity

- **Time:** O(32 · n) = O(n).
- **Space:** O(1).
