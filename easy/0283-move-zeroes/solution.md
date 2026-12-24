# 283. Move Zeroes

**Difficulty:** Easy · **Tags:** Array, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/move-zeroes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rearrange an array in place so that all zeros end up at the back, while the non-zero values keep their original relative order.

## Idea

Use two pointers moving in the same direction. `read` scans every element; `write` marks where the next non-zero belongs. Everything before `write` is the already-compacted, order-preserving prefix of non-zeros, and everything between `write` and `read` is zeros. Swapping (instead of copying) means the zeros are pushed back automatically, so no second pass is needed.

## Steps

1. Set `write = 0`.
2. For each `read` from left to right: if `nums[read]` is non-zero, swap it with `nums[write]` and advance `write`.
3. When the loop ends, `nums[0..write)` are the non-zeros in order and the rest are zeros.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
