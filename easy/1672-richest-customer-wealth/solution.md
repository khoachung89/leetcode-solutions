# 1672. Richest Customer Wealth

**Difficulty:** Easy · **Tags:** Array, Matrix · [Problem on LeetCode](https://leetcode.com/problems/richest-customer-wealth/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each row of a grid lists how much money one customer keeps in each bank. A customer's wealth is the total of their row; return the largest wealth.

## Idea

Wealth is just a row sum, so sum every row and keep the biggest one. Every cell has to be read once anyway, so nothing faster exists.

## Steps

1. Set `best = 0`.
2. For each row, add up its cells into `total` and set `best = max(best, total)`.
3. Return `best`.

## Complexity

- **Time:** O(m · n) for m customers and n banks.
- **Space:** O(1).
