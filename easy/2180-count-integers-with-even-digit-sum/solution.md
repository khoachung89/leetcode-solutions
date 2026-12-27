# 2180. Count Integers With Even Digit Sum

**Difficulty:** Easy · **Tags:** Math, Simulation · [Problem on LeetCode](https://leetcode.com/problems/count-integers-with-even-digit-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the positive integers up to a given bound whose digits add up to an even number.

## Idea

The bound is small (at most 1000), so checking every number is cheap: sum its digits with `% 10` and `// 10` and test parity.

(There is also an O(1) formula: among each block of ten numbers `10t..10t+9` exactly five have an even digit sum, which leads to `num // 2` when the digit sum of `num` is even and `(num - 1) // 2` when it is odd. The loop is simpler and fast enough.)

## Steps

1. For every `x` from 1 to `num`, add up its digits.
2. Count the `x` whose digit sum is even.

## Complexity

- **Time:** O(num · d), with d the number of digits (at most 4).
- **Space:** O(1).
