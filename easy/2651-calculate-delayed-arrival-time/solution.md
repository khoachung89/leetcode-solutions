# 2651. Calculate Delayed Arrival Time

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/calculate-delayed-arrival-time/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A train due at a given hour runs a given number of hours late. Return the hour, on a 24-hour clock, at which it actually arrives.

## Idea

Adding hours on a clock is addition modulo 24: after 23 comes 0 again. Since both inputs are small, `(arrival + delay) % 24` is exact.

## Steps

1. Return `(arrivalTime + delayedTime) % 24`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
