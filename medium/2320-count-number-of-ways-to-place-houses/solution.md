# 2320. Count Number of Ways to Place Houses

**Difficulty:** Medium · **Tags:** Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-number-of-ways-to-place-houses/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A street has `n` plots on each of its two sides. Count the ways to build houses on some of the plots so that no two houses on the same side stand on neighbouring plots (houses facing each other across the street are fine). Return the count modulo 10^9 + 7.

## Idea

The rule only ties plots on the same side, so the two sides are independent: the answer is (ways for one side) squared.

For one side, track how many valid layouts of the first `i` plots end with an empty plot and how many end with a house. An empty plot can follow anything; a house can only follow an empty plot. This is the Fibonacci recurrence: 2, 3, 5, 8, ... layouts for 1, 2, 3, 4 plots.

The square of a number below 10^9 + 7 does not fit in a double exactly, so JavaScript and TypeScript square it with BigInt; C# uses `long`.

## Steps

1. `empty = 1`, `house = 1` (one plot).
2. Repeat `n - 1` times: `empty, house = empty + house, empty` (mod 10^9 + 7).
3. `side = empty + house`; return `side * side` mod 10^9 + 7.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
