# 3280. Convert Date to Binary

**Difficulty:** Easy · **Tags:** Math, String · [Problem on LeetCode](https://leetcode.com/problems/convert-date-to-binary/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A date comes as `yyyy-mm-dd`. Write the year, the month and the day each in binary (no leading zeros) and join them again with dashes.

## Idea

The three parts are independent: split on `-`, parse each part as a decimal number (which drops its leading zeros) and print it in base 2.

## Steps

1. Split the string on `-`.
2. Convert each piece to an integer, then to its binary string.
3. Join the three binary strings with `-`.

## Complexity

- **Time:** O(1): the input has a fixed length.
- **Space:** O(1).
