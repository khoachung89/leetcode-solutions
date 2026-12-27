# 2678. Number of Senior Citizens

**Difficulty:** Easy · **Tags:** Array, String · [Problem on LeetCode](https://leetcode.com/problems/number-of-senior-citizens/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each passenger is described by a 15-character code in which a fixed two-character slot holds the age. Count the passengers whose age is above 60.

## Idea

The layout is fixed: ten phone digits, one gender character, then two age digits (indexes 11 and 12), then two seat digits. Read those two digits as a number and compare.

## Steps

1. For each code, compute `age = 10 * digit(11) + digit(12)`.
2. Count the codes with `age > 60`.

## Complexity

- **Time:** O(n), constant work per code.
- **Space:** O(1).
