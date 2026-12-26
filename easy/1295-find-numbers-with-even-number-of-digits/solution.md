# 1295. Find Numbers with Even Number of Digits

**Difficulty:** Easy · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/find-numbers-with-even-number-of-digits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count how many numbers in a list of positive integers are written with an even number of decimal digits.

## Idea

The number of digits of a positive `x` is how many times we can divide it by 10 (integer division) before it reaches 0. Count that for each number and check its parity. Converting to a string and taking its length works too; the division loop avoids building strings and shows the arithmetic directly.

## Steps

1. For each number, divide by 10 until it is 0, counting the divisions.
2. If the count is even, increase the answer.
3. Return the answer.

## Complexity

- **Time:** O(n·d), where `d` is the number of digits (at most 6 here).
- **Space:** O(1).
