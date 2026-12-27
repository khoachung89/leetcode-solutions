# 2496. Maximum Value of a String in an Array

**Difficulty:** Easy · **Tags:** Array, String · [Problem on LeetCode](https://leetcode.com/problems/maximum-value-of-a-string-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each string of digits and lowercase letters gets a value: the number it spells if it is made of digits only, otherwise its length. Return the largest value in the list.

## Idea

Just evaluate each string. The only care points: a string like `"00012"` is all digits and is worth 12 (leading zeros are fine), and a single letter anywhere switches the rule to length.

## Steps

1. For each string, check whether every character is a digit.
2. If so, parse it as an integer; otherwise take its length.
3. Return the maximum.

## Complexity

- **Time:** O(total length of the strings).
- **Space:** O(1).
