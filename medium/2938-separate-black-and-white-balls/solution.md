# 2938. Separate Black and White Balls

**Difficulty:** Medium · **Tags:** Two Pointers, String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/separate-black-and-white-balls/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A binary string describes a row of balls, `1` for black and `0` for white. One step swaps two neighbouring balls. Return the fewest steps that put every white ball on the left and every black ball on the right.

## Idea

An adjacent swap fixes at most one out-of-order pair (a `1` standing before a `0`), and swapping a `10` neighbour pair fixes exactly one. So the answer is the number of such pairs, i.e. the number of inversions. Count it in one pass: every `0` must pass every `1` that is to its left, so add the running count of ones at each zero.

The total can reach about `n^2 / 4`, which overflows a 32-bit integer, so use a 64-bit result.

## Steps

1. `ones = 0`, `steps = 0`.
2. For each character: on `1` increase `ones`; on `0` add `ones` to `steps`.
3. Return `steps`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
