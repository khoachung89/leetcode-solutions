# 1486. XOR Operation in an Array

**Difficulty:** Easy · **Tags:** Math, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/xor-operation-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Take the `n` numbers `start, start + 2, start + 4, ...` and return the bitwise XOR of all of them.

## Idea

The sequence is fully determined by `n` and `start`, so there is no need to build an array: generate each term `start + 2i` on the fly and fold it into a running XOR. (A closed form exists by factoring out the common low bit and using the pattern of XOR over `0..x`, but with `n` at most 1000 the direct fold is clearer.)

## Steps

1. Set `ans = 0`.
2. For `i` from 0 to `n - 1`, do `ans ^= start + 2 * i`.
3. Return `ans`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
