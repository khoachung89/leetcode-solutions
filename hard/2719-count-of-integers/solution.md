# 2719. Count of Integers

**Difficulty:** Hard · **Tags:** Math, String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-of-integers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Given two huge numbers as strings and a range of allowed digit sums, count the integers between the two numbers (inclusive) whose digit sum falls in that range, modulo 10^9 + 7.

## Idea
Counting over a range splits into two prefix counts: `upto(num2) - upto(num1)`, plus one if `num1` itself qualifies (since `upto(num1)` already removed it). `upto(s)` is a classic digit DP. Build numbers digit by digit from the left. A prefix is either still equal to `s` (the single "tight" prefix, whose digit sum we track) or already smaller, after which every following digit is free. For the free prefixes we only need how many there are for each digit sum, and sums above `max_sum` can be dropped. At each position: every free prefix takes any digit 0-9, and the tight prefix can become free by taking any digit smaller than the digit of `s`. Leading zeros just act as shorter numbers and do not change the digit sum.

## Steps
1. `upto(s)`: `free[t] = 0` for all sums, `tight = 0`.
2. For each digit `d` of `s`: spread each `free[t]` to `t + 0 .. t + 9` (capped at `max_sum`); add 1 to `free[tight + e]` for each `e < d`; then `tight += d`.
3. `upto(s)` = sum of `free[min_sum..max_sum]`, plus 1 if `tight` is in range (the number `s` itself).
4. Answer = `upto(num2) - upto(num1) + [num1 qualifies]`, taken modulo 10^9 + 7 and made non-negative.

## Complexity
- **Time:** O(L · S · 10), with L the number of digits (≤ 23) and S = `max_sum` (≤ 400).
- **Space:** O(S).
