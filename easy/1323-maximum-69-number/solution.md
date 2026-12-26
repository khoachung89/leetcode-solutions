# 1323. Maximum 69 Number

**Difficulty:** Easy · **Tags:** Math, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximum-69-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A positive number is written only with the digits 6 and 9. You may change at most one digit (6 to 9 or 9 to 6). Return the largest number you can get.

## Idea

Changing a 9 into a 6 only makes the number smaller, so the only useful move is 6 to 9. Doing it at place value `p` adds `3 * p`, which is largest for the leftmost 6. If there is no 6, keep the number as is.

## Steps

1. Walk the digits from the lowest place upwards, tracking the place value.
2. Each time the digit is 6, remember its place value; the last one remembered is the highest 6.
3. Return `num + 3 * place` if a 6 was found, else `num`.

## Complexity

- **Time:** O(d), where d is the number of digits (at most 4 here).
- **Space:** O(1).
