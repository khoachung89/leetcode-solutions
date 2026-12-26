# 3300. Minimum Element After Replacement With Digit Sum

**Difficulty:** Easy · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/minimum-element-after-replacement-with-digit-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Replace every number by the sum of its decimal digits and return the smallest result.

## Idea

Each number is handled on its own: repeatedly take the last digit with `% 10` and drop it with integer division by 10, then keep the minimum.

## Steps

1. For each value, compute its digit sum with `% 10` and `/ 10`.
2. Return the minimum of the digit sums.

## Complexity

- **Time:** O(n · d), `d` being the number of digits.
- **Space:** O(1).
