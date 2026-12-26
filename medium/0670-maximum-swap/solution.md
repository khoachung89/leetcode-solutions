# 670. Maximum Swap

**Difficulty:** Medium · **Tags:** Math, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximum-swap/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a non-negative integer, you may swap two of its digits at most once. Return the largest number you can get.

## Idea

To make the number as large as possible we want to improve the most significant digit we can. Scan from the left: the first digit that has some larger digit to its right is the one to replace. Swap it with the largest digit to its right, and if that digit appears several times, use its last copy, so the smaller digit we push back lands as far right as possible. Remembering the last index of each digit 0-9 makes the check a lookup over at most nine values.

## Steps

1. Write the number as a list of digits and record the last position of each digit.
2. For each position `i` from the left, try digits `9` down to `digits[i] + 1`.
3. If such a digit's last position is after `i`, swap the two digits and return the new number.
4. If no swap helps, return the number unchanged.

## Complexity

- **Time:** O(d) for d digits (at most 9 checks per digit).
- **Space:** O(d) for the digit list.
