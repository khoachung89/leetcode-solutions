# 3945. Digit Frequency Score

**Difficulty:** Easy · **Tags:** Hash Table, Math · [Problem on LeetCode](https://leetcode.com/problems/digit-frequency-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
For a positive integer, add up `digit × (number of times it occurs)` over its distinct digits.

## Idea
Grouping equal digits and multiplying by their count is the same as adding every digit once per occurrence, so the score is simply the digit sum. No frequency table is needed: peel digits off with `% 10` and `/ 10`.

## Steps
1. While `n > 0`, add `n % 10` to the score and divide `n` by 10.
2. Return the score.

## Complexity
- **Time:** O(number of digits), at most 10.
- **Space:** O(1).
