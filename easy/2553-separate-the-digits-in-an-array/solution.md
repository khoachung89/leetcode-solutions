# 2553. Separate the Digits in an Array

**Difficulty:** Easy · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/separate-the-digits-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Replace every positive integer of the array by its decimal digits, written left to right, keeping the order of the numbers, and return the resulting flat list of digits.

## Idea

The decimal string of a number already lists its digits in the right order, so convert each number to a string and turn each character back into a digit. (Peeling digits with `% 10` also works, but yields them backwards and needs a reverse; zeros inside a number, as in `202`, must be kept either way.)

## Steps

1. Start with an empty result list.
2. For each number, append the digit value of every character of its decimal string.
3. Return the list.

## Complexity

- **Time:** O(total number of digits).
- **Space:** O(total number of digits) for the output.
