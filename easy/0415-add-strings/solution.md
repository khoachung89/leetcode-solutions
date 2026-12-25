# 415. Add Strings

**Difficulty:** Easy · **Tags:** Math, String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/add-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Add two non-negative integers given as decimal strings and return the sum as a string, without converting the whole inputs to numbers (they can be far too long for any integer type).

## Idea

Do schoolbook addition: walk both strings from the last digit, add the two digits and the carry, write `total % 10`, carry `total / 10`. A shorter number just contributes 0 once it runs out, and a final carry adds one more digit. The digits come out least significant first, so reverse at the end.

## Steps

1. Pointers `i`, `j` at the ends of `num1`, `num2`; `carry = 0`.
2. While either pointer is valid or `carry > 0`: sum the available digits and the carry, append `total % 10`, set `carry = total / 10`, move the pointers left.
3. Reverse the collected digits and return them.

## Complexity

- **Time:** O(max(m, n)).
- **Space:** O(max(m, n)) for the result.
