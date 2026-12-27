# 2706. Buy Two Chocolates

**Difficulty:** Easy · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/buy-two-chocolates/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Buy exactly two chocolates from a price list without going into debt, leaving as much money as possible. Return the money left, or the original amount if no two chocolates are affordable.

## Idea

Leaving the most money means spending the least, so the best pair is always the two cheapest chocolates. If even they cost more than the budget, no pair fits. Finding the two smallest values needs one pass, not a sort.

## Steps

1. Scan the prices keeping the smallest (`first`) and second smallest (`second`); a new minimum pushes the old one into `second`.
2. If `first + second <= money`, return `money - first - second`.
3. Otherwise return `money`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
