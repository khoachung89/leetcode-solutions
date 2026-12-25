# 3546. Equal Sum Grid Partition I

**Difficulty:** Medium · **Tags:** Array, Matrix, Enumeration, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/equal-sum-grid-partition-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether one straight cut, either between two rows or between two columns, can split a grid of positive integers into two non-empty parts with equal sums.

## Idea

Both parts have equal sums exactly when one part sums to half of the total. A horizontal cut's top part is a run of whole rows, so its sum is a prefix sum of the row sums; a vertical cut uses prefix sums of the column sums. Check every cut position. An odd total can be rejected at once. Sums go up to 10^10, so use 64-bit integers.

## Steps

1. Compute every row sum, column sum and the total.
2. If the total is odd, return false; let `half = total / 2`.
3. Accumulate row sums for the first `m - 1` rows; if the running sum ever equals `half`, return true.
4. Do the same with the first `n - 1` column sums.
5. Return false.

## Complexity

- **Time:** O(m * n).
- **Space:** O(m + n).
