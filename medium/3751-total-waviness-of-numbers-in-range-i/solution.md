# 3751. Total Waviness of Numbers in Range I

**Difficulty:** Medium · **Tags:** Math, Dynamic Programming, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/total-waviness-of-numbers-in-range-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A digit inside a number (not the first or last one) is a peak if it is strictly larger than both neighbours and a valley if it is strictly smaller than both. A number's waviness is its count of peaks plus valleys. Sum the waviness of every integer in `[num1, num2]`.

## Idea

In this version the range ends at 10^5, so there are at most 10^5 numbers with at most 6 digits each. Checking every inner digit of every number directly is only a few hundred thousand comparisons. (Part II, with huge bounds, needs a digit DP instead.)

Numbers with one or two digits have no inner digit and add nothing; equal neighbours never form a peak or valley because the comparisons are strict.

## Steps

1. For each `x` from `num1` to `num2`, take its decimal string `d`.
2. For each inner index `i`, add 1 if `d[i]` is strictly above both neighbours or strictly below both.
3. Return the total.

## Complexity

- **Time:** O((num2 - num1 + 1) * D) with `D <= 6` digits.
- **Space:** O(D).
