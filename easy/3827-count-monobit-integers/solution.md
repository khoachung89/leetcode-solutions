# 3827. Count Monobit Integers

**Difficulty:** Easy · **Tags:** Bit Manipulation, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/count-monobit-integers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the integers from 0 to `n` whose binary form uses only one kind of digit.

## Idea

A positive binary number always starts with 1, so "all digits equal" means "all digits are 1": the numbers 1, 3, 7, 15, ..., i.e. `2^b - 1`. The only number written with zeros alone is 0 itself. So the answer is 1 (for zero) plus how many values `2^b - 1` with `b >= 1` are at most `n`. Generate them with `ones = 2 * ones + 1`.

## Steps

1. `count = 1` for zero, `ones = 1`.
2. While `ones <= n`: `count += 1`, `ones = 2 * ones + 1`.
3. Return `count`.

## Complexity

- **Time:** O(log n).
- **Space:** O(1).
