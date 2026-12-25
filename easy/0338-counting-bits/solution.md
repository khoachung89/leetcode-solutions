# 338. Counting Bits

**Difficulty:** Easy · **Tags:** Dynamic Programming, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/counting-bits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every integer from 0 up to `n`, report how many 1 bits its binary form has, as one array.

## Idea

Counting the bits of each number separately costs O(log n) per number. Instead reuse smaller answers: shifting `i` right by one drops only its lowest bit, so `i` has exactly the bits of `i >> 1` plus that lowest bit `i & 1`. Since `i >> 1 < i`, its answer is already known when we reach `i`.

(An equivalent recurrence: `bits(i) = bits(i & (i - 1)) + 1`, since `i & (i - 1)` clears the lowest set bit.)

## Steps

1. Make an array `ans` of size `n + 1` with `ans[0] = 0`.
2. For `i` from 1 to `n`, set `ans[i] = ans[i >> 1] + (i & 1)`.
3. Return `ans`.

## Complexity

- **Time:** O(n), constant work per number.
- **Space:** O(1) besides the output array.
