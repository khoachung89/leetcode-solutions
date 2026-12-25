# 3702. Longest Subsequence With Non-Zero Bitwise XOR

**Difficulty:** Medium · **Tags:** Array, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/longest-subsequence-with-non-zero-bitwise-xor/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick as many elements as possible (keeping their order) so that the XOR of the picked elements is not zero. Return that count, or `0` when no such choice exists.

## Idea

Only three situations are possible:

- The XOR of the whole array is already non-zero: take everything.
- Every element is zero: any choice XORs to zero, so the answer is `0`.
- The total XOR is zero but some element `x` is non-zero: removing `x` leaves XOR `0 ^ x = x != 0`, so `n - 1` elements work, and `n` does not.

## Steps

1. XOR all elements into `total`.
2. If `total != 0`, return `n`.
3. If all elements are zero, return `0`.
4. Otherwise return `n - 1`.

## Complexity

- **Time:** O(n)
- **Space:** O(1)
