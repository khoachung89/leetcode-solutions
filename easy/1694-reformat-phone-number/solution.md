# 1694. Reformat Phone Number

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/reformat-phone-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A phone number string contains digits mixed with spaces and dashes. Keep only the digits and regroup them into blocks of three joined by dashes, except that the tail must never leave a single digit alone: four remaining digits become two blocks of two.

## Idea

Read off blocks of three while more than four digits remain. What is left is then 2, 3 or 4 digits: 2 or 3 form one block, 4 form two blocks of two.

## Steps

1. Collect the digits.
2. While more than 4 digits remain, cut a block of 3.
3. If exactly 4 remain, cut two blocks of 2; otherwise the rest (2 or 3 digits) is one block.
4. Join the blocks with `-`.

## Complexity

- **Time:** O(n) for an input of length n.
- **Space:** O(n) for the digits and the result.
