# 2997. Minimum Number of Operations to Make Array XOR Equal to K

**Difficulty:** Medium · **Tags:** Array, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-operations-to-make-array-xor-equal-to-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation flips one bit of one array element (leading zeros included). Find the fewest operations that make the XOR of the whole array equal to `k`.

## Idea

Flipping any bit of any element flips that same bit of the total XOR. So the elements do not matter individually: compute `X = xor(nums)`, and every bit where `X` and `k` differ needs exactly one flip. The answer is the popcount of `X ^ k`.

## Steps

1. XOR all elements together with `k`.
2. Count the set bits of the result (Kernighan's trick `x &= x - 1` in JS/TS/C#).

## Complexity

- **Time:** O(n + bits).
- **Space:** O(1).
