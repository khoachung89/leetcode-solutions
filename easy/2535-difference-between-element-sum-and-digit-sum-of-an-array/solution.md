# 2535. Difference Between Element Sum and Digit Sum of an Array

**Difficulty:** Easy · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/difference-between-element-sum-and-digit-sum-of-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an array of positive integers, compare two totals: the plain sum of the numbers, and the sum of every decimal digit that appears in them. Return the absolute difference of the two totals.

## Idea

Peel digits off each number with `x % 10` and `x / 10`. Since any positive number is at least the sum of its own digits (each digit `d` at position `i` contributes `d * 10^i >= d`), the element sum is never below the digit sum, so a plain subtraction already gives the absolute difference.

## Steps

1. For each number, add it to `elementSum`.
2. While it is positive, add its last digit to `digitSum` and drop that digit.
3. Return `elementSum - digitSum`.

## Complexity

- **Time:** O(n · d), where `d` is the number of digits (at most 4 here).
- **Space:** O(1).
