# 3079. Find the Sum of Encrypted Integers

**Difficulty:** Easy · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/find-the-sum-of-encrypted-integers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

"Encrypting" a positive integer means replacing every digit with the largest digit of that number. Return the sum of the encrypted values of all numbers in the array.

## Idea

An encrypted number with `d` digits whose largest digit is `m` is just `m · 11...1` (`d` ones). Peel the digits off with `% 10` and `/ 10`: track the largest digit and build the repunit `1, 11, 111, ...` at the same time. No string conversion needed.

## Steps

1. For each number, loop over its digits, updating `biggest = max(biggest, digit)` and `ones = ones * 10 + 1`.
2. Add `biggest * ones` to the total.

## Complexity

- **Time:** O(n · D) where `D` is the number of digits (at most 4 here).
- **Space:** O(1).
