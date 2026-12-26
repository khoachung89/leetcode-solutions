# 1491. Average Salary Excluding the Minimum and Maximum Salary

**Difficulty:** Easy · **Tags:** Array, Sorting · [Problem on LeetCode](https://leetcode.com/problems/average-salary-excluding-the-minimum-and-maximum-salary/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given distinct salaries (at least three), return the mean of all of them except the single lowest and the single highest.

## Idea

Sorting would work, but it is not needed: the sum, the minimum and the maximum can all be collected in one pass. Remove the two extremes from the sum and divide by the remaining count, `n - 2`.

## Steps

1. Walk the array once, accumulating `total`, `lo` and `hi`.
2. Return `(total - lo - hi) / (n - 2)` as a floating-point number.

Make sure the division is real division (cast in C#), otherwise the fractional part is lost.

## Complexity

- **Time:** O(n), a single pass.
- **Space:** O(1).
