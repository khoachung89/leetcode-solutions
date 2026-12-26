# 3663. Find The Least Frequent Digit

**Difficulty:** Easy · **Tags:** Array, Hash Table, Math, Counting · [Problem on LeetCode](https://leetcode.com/problems/find-the-least-frequent-digit/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among the digits that occur in the decimal form of `n`, return the one that occurs least often; on a tie, return the smallest such digit.

## Idea

Count the ten digits, then scan them in increasing order and keep the first digit with the strictly smallest positive count, so ties automatically favour the smaller digit.

## Steps

1. Peel off digits with `n % 10` and `n / 10`, counting each.
2. Scan digits 0..9; skip counts of 0; keep the digit whose count is strictly smaller than the best so far.
3. Return that digit.

## Complexity

- **Time:** O(log n).
- **Space:** O(1).
