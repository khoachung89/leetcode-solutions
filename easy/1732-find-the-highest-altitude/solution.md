# 1732. Find the Highest Altitude

**Difficulty:** Easy · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/find-the-highest-altitude/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A trip starts at altitude 0 and each entry of the input is the change in altitude to the next point. Return the highest altitude reached, the start included.

## Idea

The altitude at each point is a prefix sum of the changes. Keep a running sum and remember its largest value, starting from 0 so that an all-downhill trip returns 0.

## Steps

1. Set `altitude = 0` and `highest = 0`.
2. For each change, add it to `altitude` and update `highest`.
3. Return `highest`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
