# 260. Single Number III

**Difficulty:** Medium · **Tags:** Array, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/single-number-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every value in the array appears twice except two values that appear once. Return those two values, in any order, using linear time and constant extra space.

## Idea

XOR-ing the whole array cancels every pair and leaves `a ^ b`, where `a` and `b` are the two singles. Since `a != b`, this value has at least one set bit, and at that bit `a` and `b` differ. Splitting the array by that bit puts `a` and `b` in different groups, while both copies of any paired value land in the same group. XOR-ing one group gives one single; XOR-ing it with `a ^ b` gives the other.

## Steps

1. `xorAll` = XOR of all numbers (equals `a ^ b`).
2. `lowBit = xorAll & -xorAll` isolates the lowest set bit.
3. XOR together every number that has `lowBit` set; call it `a`.
4. Return `[a, xorAll ^ a]`.

In JavaScript, TypeScript and C# the numbers are 32-bit, so when `xorAll` is `-2^31` the expression `xorAll & -xorAll` still yields that same single bit (C# needs `unchecked`).

## Complexity

- **Time:** O(n), two passes.
- **Space:** O(1).
