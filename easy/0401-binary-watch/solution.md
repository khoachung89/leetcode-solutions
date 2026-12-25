# 401. Binary Watch

**Difficulty:** Easy · **Tags:** Backtracking, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/binary-watch/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A watch shows the hour (0-11) with 4 LEDs and the minute (0-59) with 6 LEDs, each in binary. Given how many LEDs are lit, list every time the watch could be showing, formatted as `h:mm`.

## Idea

There are only 12 × 60 = 720 possible times. Rather than choosing which LEDs are on (backtracking), walk through every valid time and keep those whose hour and minute together have the requested number of 1 bits. Invalid combinations such as hour 12 or minute 60 never appear because we only enumerate legal values.

## Steps

1. For every hour `h` in 0..11 and minute `m` in 0..59:
2. Count the set bits of `h` and of `m`.
3. If the sum equals `turnedOn`, add `h` followed by `:` and `m` padded to two digits.

## Complexity

- **Time:** O(1): always 720 candidates, each checked in constant time.
- **Space:** O(1) besides the output.
