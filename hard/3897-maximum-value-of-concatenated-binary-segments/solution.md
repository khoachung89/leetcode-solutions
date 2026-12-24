# 3897. Maximum Value of Concatenated Binary Segments

**Difficulty:** Hard · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-value-of-concatenated-binary-segments/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each segment is a run of ones followed by a run of zeros. Order the segments to make the concatenated binary number as large as possible, and return it modulo 10^9 + 7.

## Idea

All orders give strings of the same length, so we want the lexicographically largest string. Compare two segments `A = 1^a 0^b` and `B = 1^c 0^d` by which of `AB` and `BA` is larger:

- A segment with no zeros should come first: it only extends the leading run of ones.
- Among segments that have zeros, the one with more ones goes first: at the position where the shorter run of ones ends, `AB` still has a 1 and `BA` already has a 0.
- With equal ones, fewer zeros goes first, so the next run of ones starts earlier.

This gives a plain sort key `(has zeros, -ones, zeros)`, and since it agrees with the pairwise "AB >= BA" test, sorting by it is optimal by the usual exchange argument. Then build the value bit by bit modulo the prime; the total length is at most 2 · 10^5.

## Steps

1. Sort the indices by `(nums0[i] > 0, -nums1[i], nums0[i])`.
2. For each segment in that order, do `value = 2·value + 1` for each one and `value = 2·value` for each zero, modulo 10^9 + 7.

## Complexity

- **Time:** O(n log n + L), where `L` is the total number of bits.
- **Space:** O(n) for the order.
