# 3753. Total Waviness of Numbers in Range II

**Difficulty:** Hard · **Tags:** Math, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/total-waviness-of-numbers-in-range-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An inner digit of a number is a peak if it is strictly larger than both neighbouring digits and a valley if it is strictly smaller than both; the waviness of a number is how many peaks and valleys it has (0 for numbers with fewer than three digits). Return the total waviness of every number from `num1` to `num2` (up to about 10^15).

## Idea

The range is far too large to visit, so count instead: `total(num1..num2) = F(num2) - F(num1 - 1)`, where `F(x)` sums the waviness of `0..x`.

`F` is a classic digit DP. Whether a digit is a peak or a valley depends only on the digit before it and the digit after it, so the state needs the last two digits placed. When we place digit `d` with the two previous digits `pp` and `p`, the middle digit `p` is a peak or valley in every number that continues from here; so we add the count of those numbers to the total. Each DP state therefore returns two values: how many numbers it completes and their total waviness.

Leading zeros are not digits of the number, so a marker (10) stands for "not started" and keeps `p` and `pp` empty until the first non-zero digit.

## Steps

1. `F(x) = 0` for `x < 100` (fewer than three digits).
2. Otherwise walk the digits of `x` with state `(pos, pp, p, tight)`, where `pp` and `p` are the last two digits (or the not-started marker).
3. For each digit `d` allowed at `pos`: recurse; if `pp` and `p` are real digits and `p` is above both or below both of `pp` and `d`, add the count of completed numbers to the waviness.
4. Memoize the states that are not tight and return `F(num2) - F(num1 - 1)`.

## Complexity

- **Time:** O(D * 10 * 10 * 10) for D ≤ 16 digits
- **Space:** O(D * 11 * 11) for the memo
