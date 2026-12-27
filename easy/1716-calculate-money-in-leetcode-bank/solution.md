# 1716. Calculate Money in Leetcode Bank

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/calculate-money-in-leetcode-bank/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Someone saves money daily: each Monday they put in one dollar more than the previous Monday (starting at 1), and every other day one dollar more than the day before. Return the total saved after `n` days.

## Idea

Each full week is an arithmetic run of 7 numbers. Week `k` (counting from 0) holds `k+1, ..., k+7`, which sums to `28 + 7k`. The weekly totals themselves form an arithmetic series, and the leftover days form a short run starting at `weeks + 1`. Both have closed forms, so no loop is needed.

## Steps

1. `weeks = n // 7`, `days = n % 7`.
2. Full weeks: `28·weeks + 7·weeks·(weeks-1)/2`.
3. Partial week: `days·(weeks+1) + days·(days-1)/2`.
4. Return the sum.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
