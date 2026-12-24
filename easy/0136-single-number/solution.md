# 136. Single Number

**Difficulty:** Easy · **Tags:** Array, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/single-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every value in the array appears twice except one value that appears once. Return that value, in linear time and constant extra space.

## Idea

XOR has exactly the properties we need: `a ^ a = 0`, `a ^ 0 = a`, and it is commutative and associative. XOR-ing the whole array lets every pair cancel regardless of order, leaving only the lonely value.

## Steps

1. Start with `result = 0`.
2. XOR every element into `result`.
3. Return `result`.

Negative numbers are fine: XOR works bit by bit on the two's complement form.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
