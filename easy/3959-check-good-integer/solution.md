# 3959. Check Good Integer

**Difficulty:** Easy · **Tags:** Math, Simulation · [Problem on LeetCode](https://leetcode.com/problems/check-good-integer/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Decide whether the sum of the squares of a number's digits exceeds the plain sum of its digits by at least 50.

## Idea
Peel the digits off with `% 10` and `/ 10`, accumulating both sums, then compare.

## Steps
1. While `n > 0`: take `d = n % 10`, add `d` and `d * d`, then `n /= 10`.
2. Return `squareSum - digitSum >= 50`.

## Complexity
- **Time:** O(number of digits), at most 10.
- **Space:** O(1).
