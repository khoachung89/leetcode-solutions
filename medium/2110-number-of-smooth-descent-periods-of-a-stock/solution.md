# 2110. Number of Smooth Descent Periods of a Stock

**Difficulty:** Medium · **Tags:** Array, Math, Two Pointers, Dynamic Programming, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/number-of-smooth-descent-periods-of-a-stock/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A run of consecutive days is a smooth descent when each day's price is exactly one less than the day before (a single day counts). Count all such runs in the price history.

## Idea

Count the periods by the day they end on. If the longest smooth descent ending on day `i` has length `run`, then exactly `run` periods end on day `i`: the ones starting at each of its days. And `run` follows from the day before: it grows by one if the price dropped by exactly 1, otherwise it restarts at 1. Summing `run` over all days counts every period once.

## Steps

1. Keep `run = 0` and `total = 0`.
2. For each day `i`: if `i > 0` and `prices[i-1] - prices[i] == 1`, set `run += 1`; otherwise `run = 1`.
3. Add `run` to `total`.
4. Return `total`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).

The count can reach about n^2 / 2, so C# returns a `long`.
