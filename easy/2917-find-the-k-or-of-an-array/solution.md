# 2917. Find the K-or of an Array

**Difficulty:** Easy · **Tags:** Array, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/find-the-k-or-of-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a number bit by bit: a bit position is switched on in the result exactly when at least `k` of the input numbers have that bit switched on. Return the number built this way.

## Idea

Bit positions are independent of one another. The values fit in 31 bits, so look at each position separately, count how many numbers have it set, and keep the bit when the count reaches `k`. With `k = 1` this is the ordinary OR; with `k = n` it is the AND.

## Steps

1. Start with `result = 0`.
2. For each bit position `0..30`, count the numbers whose bit is 1 (`(x >> bit) & 1`).
3. If the count is at least `k`, set that bit in `result`.
4. Return `result`.

## Complexity

- **Time:** O(31 · n).
- **Space:** O(1).
